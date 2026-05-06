# Lesson 06: 函数 (Function) - 打造你的专属工具
# 编程里最爽的事情就是：把一段复杂的代码打包成一个“工具”，下次直接调用，不用重写。

# 1. 定义函数 (Def)
# 就像你给AI下指令："def" 是定义，后面是工具名字
def analyze_odds(odds):
    """
    这是一个我自定义的工具，用来分析赔率
    输入：odds (赔率数字)
    输出：分析结果字符串
    """
    if odds < 1.50:
        return "稳胆 (低赔)"
    elif odds < 2.00:
        return "博单 (中赔)"
    else:
        return "冷门 (高赔)"

print("--- 开始测试我的工具 ---")

# 2. 调用函数 (Call)
# 就像用 Excel 公式一样简单
result1 = analyze_odds(1.25)
print(f"赔率 1.25 的分析结果：{result1}")

result2 = analyze_odds(2.80)
print(f"赔率 2.80 的分析结果：{result2}")

print("-" * 20)

# 3. 进阶：带多个参数的函数
# 计算净利润工具：输入 投注额 和 赔率
def calculate_profit(money, odds):
    # 奖金 = 本金 * 赔率
    # 净利润 = 奖金 - 本金
    profit = (money * odds) - money
    return profit

my_bet = 100
my_odds = 2.10
my_profit = calculate_profit(my_bet, my_odds)

print(f"投入 {my_bet} 元，赔率 {my_odds}，预计净赚：{my_profit:.2f} 元")
