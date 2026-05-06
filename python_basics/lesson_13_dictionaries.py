# Lesson 13: 字典 (Dictionary) - 给数据贴上标签
# 之前我们学的列表 (List) 像是排队，只能按 0, 1, 2 的位置找人。
# 字典 (Dictionary) 像是查字典，通过 "关键词" (Key) 找到 "内容" (Value)。

# ==========================================
# 1. 为什么需要字典？
# ==========================================
# 如果只用列表存比赛信息：
match_list = ["曼城", "阿森纳", 1.85, 3.50]
# 你必须记住：索引0是主队，索引2是主胜赔率... 这太容易搞混了！

# 用字典就清晰多了：
match_dict = {
    "home": "曼城",  # Key: "home", Value: "曼城"
    "away": "阿森纳",
    "win_odds": 1.85,
    "draw_odds": 3.50,
}
print(f"主队是: {match_dict['home']}")
print(f"主胜赔率: {match_dict['win_odds']}")

# ==========================================
# 2. 核心操作：增、删、改、查
# ==========================================

# 【查】获取数据
# print(match_dict['score'])  # ❌ 报错！因为没有 'score' 这个 Key
# 推荐用 .get() 方法，找不到不会报错，还可以设默认值
score = match_dict.get("score", "比分未出")
print(f"当前比分: {score}")

# 【改】修改数据
match_dict["win_odds"] = 1.80  # 赔率变了
print(f"最新赔率: {match_dict['win_odds']}")

# 【增】新增数据
match_dict["weather"] = "晴天"  # 直接赋值一个新的 Key
print(f"新增天气: {match_dict}")

# ==========================================
# 3. 实战：处理比赛列表 (List of Dictionaries)
# 这是分析脚本中最常见的数据结构！
# ==========================================
print("\n--- 实战：分析多场比赛 ---")

matches = [
    {"id": "001", "home": "日本", "odds": 1.25},
    {"id": "002", "home": "韩国", "odds": 2.10},
    {"id": "003", "home": "中国", "odds": 8.50},
]

for m in matches:
    # m 就是一个字典
    team = m["home"]
    odds = m["odds"]

    # 简单分析
    if odds < 1.50:
        comment = "稳如老狗"
    elif odds > 5.0:
        comment = "爆冷预警"
    else:
        comment = "势均力敌"

    print(f"比赛 {m['id']}: {team} (赔率 {odds}) -> {comment}")

# ==========================================
# 4. 进阶：你的“纠结”解决器
# 模拟你现在的心理活动：信心不足怎么办？
# ==========================================
print("\n--- 进阶：智能避坑系统 (Risk Filter) ---")

today_matches = [
    {
        "id": "002",
        "home": "卡拉巴赫",
        "odds": 1.89,
        "confidence": 6.1,
        "note": "主帅解雇+锋线荒",
    },
    {
        "id": "009",
        "home": "斯拉维亚",
        "odds": 1.27,
        "confidence": 9.4,
        "note": "主帅解雇+锋线荒",
    },
]

for m in today_matches:
    print(f"正在分析 {m['id']} {m['home']}...")

    # 规则 1: 信心指数 < 6.5 的，直接跳过
    if m["confidence"] < 6.5:
        print(f"  ❌ 信心只有 {m['confidence']}，太纠结了！建议：跳过 (Pass)")
        continue  # 【重要】continue 会直接进入下一次循环，不再执行后面的代码

    # 规则 2: 检查是否有负面情报
    if "解雇" in m.get("note", ""):
        print(f"  ⚠️ 警告：有负面消息 ({m['note']})，建议防冷")
    else:
        print(f"  ✅ 信心 {m['confidence']} 且无利空，这是今天的稳胆！")
