# Lesson 04: 条件判断 (If/Else)
# AI的核心就是“做决定”。如果...就...，否则...

odds = 1.65
print(f"当前分析赔率：{odds}")

# 1. 基本判断
if odds < 1.50:
    print("判断：超低赔率，主队非常稳，建议做胆。")
elif odds < 2.00:
    print("判断：中低赔率，主队有优势，但要防平。")
else:
    print("判断：高赔率，比赛悬念大，需结合基本面分析。")

print("-" * 20)

# 2. 结合列表和判断（实战模拟）
# 模拟一组比赛数据：[赔率, "主队名"]
matches = [
    [1.10, "曼城"],
    [1.85, "利物浦"],
    [2.40, "切尔西"]
]

print("开始扫描今日重点比赛：")
for match in matches:
    # match[0] 是赔率，match[1] 是队名
    current_odd = match[0]
    team_name = match[1]
    
    if current_odd < 1.30:
        print(f"发现稳胆：{team_name} (赔率 {current_odd})")
    else:
        print(f"普通场次：{team_name} (赔率 {current_odd})")
