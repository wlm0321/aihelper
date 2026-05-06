import ollama
# 简单的一行代码，调用你本地的模型
response = ollama.chat(model='llama3.2', messages=[
  {
    'role': 'user',
    'content': '你好，请自我介绍一下。',
  },
])

print(response['message']['content'])