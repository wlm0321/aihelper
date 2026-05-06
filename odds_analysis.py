import pandas as pd
import ollama
import json
import re

# 1. 读取 Excel 文件
excel_path = "足.xlsx"
try:
    try:
        df = pd.read_excel(excel_path, engine="calamine")
    except Exception as inner_e:
        print(f"使用 calamine 引擎读取失败: {inner_e}，尝试 openpyxl 引擎...")
        df = pd.read_excel(excel_path, engine="openpyxl")
    print(f"成功读取文件: {excel_path}")
    print(f"包含列: {df.columns.tolist()}")

    odds_col = df.columns[0]
    odds_split = df[odds_col].astype(str).str.split("-", n=2, expand=True)
    odds_split.columns = ["initial_odds", "float_odds", "final_odds"]
    df = pd.concat([df, odds_split], axis=1)

    for c in ["initial_odds", "float_odds", "final_odds"]:
        df[c] = pd.to_numeric(df[c], errors="coerce")

    print("\n拆分后的赔率列预览:")
    print(df[["initial_odds", "float_odds", "final_odds"]].head(20))

    print("\n初始赔率统计:")
    print(df["initial_odds"].describe())

    print("\n浮动赔率统计:")
    print(df["float_odds"].describe())

    print("\n最终赔率统计:")
    print(df["final_odds"].describe())
except Exception as e:
    print(f"读取文件失败: {e}")
    exit()

# 2. 定义分析函数
def parse_result_column(col_data):
    """
    解析 '结果/半全场/比分' 格式的列
    例如: '平/平平/1-1' -> result='平', half_full='平平', score='1-1'
    """
    # 确保是字符串
    s = str(col_data).strip()
    if pd.isna(col_data) or s == 'nan':
        return None, None, None, None
    
    # 处理 "拉黑..." 等备注情况
    if "拉黑" in s:
        return None, None, None, s  # 仅作为备注返回
        
    parts = s.split('/')
    if len(parts) >= 3:
        # 标准格式: 结果/半全场/比分
        return parts[0], parts[1], parts[2], None
    elif len(parts) == 1:
        # 可能是 "下盘" 或 "正路" 这种简写
        return parts[0], None, None, None
        
    return None, None, None, s # 其他无法解析的作为备注

def parse_score_outcome(score_str):
    """
    根据比分细化为 主胜 / 主负 / 平局
    例如: '1-0' -> 主胜, '0-1' -> 主负
    """
    if pd.isna(score_str):
        return None
    s = str(score_str).strip()
    m = re.match(r"^(\\d+)\\s*-\\s*(\\d+)$", s)
    if not m:
        return None
    home = int(m.group(1))
    away = int(m.group(2))
    if home > away:
        return "主胜"
    if home < away:
        return "主负"
    return "平局"
def analyze_match(row_data):
    """
    将单行数据发送给 Llama3.2 进行分析
    """
    # ... (保持原有逻辑不变，为了节省 Token，暂时不修改 analyze_match 内部细节，
    #      但因为我们现在有了更多解析后的字段，row_data 里会包含这些新字段)
    
    # 将行数据转换为易读的字符串格式
    match_info = row_data.to_json(force_ascii=False)
    
    prompt = f"""
    你是一个专业的足球赛事分析师。请根据以下比赛的赔率和基本面数据，分析比赛可能的走势。
    重点关注赔率的变化（如果有初赔和终赔），以及主客队的对比。
    
    数据如下 (JSON格式):
    {match_info}
    
    请简要输出：
    1. 关键变化点
    2. 预测方向 (主胜/平局/客胜)
    3. 信心指数 (1-10)
    """

    try:
        response = ollama.chat(model='llama3.2', messages=[
            {
                'role': 'user',
                'content': prompt,
            },
        ])
        return response['message']['content']
    except Exception as e:
        return f"模型调用失败: {e}"

# 3. 数据清洗与解析
# 3.1 解析第一列赔率
# 注意：避免重复添加列。如果列已存在，先删除或跳过
if 'initial_odds' not in df.columns:
    odds_col = df.columns[0]
    split_odds = df[odds_col].astype(str).str.split("-", n=2, expand=True)
    # 确保只有3列，防止数据异常导致更多列
    if split_odds.shape[1] > 3:
        split_odds = split_odds.iloc[:, :3]
    elif split_odds.shape[1] < 3:
        # 如果列不够，补齐
        while split_odds.shape[1] < 3:
            split_odds[split_odds.shape[1]] = None
            
    split_odds.columns = ["initial_odds", "float_odds", "final_odds"]
    df = pd.concat([df, split_odds], axis=1)

    for c in ["initial_odds", "float_odds", "final_odds"]:
        df[c] = pd.to_numeric(df[c], errors="coerce")

# 3.2 解析后面几列的结果
# 假设第2列是主要结果列 (索引1)
result_col_name = df.columns[1] 
print(f"正在解析结果列: {result_col_name} ...")

# 应用解析函数
# zip操作会返回一个生成器，我们需要将其转换为列表以便赋值给 DataFrame
parsed_results = df[result_col_name].apply(parse_result_column).tolist()
df['match_result'] = [x[0] for x in parsed_results]
df['half_full'] = [x[1] for x in parsed_results]
df['score'] = [x[2] for x in parsed_results]
df['note'] = [x[3] for x in parsed_results]

# 打印预览
print("\n解析后的完整数据预览 (前 10 行非空结果):")
cols_to_show = ['initial_odds', 'final_odds', 'match_result', 'half_full', 'score', 'note']
# 只显示至少有一个结果字段不为空的行
preview_df = df.dropna(subset=['match_result', 'note'], how='all')[cols_to_show].head(10)
print(preview_df)

# 3.3 简单的统计分析
if not df['match_result'].isna().all():
    print("\n赛果分布统计 (Top 10):")
    print(df['match_result'].value_counts().head(10))

# 3.4 进阶统计：赔率变化 vs 结果
print("\n" + "="*50)
print("【赔率变化与赛果关联统计】")
print("="*50)

# 只分析同时有初赔、终赔、和赛果的记录
analysis_df = df.dropna(subset=['initial_odds', 'final_odds', 'match_result']).copy()

if len(analysis_df) == 0:
    print("没有找到同时包含[初赔、终赔、赛果]的完整记录，无法进行关联分析。")
else:
    # 计算赔率变化
    analysis_df['odds_diff'] = analysis_df['final_odds'] - analysis_df['initial_odds']
    
    # 定义变化类型
    def get_trend(diff):
        if diff < -0.01: return "赔率下调 (降水)"
        if diff > 0.01:  return "赔率上调 (升水)"
        return "赔率走稳"
        
    analysis_df['trend'] = analysis_df['odds_diff'].apply(get_trend)
    
    # 分组统计
    print(f"共分析有效记录: {len(analysis_df)} 条")
    
    for trend in ["赔率下调 (降水)", "赔率上调 (升水)", "赔率走稳"]:
        subset = analysis_df[analysis_df['trend'] == trend]
        count = len(subset)
        if count > 0:
            print(f"\n>> {trend} (共 {count} 场):")
            # 统计前5名赛果及其占比
            top_results = subset['match_result'].value_counts(normalize=True).head(5)
            for res, prob in top_results.items():
                print(f"   - {res}: {prob:.1%} ({int(prob*count)}场)")
        else:
            print(f"\n>> {trend}: 无记录")

    # 针对“下盘”按照比分方向细化为主胜/主负/平局
    print("\n" + "-"*50)
    print("【下盘细化：根据比分拆成主胜/主负/平局】")
    print("-"*50)
    analysis_df['score_outcome'] = analysis_df['score'].apply(parse_score_outcome)
    down_df = analysis_df[(analysis_df['match_result'] == "下盘") & analysis_df['score_outcome'].notna()]
    if len(down_df) == 0:
        print("没有带比分的下盘记录，无法细化。")
    else:
        print(f"带比分的下盘记录: {len(down_df)} 条")
        print("\n整体下盘比分方向分布:")
        print(down_df['score_outcome'].value_counts())

        for trend in ["赔率下调 (降水)", "赔率上调 (升水)", "赔率走稳"]:
            sub = down_df[down_df['trend'] == trend]
            if len(sub) == 0:
                continue
            print(f"\n>> {trend} 下的下盘比分方向分布 (共 {len(sub)} 场):")
            print(sub['score_outcome'].value_counts())

# 4. 批量处理（AI 分析部分）
print("\n开始分析前 3 场比赛 (带结果)...")
for index, row in df.head(3).iterrows():
    print("-" * 50)
    print(f"正在分析第 {index + 1} 场比赛...")
    result = analyze_match(row)
    print("【AI 分析结果】:")
    print(result)
    print("-" * 50)

print("\n分析完成！")
