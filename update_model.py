import pandas as pd
from python_calamine import CalamineWorkbook
from openpyxl import Workbook
import os

# Define the new data to append
new_data = [
    ["1.47 1.43 1.5", "平", "平平", "1-1", "德甲 沃夫斯堡"],
    ["2.02 1.98 2.08", "下盘", "胜胜", "3-1", "德乙 凯泽(客队赔率)"],
    ["2.17 2.38", "平", "平平", "3-3", "德乙 波鸿"],
    ["2.35 2.47 2.3", "下盘", "负负", "0-1", "西甲 赫塔费"],
    ["1.46 1.39", "正路", "负负", "0-2", "荷甲 赫拉克勒(客队赔率)"]
]

file_path = '足.xlsx'

if not os.path.exists(file_path):
    print(f"Error: {file_path} not found.")
    exit()

try:
    print("Reading existing file with calamine...")
    wb = CalamineWorkbook.from_path(file_path)
    # Assuming first sheet
    sheet_name = wb.sheet_names[0]
    rows = wb.get_sheet_by_name(sheet_name).to_python()
    
    print(f"Read {len(rows)} rows.")
    
    # Create a new openpyxl workbook to write back (clean slate, avoiding style errors)
    new_wb = Workbook()
    ws = new_wb.active
    
    # Write old rows
    for row in rows:
        ws.append(row)
        
    # Append new rows
    for row in new_data:
        ws.append(row)
        print(f"Appended: {row}")
        
    new_wb.save(file_path)
    print(f"Successfully saved updated file with {ws.max_row} rows to {file_path}")
    
except Exception as e:
    print(f"An error occurred: {e}")
