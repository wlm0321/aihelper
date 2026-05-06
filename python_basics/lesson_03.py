# Lesson 03: 列表 (List) 与 循环 (Loop)
# 在AI和数据分析中，我们很少处理“一个数据”，通常是处理“一堆数据”（比如一天的所有比赛）。

# 1. 列表 (List)：就像Excel里的一列数据，用方括号 [] 包起来
match_odds = [1.45, 2.10, 3.80, 1.95]
print("今天关注的赔率列表：", match_odds)

# 访问列表中的特定数据（索引从0开始）
print("第一场比赛的赔率：", match_odds[0])
print("最后一场比赛的赔率：", match_odds[-1])

print("-" * 20) # 打印分割线

# 2. 循环 (For Loop)：批量处理数据
# 就像工厂流水线，把列表里的数据一个一个拿出来处理
print("开始批量计算100元投注的预计奖金：")

for odd in match_odds:
    # 这里的 odd 只是一个临时名字，代表当前拿到的那个赔率
    win = 100 * odd
    # round(数字, 2) 是保留两位小数的意思
    print(f"赔率 {odd} -> 预计奖金: {round(win, 2)} 元")

print("批量计算结束！")
