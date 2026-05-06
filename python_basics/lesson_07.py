# Lesson 07: 字典 (Dictionary) - 给数据贴标签
# 列表 List 是 [1, 2, 3]，它是按顺序排的。
# 字典 Dict 是 {"姓名": "张三", "年龄": 18}，它是按“键值对”存的。
# 这在 AI 和 API 数据中 无处不在！

# 1. 创建一个字典
# 描述一场比赛，光有赔率不够，还要知道是谁踢谁
match = {
    "home_team": "曼城",      # 主队 (Key: Value)
    "away_team": "切尔西",    # 客队
    "odds": 1.45,            # 赔率
    "is_hot": True           # 是否热门
}

print("整场比赛信息：", match)

# 2. 查字典 (Access)
# 通过“标签”拿数据，而不是通过顺序号
print(f"主队是：{match['home_team']}")  # 注意：外面双引号，里面就得单引号
print(f"当前赔率：{match['odds']}")

print("-" * 20)

# 3. 字典 + 列表 (实战最常见结构)
# 一天的比赛列表，里面每一项都是一个比赛字典
today_matches = [
    {"home": "皇马", "odds": 1.20},
    {"home": "巴萨", "odds": 1.80},
    {"home": "马竞", "odds": 2.10}
]

print("开始遍历今日比赛列表：")
for m in today_matches:
    # m 现在就是其中一个小字典
    team = m["home"]
    odd = m["odds"]
    
    # 结合之前的 if 判断
    if odd < 1.5:
        tag = "稳"
    else:
        tag = "险"
        
    print(f"球队：{team} | 赔率：{odd} -> 评价：{tag}")
