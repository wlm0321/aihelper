# -*- coding: utf-8 -*-

"""
Python 基础教程 - 第14课：函数 (Functions)
---------------------------------------------------------
函数就像是一个“工具箱”里的工具。
你把原材料（参数）放进去，它经过加工，给你吐出成品（返回值）。

核心思想：
1. 不要重复造轮子 (DRY - Don't Repeat Yourself)
2. 封装逻辑，让代码更整洁
"""

print("--- 1. 最简单的函数 ---")

# 定义一个打招呼的函数
# def 是 define (定义) 的缩写
def say_hello():
    print("  系统启动中... 数据加载完毕！")

# 调用函数 (如果不调用，上面的代码永远不会执行)
say_hello()
say_hello()


print("\n--- 2. 带参数的函数 (传入原材料) ---")

# 定义一个计算奖金的函数
# bet: 本金, odds: 赔率
def calc_profit(bet, odds):
    profit = bet * odds - bet
    print(f"  投入 {bet} 元，赔率 {odds}，预计净赚: {profit:.2f} 元")

# 调用
calc_profit(100, 1.85)
calc_profit(500, 2.10)


print("\n--- 3. 带返回值的函数 (吐出成品) ---")
# 这种函数最常用，因为它把结果给回你，你可以继续用结果做其他事

def get_risk_level(odds):
    if odds < 1.30:
        return "稳胆 (Low Risk)"
    elif odds < 2.00:
        return "博弈 (Medium Risk)"
    else:
        return "搏冷 (High Risk)"

# 使用返回值
odds1 = 1.15
level1 = get_risk_level(odds1)
print(f"  赔率 {odds1} 的风险等级是: {level1}")

odds2 = 3.50
print(f"  赔率 {odds2} 的风险等级是: {get_risk_level(odds2)}")  # 直接打印返回值


print("\n--- 4. 实战：封装你的分析逻辑 ---")

def analyze_match(home_team, odds, note=""):
    """
    这是一个更复杂的函数，模拟我们之前的分析逻辑
    """
    print(f"正在分析: {home_team} (赔率 {odds})...")
    
    # 1. 基础判断
    if odds < 1.50:
        recommendation = "做胆"
    else:
        recommendation = "防平"
        
    # 2. 结合情报 (你的新需求)
    if "解雇" in note or "内讧" in note:
        recommendation = "避坑/反买"
        print("  ⚠️ 检测到重大利空！")
        
    return recommendation

# 模拟几场比赛
m1_result = analyze_match("曼城", 1.25)
print(f"  -> 结论: {m1_result}\n")

m2_result = analyze_match("卡拉巴赫", 1.89, note="主帅解雇")
print(f"  -> 结论: {m2_result}\n")

m3_result = analyze_match("亚特兰大", 1.60, note="赔率骤降") # 这里逻辑简单，没触发关键词
print(f"  -> 结论: {m3_result}")

