import pandas as pd
from datetime import datetime


def analyze_review_0129():
    print("=" * 50)
    print("      2026年1月29日 比赛分析回顾")
    print("=" * 50)

    # Manual data for 2026-01-29 matches (Europa League Round 8)
    matches = [
        {
            "league": "欧联杯",
            "home": "阿斯顿维拉",
            "away": "萨尔茨堡红牛",
            "score": "3-2",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "皇家贝蒂斯",
            "away": "费耶诺德",
            "score": "2-1",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "里尔",
            "away": "弗赖堡",
            "score": "1-0",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "凯尔特人",
            "away": "乌德勒支",
            "score": "4-2",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "斯图加特",
            "away": "年轻人",
            "score": "3-2",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "波尔图",
            "away": "格拉斯哥流浪者",
            "score": "3-1",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "里昂",
            "away": "塞萨洛尼基",
            "score": "4-2",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "中日德兰",
            "away": "萨格勒布迪纳摩",
            "score": "2-0",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "诺丁汉森林",
            "away": "费伦茨瓦罗斯",
            "score": "4-0",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "亨克",
            "away": "马尔默",
            "score": "2-1",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "格拉茨风暴",
            "away": "布兰",
            "score": "1-0",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "卢多戈雷茨",
            "away": "尼斯",
            "score": "1-0",
            "result": "主胜",
        },
        {
            "league": "欧联杯",
            "home": "帕纳辛纳科斯",
            "away": "罗马",
            "score": "1-1",
            "result": "平局",
        },
        {
            "league": "欧联杯",
            "home": "费内巴切",
            "away": "布加勒斯特星",
            "score": "1-1",
            "result": "平局",
        },
        {
            "league": "欧联杯",
            "home": "贝尔格莱德红星",
            "away": "塞尔塔",
            "score": "1-1",
            "result": "平局",
        },
        {
            "league": "欧联杯",
            "home": "前进之鹰",
            "away": "布拉加",
            "score": "0-0",
            "result": "平局",
        },
        {
            "league": "欧联杯",
            "home": "巴塞尔",
            "away": "比尔森胜利",
            "score": "0-1",
            "result": "客胜",
        },
        {
            "league": "欧联杯",
            "home": "特拉维夫马卡比",
            "away": "博洛尼亚",
            "score": "0-3",
            "result": "客胜",
        },
        {
            "league": "沙特联",
            "home": "胡拜尔库迪西亚",
            "away": "利雅得新月",
            "score": "2-2",
            "result": "平局",
        },
        {
            "league": "沙特联",
            "home": "哈森姆",
            "away": "利雅得青年",
            "score": "0-4",
            "result": "客胜",
        },
    ]

    df = pd.DataFrame(matches)

    # Summary Statistics
    total_games = len(df)
    home_wins = len(df[df["result"] == "主胜"])
    draws = len(df[df["result"] == "平局"])
    away_wins = len(df[df["result"] == "客胜"])

    print(f"\n[总体统计]")
    print(f"总场次: {total_games} 场")
    print(f"主胜: {home_wins} 场 ({home_wins/total_games:.1%})")
    print(f"平局: {draws} 场 ({draws/total_games:.1%})")
    print(f"客胜: {away_wins} 场 ({away_wins/total_games:.1%})")

    print("\n[赛果详情]")
    print(f"{'联赛':<6} | {'主队':<10} | {'比分':<5} | {'客队':<10} | {'赛果':<4}")
    print("-" * 55)
    for _, row in df.iterrows():
        print(
            f"{row['league']:<6} | {row['home']:<10} | {row['score']:<5} | {row['away']:<10} | {row['result']:<4}"
        )

    print("\n[复盘重点]")
    print(
        "1. 主场强势爆发: 欧联杯昨日主队胜率极高(>60%)，维拉、贝蒂斯、里昂、波尔图等强队悉数主场取胜。"
    )
    print("2. 进球大战: 凯尔特人4-2、里昂4-2、维拉3-2，大球频出，进攻端表现活跃。")
    print(
        "3. 强队防平: 罗马客场1-1战平帕纳辛纳科斯，利雅得新月客场2-2战平，强队客场作战需防平局。"
    )
    print("4. 冷门: 尼斯客场0-1不敌卢多戈雷茨，属于较明显的冷门。")


if __name__ == "__main__":
    analyze_review_0129()
