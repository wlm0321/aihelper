import pandas as pd
from python_calamine import CalamineWorkbook
import os


def load_data(file_path):
    try:
        wb = CalamineWorkbook.from_path(file_path)
        data = wb.get_sheet_by_index(0).to_python()
        # Columns seem to be: Odds, Result, Half, Score
        # We'll rename them for clarity
        df = pd.DataFrame(
            data[1:], columns=["odds_raw", "match_result", "half_full", "score"]
        )
        return df
    except Exception as e:
        print(f"Error loading data: {e}")
        return pd.DataFrame()


def parse_odds(odds_val):
    try:
        if isinstance(odds_val, (int, float)):
            return float(odds_val)
        if isinstance(odds_val, str):
            # Handle "1.2-1.16" -> take first or average?
            # Usually the first number is the main odds or home odds
            parts = odds_val.split("-")
            return float(parts[0])
    except:
        return None
    return None


def analyze_match(df, match_name, target_odds, is_favorite_home):
    print(f"\nAnalyzing {match_name} (Odds: {target_odds})")

    # Filter by odds range (+/- 0.15)
    df["odds"] = df["odds_raw"].apply(parse_odds)

    lower = target_odds - 0.15
    upper = target_odds + 0.15

    similar = df[(df["odds"] >= lower) & (df["odds"] <= upper)]

    total = len(similar)
    if total == 0:
        print("No similar matches found.")
        return None

    print(f"Found {total} similar matches.")

    win_count = 0
    draw_count = 0
    loss_count = 0

    for _, row in similar.iterrows():
        res = str(row["match_result"]).strip()

        # Determine if Favorite Won
        # "胜" or "正路" -> Favorite Won (if odds < 2.0, usually fav is implied)
        # "平" -> Draw
        # "负" or "下盘" -> Favorite Lost

        # Note: If odds are > 2.0, "Fav" concept is weaker.
        # But let's assume "胜" means the team with these odds WON.
        # Wait, if odds are 2.05, and result is "胜", does it mean Home Won? Yes.
        # So we just track Home Win / Draw / Away Win.

        if res.startswith("胜") or "正路" in res:
            if is_favorite_home:
                win_count += 1
            else:
                loss_count += 1  # Away favorite won means Home Lost? No.
            # "胜" usually means Home Win.
            # If Man City (Away) is favorite, and result is "胜" (Home Win), then City Lost.

        elif res.startswith("平"):
            draw_count += 1

        elif res.startswith("负") or "下盘" in res:
            if is_favorite_home:
                loss_count += 1
            else:
                win_count += 1  # Away favorite won means Home Lost (Result "负")

    win_rate = (win_count / total) * 100
    draw_rate = (draw_count / total) * 100
    loss_rate = (loss_count / total) * 100

    risk = "低"
    if win_rate < 50:
        risk = "高"
    elif win_rate < 65:
        risk = "中"

    return {
        "match": match_name,
        "odds": target_odds,
        "win_rate": win_rate,
        "draw_rate": draw_rate,
        "loss_rate": loss_rate,
        "risk": risk,
    }


def main():
    file_path = r"d:\2025.5.13\aihelper\足.xlsx"
    df = load_data(file_path)

    # Monday Matches (2026-02-02)
    # 1. Tottenham vs Man City (City Away Favorite)
    # Odds estimate: City 2.05

    matches = [
        {
            "name": "通用分析 (赔率 2.2)",
            "odds": 2.2,
            "fav_home": True,
        },  # Assume Home is 2.2
        {
            "name": "通用分析 (赔率 2.2)",
            "odds": 2.2,
            "fav_home": False,
        },  # Assume Away is 2.2
    ]

    results = []
    for m in matches:
        res = analyze_match(df, m["name"], m["odds"], m["fav_home"])
        if res:
            results.append(res)

    print("\n### 📅 星期一 (2026-02-02) 赛事分析\n")
    print("| 比赛 (分析方) | 赔率 | 胜率 | 平率 | 负率 | 风险评级 |")
    print("|---|---|---|---|---|---|")
    for r in results:
        print(
            f"| {r['match']} | {r['odds']} | {r['win_rate']:.1f}% | {r['draw_rate']:.1f}% | {r['loss_rate']:.1f}% | {r['risk']} |"
        )


if __name__ == "__main__":
    main()
