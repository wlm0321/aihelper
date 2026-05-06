# 课程 1：变量与打印 (Variables & Print)
# 这是一个注释，电脑不会运行它，是给你看的

print("========== 第一课：让电脑说话 ==========")

# 1. 打印 (Print)
# 作用：把信息显示在屏幕上
print("你好！我是未来的 AI 工程师。")
print("Python 其实很简单，就像写英语一样。")

print("\n========== 第二课：变量 (Variables) ==========")

# 2. 变量
# 想象变量是一个“盒子”，我们可以给盒子贴个标签，然后在里面放东西。

# 例子：我们来存一场比赛的信息
# 创建一个叫 home_team 的盒子，里面放 "曼城"
home_team = "曼城"

# 创建一个叫 away_team 的盒子，里面放 "阿森纳"
away_team = "阿森纳"

# 创建一个叫 odds 的盒子，里面放赔率数字
odds = 1.47

# 现在我们把盒子里存的东西打印出来
print("主队是：")
print(home_team)

print("客队是：")
print(away_team)

print("当前赔率是：")
print(odds)

print("\n========== 第三课：简单的计算 ==========")

# 3. 计算
# 我们可以对变量里的数字进行加减乘除

bet_money = 100  # 假设下注 100 块

# 计算预计奖金：本金 * 赔率
# * 代表乘法
win_money = bet_money * odds

print("如果你下注 100 块，预计连本带利可以拿回：")
print(win_money)

# 恭喜你！你已经学会了最基础的 Python 语法。
