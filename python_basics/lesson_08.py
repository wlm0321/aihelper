# Lesson 08: 模块与库 (Modules & Libraries)
# ---------------------------------------------------------
# 知识点：
# 1. 什么是模块：别人写好的代码文件，你可以直接拿来用。
# 2. import 关键字：引入模块的咒语。
# 3. 常用内置模块：random (随机), time (时间), math (数学)。
# ---------------------------------------------------------

# 1. 引入模块
import random  # 引入随机数模块
import time    # 引入时间模块

print("--- 模拟 AI 思考过程 ---")
print("正在读取历史数据...")
time.sleep(1)  # 让程序暂停 1 秒，模拟耗时操作
print("读取完成！")

# 2. 使用 random 模块模拟比赛
# 场景：003 阿拉木图 vs 布鲁日
# 赔率转化的大致概率：主胜 15%，平局 20%，客胜 65%

print("\n--- 开始模拟比赛结果 (蒙特卡洛模拟) ---")

def simulate_game():
    # 生成一个 1 到 100 的随机整数
    r = random.randint(1, 100)
    
    # 根据概率划分区间
    if r <= 15:
        return "主胜 (爆冷)"
    elif r <= 35:  # 15 + 20 = 35
        return "平局"
    else:
        return "客胜 (正路)"

# 模拟 5 次
for i in range(1, 6):
    result = simulate_game()
    print(f"第 {i} 次模拟: {result}")

# 3. 为什么模块很重要？
# 我们的 odds_analysis.py 中用到的 pandas 就是一个超级强大的第三方模块。
# 它能帮我们处理 Excel，不用我们自己写读写文件的底层代码。
# Python 的强大之处就在于有海量的模块库 (Libraries)。

print("\n--- 练习 ---")
print("试着修改上面的概率区间，看看模拟结果有什么变化。")
