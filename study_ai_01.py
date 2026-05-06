import ollama

# 你的第一个 AI 交互脚本
# 目标：测试本地模型是否能正常对话

def hello_ai():
    print("正在呼叫 AI (模型: llama3.2)...")
    
    try:
        # 调用 Ollama 的 chat 接口
        # model: 你本地安装的模型名字 (刚才查到你有 llama3.2)
        # messages: 对话列表，role='user' 代表你说的话
        response = ollama.chat(model='llama3.2', messages=[
            {
                'role': 'user',
                'content': '你好！请用一句话介绍你自己，并告诉我作为一个AI应用工程师，除了Python还需要学什么？',
            },
        ])
        
        # 打印 AI 的回复
        # content 就在 response['message']['content'] 里
        ai_reply = response['message']['content']
        print("\nAI 回复成功：")
        print("-" * 30)
        print(ai_reply)
        print("-" * 30)
        
    except Exception as e:
        print(f"\n出错啦！可能是 Ollama 服务没启动。\n错误信息: {e}")
        print("请尝试在另一个终端运行 'ollama serve' 命令。")

if __name__ == "__main__":
    hello_ai()
