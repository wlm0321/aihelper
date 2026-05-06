# 课程 2：数据类型 (Data Types)
# 编程里，不同的数据有不同的“身份”

print("========== 认识数据类型 ==========")

# 1. 字符串 (String) - 就是文本
# 必须用引号 (单引号 ' 或双引号 " 都可以) 包起来
team_name = "皇马"
print("变量 team_name 的值是：", team_name)
print("它的类型是：字符串 (str)")

print("-" * 20)

# 2. 整数 (Integer) - 没有小数点的数字
# 比如进球数、排名
goals = 3
print("变量 goals 的值是：", goals)
print("它的类型是：整数 (int)")

print("-" * 20)

# 3. 浮点数 (Float) - 带小数点的数字
# 比如赔率、胜率
odds = 1.25
print("变量 odds 的值是：", odds)
print("它的类型是：浮点数 (float)")

print("-" * 20)

# 4. 布尔值 (Boolean) - 只有两个值：真 (True) 或 假 (False)
# 用来做判断，比如：是不是主场？赢没赢？
is_home_game = True  # 是主场
is_win = False       # 没赢

print("变量 is_home_game 的值是：", is_home_game)
print("它的类型是：布尔值 (bool)")

print("\n========== 类型转换小测试 ==========")
# 有时候我们需要把“字符串的数字”变成“真正的数字”
# 比如从 Excel 读出来的数据可能是文本 "1.5"

odds_str = "1.5"
# 如果直接 print(odds_str + 1) 会报错，因为文本不能和数字相加

# 必须先转换
real_odds = float(odds_str)  # 变成小数
result = real_odds + 1       # 现在可以计算了

print("把文本 '1.5' 转换成数字后 + 1 的结果是：", result)
