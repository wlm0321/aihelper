import pandas as pd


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

        # Robust Odds Extraction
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
                return float(parts[0])
            except:
                return None

        df["initial_odds"] = df["odds_raw"].apply(extract_odds)

        # Robust Result Extraction
        def extract_result(val):
            if pd.isna(val):
                return None
            s = str(val).strip()
            # If contains /, take first part
            if "/" in s:
                return s.split("/")[0].strip()
            return s

        df["match_result"] = df["match_result"].apply(extract_result)

        return df
    except Exception as e:
        print(f"Error loading Excel with openpyxl: {e}")
        # Fallback to python-calamine if openpyxl fails (try different import if needed)
        try:
            from python_calamine import CalamineWorkbook

            wb = CalamineWorkbook.from_path(file_path)
            sheet_name = wb.sheet_names[0]
            rows = wb.get_sheet_by_name(sheet_name).to_python()
            df = pd.DataFrame(rows[1:], columns=rows[0])
            return df
        except Exception as e2:
            print(f"Error loading with calamine: {e2}")
            return pd.DataFrame()


def analyze_match(df, match):
    """分析单场比赛"""
    print(f"\nAnalyzing: {match['name']} (Odds: {match['odds']})")

    # 1. 赔率相似度分析 (Tolerance 0.1)
    target_odds = match.get("analyze_odds", match["odds"])
    tolerance = 0.1

    # 确保 'initial_odds' 列存在且为数值
    if "initial_odds" not in df.columns:
        # 尝试查找包含 '赔' 字样的列作为初始赔率
        possible_cols = [
            c for c in df.columns if "赔" in str(c) or "odds" in str(c).lower()
        ]
        if possible_cols:
            df["initial_odds"] = pd.to_numeric(df[possible_cols[0]], errors="coerce")
        else:
            print(
                f"  [Warning] Cannot find odds column in Excel. Available columns: {list(df.columns)}"
            )
            return

    # 转换赔率列为数值
    df["initial_odds"] = pd.to_numeric(df["initial_odds"], errors="coerce")

    similar = df[
        (df["initial_odds"] >= target_odds - tolerance)
        & (df["initial_odds"] <= target_odds + tolerance)
        & (df["match_result"].notna())
    ]

    if len(similar) == 0:
        print(
            f"  No similar historical matches found for odds {target_odds} (+/- {tolerance})"
        )
        return

    # 2. 统计胜平负
    # Try to derive result from score first
    def get_outcome(row):
        # Helper to parse score string "1-1"
        def parse_score_str(s):
            if not isinstance(s, str) or "-" not in s:
                return None
            try:
                # Find pattern digit-digit
                import re

                match = re.search(r"(\d+)-(\d+)", s)
                if match:
                    h, a = int(match.group(1)), int(match.group(2))
                    if h > a:
                        return "Home"
                    if h < a:
                        return "Away"
                    return "Draw"
            except:
                pass
            return None

        # 1. Try 'score' column
        res = parse_score_str(str(row.get("score", "")))
        if res:
            return res

        # 2. Try 'match_result' column (Format A: "平/平平/1-1")
        mr = str(row.get("match_result", ""))
        res = parse_score_str(mr)  # Look for score inside string
        if res:
            return res

        # 3. Fallback to keywords in match_result
        if any(x in mr for x in ["胜", "主胜", "3"]):
            return "Home"
        if any(x in mr for x in ["平", "1"]):
            return "Draw"
        if any(x in mr for x in ["负", "客胜", "0"]):
            return "Away"

        # 4. Infer from "正路"/"下盘" if odds suggest a clear favorite
        try:
            odds = float(row.get("initial_odds", 0))
            if 1.0 < odds < 2.5:  # Home is favorite
                if "正路" in mr:
                    return "Home"
                if "下盘" in mr:
                    return "Away"  # Actually Non-Home (Draw/Away)
            elif odds > 3.0:  # Away is favorite (or Home is underdog)
                # This is trickier, usually "正路" means favorite wins (Away)
                pass
        except:
            pass

        return "Unknown"

    similar = similar.copy()  # Avoid SettingWithCopyWarning
    similar["outcome"] = similar.apply(get_outcome, axis=1)
    results = similar["outcome"].value_counts(normalize=True)

    home_win = results.get("Home", 0)
    draw = results.get("Draw", 0)
    away_win = results.get("Away", 0)
    unknown = results.get("Unknown", 0)

    print(f"  Similar Matches Found: {len(similar)}")
    print(
        f"  Win Rate Distribution: Home {home_win:.0%} | Draw {draw:.0%} | Away {away_win:.0%} | Unknown {unknown:.0%}"
    )

    # 3. 推荐方向
    confidence = 0
    prediction = "No clear trend"

    non_home = draw + away_win

    if home_win > 0.5:
        prediction = "主胜"
        confidence = int(home_win * 5)
    elif non_home > 0.6:
        prediction = "让负 (客不败)"
        confidence = int(non_home * 5)
    elif draw > 0.3:
        prediction = "平局"
        confidence = 3

    print(f"  AI Recommendation: {prediction} (Confidence: {confidence}/5)")
    print(f"  Intelligence Note: {match.get('note', '')}")

    # 4. 比分分析 (Score Analysis)
    if "score" in similar.columns:
        print("  Score Analysis:")
        # Filter valid scores
        valid_scores = similar[
            similar["score"].notna() & similar["score"].astype(str).str.contains("-")
        ]["score"]
        if not valid_scores.empty:
            top_scores = valid_scores.value_counts(normalize=True).head(3)
            for score, prob in top_scores.items():
                print(f"    {score}: {prob:.0%}")
        else:
            # Try to extract from match_result if score col is empty
            extracted_scores = []
            for mr in similar["match_result"].dropna():
                import re

                m = re.search(r"(\d+-\d+)", str(mr))
                if m:
                    extracted_scores.append(m.group(1))

            if extracted_scores:
                from collections import Counter

                counts = Counter(extracted_scores)
                total = len(extracted_scores)
                print(f"    (Extracted from Result Column)")
                for score, count in counts.most_common(3):
                    print(f"    {score}: {count/total:.0%}")


def main():
    file_path = "d:\\2025.5.13\\aihelper\\足.xlsx"
    print("Loading historical data...")
    df = load_data(file_path)

    if df.empty:
        print("Failed to load data.")
        return

    # 1.23 Matches to Analyze (Comprehensive List)
    matches = [
        {
            "code": "001",
            "name": "纽卡斯尔喷气机 vs 惠灵顿凤凰",
            "league": "澳超",
            "odds": 1.59,
            "analyze_odds": 1.59,
            "note": "澳超: 主队(1.59)强让，关注主胜。",
        },
        {
            "code": "002",
            "name": "越南U23 vs 韩国U23",
            "league": "亚青",
            "odds": 5.10,
            "analyze_odds": 1.54,  # Analyze Away
            "note": "亚青: 韩国U23做客(1.54)。",
        },
        {
            "code": "003",
            "name": "比勒费尔德 vs 基尔",
            "league": "德乙",
            "odds": 2.00,
            "analyze_odds": 2.00,
            "note": "德乙: 主胜2.00分胜负。",
        },
        {
            "code": "004",
            "name": "达姆施塔特 vs 纽伦堡",
            "league": "德乙",
            "odds": 1.80,
            "analyze_odds": 1.80,
            "note": "德乙: 主队1.80低水。",
        },
        {
            "code": "005",
            "name": "欧塞尔 vs 巴黎圣日耳曼",
            "league": "法甲",
            "odds": 9.70,
            "analyze_odds": 1.18,  # Analyze Away
            "note": "法甲: 巴黎做客深盘(1.18)。",
        },
        {
            "code": "006",
            "name": "波城FC vs 格勒诺布尔",
            "league": "法乙",
            "odds": 1.71,
            "analyze_odds": 1.71,
            "note": "法乙: 主队残阵(6人停赛) vs 客队残阵(核心停赛)。波城主场低迷(5场不胜)，格勒客场虫(胜率<30%)。历史交锋波城7场不败。预测：平局大师对决，首选平，次选小球(1-1/1-0)。",
        },
        {
            "code": "007",
            "name": "阿纳西 vs 克莱蒙",
            "league": "法乙",
            "odds": 1.80,
            "analyze_odds": 1.80,
            "note": "法乙: 主胜1.80。",
        },
        {
            "code": "008",
            "name": "罗达JC vs 奥斯",
            "league": "荷乙",
            "odds": 1.41,
            "analyze_odds": 1.41,
            "note": "荷乙: 主胜1.41深盘。",
        },
        {
            "code": "009",
            "name": "坎布尔 vs 埃因霍温FC",
            "league": "荷乙",
            "odds": 1.29,
            "analyze_odds": 1.29,
            "note": "荷乙: 主胜1.29超深盘。",
        },
        {
            "code": "010",
            "name": "圣保利 vs 汉堡",
            "league": "德甲",
            "odds": 2.57,
            "analyze_odds": 2.57,
            "note": "德甲: 汉堡德比，均势赔率。",
        },
        {
            "code": "012",
            "name": "德比郡 vs 西布罗姆维奇",
            "league": "英冠",
            "odds": 2.40,
            "analyze_odds": 2.40,
            "note": "英冠: 难兄难弟，2.40主胜。",
        },
        {
            "code": "013",
            "name": "莱万特 vs 埃尔切",
            "league": "西甲",
            "odds": 2.24,
            "analyze_odds": 2.37,  # Analyze initial 2.37 as per user request
            "note": "西甲: 初始2.37阻上，看好客不败。",
        },
        {
            "code": "014",
            "name": "卡萨皮亚 vs 阿维斯SAD",
            "league": "葡超",
            "odds": 1.70,
            "analyze_odds": 1.70,
            "note": "葡超: 主胜1.70。",
        },
    ]

    print(f"\nStarting Analysis for {len(matches)} matches...")
    for match in matches:
        analyze_match(df, match)


if __name__ == "__main__":
    main()
