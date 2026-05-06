import pandas as pd
import sys
import os

# Ensure we can import from the current directory
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from analyze_0128 import load_data, parse_odds_from_note


def analyze_match_custom(df, match):
    print(f"\n{'='*50}")
    print(f"分析比赛: {match['code']} {match['name']}")
    print(f"赔率: {match['odds']}")

    full_odds = parse_odds_from_note(match.get("note", ""))
    home_win, draw_odds, away_win = None, None, None
    if full_odds:
        home_win, draw_odds, away_win = full_odds
        print(f"解析赔率: 主胜 {home_win} | 平局 {draw_odds} | 客胜 {away_win}")

    target_odds = match.get("analyze_odds", match["odds"])

    mode = "direct"
    lookup_odds = target_odds

    # 自动判断赔率方向
    if home_win and away_win:
        if home_win < 2.50:
            lookup_odds = home_win
            mode = "direct"  # 关注主胜赔率相似的比赛
            print("策略: 主胜赔率较低，匹配主胜赔率")
        elif away_win < 2.50:
            lookup_odds = away_win
            mode = "reverse"  # 关注客胜赔率相似的比赛
            print("策略: 客胜赔率较低，匹配客胜赔率 (反向分析)")
        else:
            # 双方赔率都较高，属于势均力敌
            print("策略: 双方赔率均 >= 2.5，匹配当前设定赔率")
            lookup_odds = target_odds

    print(f"  [分析重点] 匹配赔率: {lookup_odds} (模式: {mode})")

    tolerance = 0.20
    similar = df[
        (df["initial_odds"] >= lookup_odds - tolerance)
        & (df["initial_odds"] <= lookup_odds + tolerance)
    ].copy()

    print(f"找到 {len(similar)} 场历史参考比赛 (赔率 {lookup_odds} ± {tolerance})")

    # Score Analysis
    print(f"\n[比分分析 (Top 10)]")
    if "score" in similar.columns:
        valid_scores = similar["score"].dropna().astype(str)
        top_scores = valid_scores.value_counts().head(10)

        total_samples = len(valid_scores)

        for score, count in top_scores.items():
            percentage = (count / total_samples) * 100
            print(f"  {score}: {count} ({percentage:.1f}%)")

            if mode == "reverse":
                try:
                    if "-" in score:
                        h, a = score.split("-")
                        print(f"     -> 对应本场(反向): {a}-{h}")
                except:
                    pass


def analyze_adelaide_macarthur():
    file_path = r"d:\2025.5.13\aihelper\足.xlsx"
    df = load_data(file_path)

    if df.empty:
        print("Failed to load data.")
        return

    # Fix for score extraction when merged in column 1
    # Example: '平/平平/1-1' -> score '1-1'
    def fix_score(row):
        current_score = row.get("score")
        if pd.isna(current_score) or str(current_score).strip() == "":
            val = str(row.get("match_result", ""))
            if "/" in val:
                parts = val.split("/")
                # Check if the last part looks like a score (digit-digit)
                if len(parts) >= 2:
                    last = parts[-1].strip()
                    if "-" in last and last.replace("-", "").isdigit():
                        return last
                    # specific check for 3 parts
                    if len(parts) >= 3:
                        res = parts[2].strip()
                        # Simple check if it looks like a score or text
                        if len(res) < 10:
                            return res
        return current_score

    # Debug before fix
    print("Debug - First row before fix:")
    print(df.iloc[1].to_dict())

    # Apply the fix
    if "match_result" in df.columns:
        df["score"] = df.apply(fix_score, axis=1)

    print("Debug - First row after fix:")
    print(df.iloc[1].to_dict())

    # 估算赔率：麦克阿瑟(客)是热门，赔率约 2.3
    match_current = {
        "code": "澳超",
        "name": "阿德莱德联 vs 麦克阿瑟FC (客队热门)",
        "odds": 2.30,
        "note": "2.80 3.60 2.30",
        "analyze_odds": 2.30,
    }

    analyze_match_custom(df, match_current)


if __name__ == "__main__":
    analyze_adelaide_macarthur()
