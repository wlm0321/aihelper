import pandas as pd
import re
from collections import Counter


# Helper functions moved to module level
def extract_odds(val):
    if pd.isna(val):
        return None
    s = str(val).strip()
    # Replace common separators
    s = s.replace("-", " ").replace("/", " ")
    parts = s.split()
    if not parts:
        return None
    try:
        # 尝试提取第一个数值（通常是主胜赔率）
        return float(parts[0])
    except:
        return None


def extract_result(val):
    if pd.isna(val):
        return None
    s = str(val).strip()
    # If contains /, take first part
    if "/" in s:
        return s.split("/")[0].strip()
    return s


def load_data(file_path):
    """加载足.xlsx数据"""
    try:
        # Use openpyxl engine, header=None to see raw structure
        df = pd.read_excel(file_path, engine="openpyxl", header=None)

        # Rename first 5 columns if they exist
        cols = list(df.columns)
        if len(cols) >= 5:
            df.columns = [
                "odds_raw",
                "match_result",
                "half_full",
                "score",
                "match_name",
            ] + cols[5:]
        elif len(cols) >= 2:
            df.columns = ["odds_raw", "match_result"] + cols[2:]
        else:
            print("Dataframe too narrow.")
            return pd.DataFrame()

        # Drop the first row if it is the long text block (length check on col 0)
        if df["odds_raw"].astype(str).str.len().iloc[0] > 50:
            df = df.iloc[1:].reset_index(drop=True)

        df["initial_odds"] = df["odds_raw"].apply(extract_odds)

        # Try to extract score from match_result before we overwrite it
        def extract_score_from_result_col(row):
            if pd.isna(row.get("score")) or str(row.get("score")).strip() == "":
                val = str(row.get("match_result", ""))
                if "/" in val:
                    parts = val.split("/")
                    # e.g. '平/平平/1-1'
                    if len(parts) >= 3:
                        possible_score = parts[2].strip()
                        if "-" in possible_score and any(
                            c.isdigit() for c in possible_score
                        ):
                            return possible_score
                    # Fallback: maybe it's in part 2 if format is different?
            return row.get("score")

        if "score" in df.columns and "match_result" in df.columns:
            # Debug
            print("DEBUG: Checking first row match_result:", df.iloc[0]["match_result"])
            df["score"] = df.apply(extract_score_from_result_col, axis=1)
            print("DEBUG: First row score after extraction:", df.iloc[0]["score"])

        df["match_result"] = df["match_result"].apply(extract_result)

        return df
    except Exception as e:
        print(f"Error loading Excel with openpyxl: {e}")
        try:
            from python_calamine import CalamineWorkbook

            wb = CalamineWorkbook.from_path(file_path)
            sheet_name = wb.sheet_names[0]
            rows = wb.get_sheet_by_name(sheet_name).to_python()

            # 简单处理：直接用索引访问，不依赖第一行作为header
            df = pd.DataFrame(rows)
            print(f"Calamine loaded shape: {df.shape}")

            # 假设第一列是 odds_raw，第二列是 match_result...
            # 直接重命名所有列
            cols = list(df.columns)
            new_cols = []
            expected_cols = [
                "odds_raw",
                "match_result",
                "half_full",
                "score",
                "match_name",
            ]

            for i, col in enumerate(cols):
                if i < len(expected_cols):
                    new_cols.append(expected_cols[i])
                else:
                    new_cols.append(f"col_{i}")

            df.columns = new_cols
            print(f"Renamed columns: {df.columns.tolist()}")

            # 清理第一行如果是标题的话
            first_val = str(df.iloc[0]["odds_raw"])
            if not first_val[0].isdigit():
                df = df.iloc[1:].reset_index(drop=True)

            df["initial_odds"] = df["odds_raw"].apply(extract_odds)

            # Apply score extraction for Calamine path too
            if "score" in df.columns and "match_result" in df.columns:
                # Re-define function or use the one from outer scope if accessible (it is not easily accessible here if defined inside try)
                # Better to define it outside or copy logic
                def extract_score_calamine(row):
                    if pd.isna(row.get("score")) or str(row.get("score")).strip() == "":
                        val = str(row.get("match_result", ""))
                        if "/" in val:
                            parts = val.split("/")
                            if len(parts) >= 3:
                                possible_score = parts[2].strip()
                                if "-" in possible_score:
                                    return possible_score
                    return row.get("score")

                df["score"] = df.apply(extract_score_calamine, axis=1)

            df["match_result"] = df["match_result"].apply(extract_result)

            return df
        except Exception as e2:
            print(f"Error loading with calamine: {e2}")
            import traceback

            traceback.print_exc()
            return pd.DataFrame()


def parse_odds_from_note(note):
    """从备注中提取赔率 [主, 平, 客]"""
    try:
        # 提取数字部分
        nums = re.findall(r"\d+\.\d+", note)
        if len(nums) >= 3:
            return [float(x) for x in nums[:3]]
    except:
        pass
    return []


def analyze_match(df, match):
    """分析单场比赛"""
    print(f"\n{'='*50}")
    print(f"分析比赛: {match['code']} {match['name']}")
    print(f"赔率: {match['odds']} (分析赔率: {match.get('analyze_odds')})")
    print(f"备注: {match.get('note', '')}")
    print(f"{'='*50}")

    # 解析完整赔率
    full_odds = parse_odds_from_note(match.get("note", ""))
    home_win, draw_odds, away_win = None, None, None
    if full_odds:
        home_win, draw_odds, away_win = full_odds
        print(f"  解析赔率: 主胜{home_win} 平{draw_odds} 客胜{away_win}")

    # Determine Favorite
    favorite_side = "None"
    if home_win and away_win:
        if home_win < away_win:
            favorite_side = "Home"
            print(f"  赔率倾向: 主队 ({match['name'].split(' vs ')[0]}) 为强队/低赔方")
        elif away_win < home_win:
            favorite_side = "Away"
            print(
                f"  赔率倾向: 客队 ({match['name'].split(' vs ')[1].split(' (')[0]}) 为强队/低赔方"
            )

    # 确保 'initial_odds' 列存在且为数值
    if "initial_odds" not in df.columns:
        print("  [Error] 'initial_odds' column missing.")
        return

    # 策略选择
    target_odds = match.get(
        "analyze_odds", match["odds"]
    )  # This is usually Home Win odds in the dict, but we override

    # User might specify which odds to analyze in the list construction,
    # but here we derived it.

    # In the current setup, `match['odds']` is set to 3.52 (Home), but the user is asking about Como (Away) 1.8/2.2.
    # In the dicts I created:
    # "odds": 3.52, "note": "... 1.8"
    # The code logic below uses `match['odds']` as target IF `analyze_odds` is missing.
    # But I want to target the odds relevant to the "Strong Team" for the database lookup.

    # Let's adjust the logic:
    # Always try to match the "Low Odds" (Strong Team) against the database's "Home Odds" (which are low/strong).
    # Because the database `initial_odds` seems to be mostly 1.x (Strong Home).

    db_odds_mean = df["initial_odds"].mean()  # ~1.86

    mode = "direct"
    lookup_odds = target_odds  # Default

    if home_win and away_win:
        if home_win < 2.5:  # Home is Strong
            lookup_odds = home_win
            mode = "direct"  # Match DB Home (Strong) with Curr Home (Strong)
        elif away_win < 2.5:  # Away is Strong
            lookup_odds = away_win
            mode = "reverse"  # Match DB Home (Strong) with Curr Away (Strong)
        else:
            # Both high? e.g. 2.8 vs 2.8. Match Home to Home.
            lookup_odds = home_win
            mode = "direct"

    print(f"  [分析策略] 匹配库中赔率: {lookup_odds} (模式: {mode})")

    tolerance = 0.2
    similar = df[
        (df["initial_odds"] >= lookup_odds - tolerance)
        & (df["initial_odds"] <= lookup_odds + tolerance)
    ].copy()

    total_similar = len(similar)
    print(
        f"找到 {total_similar} 场历史参考比赛 (基准赔率 {lookup_odds}, 模式: {'反向(客对主)' if mode == 'reverse' else '正向'})"
    )

    if total_similar == 0:
        print("  没有找到足够的历史数据参考。")
        return

    # 2. 胜平负分布 (Outcome Distribution)
    print(f"\n[历史赛果分布]")

    raw_counts = similar["match_result"].value_counts()

    # 归一化统计
    wins = 0  # Today Home Win
    draws = 0  # Today Draw
    losses = 0  # Today Away Win

    favorite_win_count = 0
    underdog_win_count = 0

    for res, count in raw_counts.items():
        res_str = str(res)

        # In DB: '胜' means Low Odds Team Won (Home). '负' means High Odds Team Won (Away).
        # We need to map DB result to Today's result based on Mode.

        # DB Semantics:
        # Win/3/正路 -> Database Home Win (The 1.x odds team won)
        # Loss/0 -> Database Away Win (The underdog won)
        # Draw/1 -> Draw
        # XiaPan -> Underdog Win or Draw

        is_db_home_win = "胜" in res_str or "3" in res_str or "正路" in res_str
        is_db_draw = "平" in res_str or "1" in res_str
        is_db_away_win = "负" in res_str or "0" in res_str
        is_xiapan = "下盘" in res_str

        if is_db_home_win:
            favorite_win_count += count
            if mode == "direct":
                wins += count  # Today Home (Fav) Wins
            else:
                losses += count  # Today Away (Fav) Wins

        elif is_db_away_win:
            underdog_win_count += count
            if mode == "direct":
                losses += count  # Today Away (Und) Wins
            else:
                wins += count  # Today Home (Und) Wins

        elif is_db_draw:
            draws += count
            underdog_win_count += count  # Draw is usually bad for Favorite

        elif is_xiapan:
            # Lower Pan usually means Favorite didn't win (Draw or Loss)
            underdog_win_count += count
            # Distribute roughly
            draws += count * 0.6
            if mode == "direct":
                losses += count * 0.4
            else:
                wins += count * 0.4

    print(f"  [折算后] 主胜: {int(wins)}, 平局: {int(draws)}, 客胜: {int(losses)}")

    total_valid = wins + draws + losses
    if total_valid > 0:
        print(
            f"  概率: 主胜 {wins/total_valid:.1%}, 平局 {draws/total_valid:.1%}, 客胜 {losses/total_valid:.1%}"
        )

    fav_total = favorite_win_count + underdog_win_count
    if fav_total > 0:
        print(f"  [盘路] 强队(低赔方)胜率: {favorite_win_count/fav_total:.1%}")
        if favorite_side != "None":
            print(f"  => 即 {favorite_side} 胜率: {favorite_win_count/fav_total:.1%}")

    # 3. 比分分析 (Score Analysis)
    print(f"\n[比分分析 (Top 5)]")
    if "score" in similar.columns:
        valid_scores = similar[
            similar["score"].notna()
            & similar["score"].astype(str).str.contains(r"\d+-\d+")
        ]["score"]
        if not valid_scores.empty:
            top_scores = valid_scores.value_counts().head(5)
            for score, count in top_scores.items():
                # 如果是反向模式，比分也要反转？ 比如 1-0 变成 0-1
                display_score = score
                if mode == "reverse":
                    try:
                        h, a = score.split("-")
                        display_score = f"{a}-{h} (反)"
                    except:
                        pass
                print(f"  {display_score}: {count}")
        else:
            print("  Score column empty or invalid.")

    # 4. 给出建议
    print(f"\n[分析建议]")
    if total_valid < 3:
        print("  样本过少，仅供参考。")
    else:
        if wins > draws and wins > losses:
            direction = "主胜"
        elif losses > wins and losses > draws:
            direction = "客胜"
        elif draws > wins and draws > losses:
            direction = "平局"
        else:
            direction = "分胜负" if draws < (wins + losses) / 2 else "胜平负均衡"

        print(f"  大数据倾向: {direction}")


# 定义比赛数据 (手动输入或爬取)
matches = [
    {"code": "002", "name": "埃因霍温 vs 拜仁", "odds": 4.40, "note": "4.40 4.50 1.47"},
    {"code": "003", "name": "多特蒙德 vs 国米", "odds": 2.80, "note": "2.80 3.25 2.16"},
    {
        "code": "004",
        "name": "那不勒斯 vs 切尔西",
        "odds": 2.92,
        "note": "2.92 3.25 2.09",
    },
    {"code": "006", "name": "本菲卡 vs 皇马", "odds": 4.05, "note": "4.05 4.00 1.58"},
    {
        "code": "008",
        "name": "勒沃库森 vs 比利亚雷亚尔",
        "odds": 1.55,
        "note": "1.55 4.05 4.22",
    },
    {"code": "009", "name": "法兰克福 vs 热刺", "odds": 3.80, "note": "3.80 3.85 1.65"},
    {
        "code": "015",
        "name": "巴黎圣日耳曼 vs 纽卡斯尔",
        "odds": 1.47,
        "note": "1.47 4.15 4.80",
    },
]

if __name__ == "__main__":
    file_path = r"d:\2025.5.13\aihelper\足.xlsx"
    df = load_data(file_path)

    if not df.empty:
        print(f"Loaded {len(df)} historical records.")
        for match in matches:
            analyze_match(df, match)
    else:
        print("Failed to load data.")
