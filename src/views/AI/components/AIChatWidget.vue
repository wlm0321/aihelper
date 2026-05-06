<template>
  <div class="ai-chat-widget" :class="{ expanded: isExpanded }">
    <div class="chat-header" @click="toggleChat">
      <div class="header-content">
        <span class="ai-avatar">AI</span>
        <span class="chat-title">智能客服</span>
        <span class="unread-count" v-if="unreadCount > 0">{{ unreadCount }}</span>
      </div>
      <button class="close-btn" @click.stop="closeChat">×</button>
    </div>

    <div class="chat-body" v-if="isExpanded">
      <div class="messages-container" ref="messagesContainer">
        <div v-for="(message, index) in messages" :key="index" :class="['message', message.type]">
          <div class="message-content">
            <span class="sender-avatar" v-if="message.type === 'ai'">AI</span>
            <div class="text" v-html="formatMessage(message.text)"></div>
            <span class="sender-avatar" v-if="message.type === 'user'">你</span>
          </div>
          <div class="message-time">{{ formatTime(message.time) }}</div>
        </div>
        <div v-if="isTyping" class="message ai">
          <div class="message-content">
            <span class="sender-avatar">AI</span>
            <div class="text typing-indicator"><span></span><span></span><span></span></div>
          </div>
        </div>
      </div>

      <div class="input-area">
        <textarea v-model="userInput" @keydown.enter.exact.prevent="sendMessage" placeholder="请输入您的问题..."></textarea>
        <button class="send-btn" @click="sendMessage" :disabled="!userInput.trim()">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, watch, nextTick, onMounted } from "vue";
import axios from "axios";

export default {
  name: "AIChatWidget",

  props: {
    apiUrl: {
      type: String,
      default: "https://your-ai-api-endpoint.com/chat"
    },
    initialGreeting: {
      type: String,
      default: "您好！我是智能客服助手，请问有什么可以帮您？"
    },
    position: {
      type: String,
      default: "bottom-right", // 'bottom-right', 'bottom-left', 'top-right', 'top-left'
      validator: value => ["bottom-right", "bottom-left", "top-right", "top-left"].includes(value)
    }
  },

  setup(props) {
    const isExpanded = ref(false);
    const userInput = ref("");
    const messages = ref([]);
    const unreadCount = ref(0);
    const isTyping = ref(false);
    const messagesContainer = ref(null);

    // 初始化问候语
    onMounted(() => {
      addMessage(props.initialGreeting, "ai");
    });

    // 监听消息变化，自动滚动到底部
    watch(
      messages,
      () => {
        nextTick(() => {
          scrollToBottom();
        });
      },
      { deep: true }
    );

    // 发送消息
    const sendMessage = async () => {
      const text = userInput.value.trim();
      if (!text) return;

      // 添加用户消息
      addMessage(text, "user");
      userInput.value = "";

      // AI回复
      isTyping.value = true;
      try {
        const response = await axios.post(props.apiUrl, {
          message: text,
          history: messages.value.slice(-5) // 发送最近5条消息作为上下文
        });

        addMessage(response.data.reply, "ai");
      } catch (error) {
        console.error("AI请求失败:", error);
        addMessage("抱歉，我暂时无法处理您的请求，请稍后再试。", "ai");
      } finally {
        isTyping.value = false;
      }
    };

    // 添加消息
    const addMessage = (text, type) => {
      messages.value.push({
        text,
        type,
        time: new Date()
      });

      // 如果窗口未展开，增加未读计数
      if (!isExpanded.value && type === "ai") {
        unreadCount.value++;
      }
    };

    // 滚动到底部
    const scrollToBottom = () => {
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
      }
    };

    // 格式化消息中的链接
    const formatMessage = text => {
      // 简单处理URL为可点击链接
      return text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    };

    // 格式化时间
    const formatTime = date => {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    // 切换聊天窗口
    const toggleChat = () => {
      isExpanded.value = !isExpanded.value;
      if (isExpanded.value) {
        unreadCount.value = 0;
      }
    };

    // 关闭聊天窗口
    const closeChat = () => {
      isExpanded.value = false;
    };

    return {
      isExpanded,
      userInput,
      messages,
      unreadCount,
      isTyping,
      messagesContainer,
      sendMessage,
      toggleChat,
      closeChat,
      formatMessage,
      formatTime
    };
  }
};
</script>

<style scoped>
.ai-chat-widget {
  /* position: fixed;
  z-index: 9999;
  bottom: 20px;
  right: 20px;
  width: 350px; */
  /* max-height: 500px; */
  width: 100%;
  height: 100%;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  transition: all 0.3s ease;
  opacity: 0.9;
}

.ai-chat-widget.expanded {
  opacity: 1;
  transform: translateY(0);
  max-height: 70vh;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: #4a6bdf;
  color: white;
  cursor: pointer;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ai-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: white;
  color: #4a6bdf;
  font-weight: bold;
  font-size: 12px;
}

.chat-title {
  font-weight: 500;
}

.unread-count {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #ff4757;
  color: white;
  font-size: 12px;
  margin-left: 8px;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.close-btn:hover {
  opacity: 1;
}

.chat-body {
  display: flex;
  flex-direction: column;
  height: calc(100% - 48px);
}

.messages-container {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  max-height: 400px;
}

.message {
  margin-bottom: 16px;
}

.message-content {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.message.ai .message-content {
  flex-direction: row;
}

.message.user .message-content {
  flex-direction: row-reverse;
}

.sender-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #f0f2f5;
  color: #4a6bdf;
  font-weight: bold;
  font-size: 12px;
  flex-shrink: 0;
}

.message.user .sender-avatar {
  background-color: #4a6bdf;
  color: white;
}

.text {
  padding: 10px 14px;
  border-radius: 18px;
  max-width: 70%;
  word-wrap: break-word;
  line-height: 1.4;
}

.message.ai .text {
  background-color: #f0f2f5;
  border-bottom-left-radius: 4px;
}

.message.user .text {
  background-color: #4a6bdf;
  color: white;
  border-bottom-right-radius: 4px;
}

.message-time {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  text-align: right;
}

.message.ai .message-time {
  text-align: left;
  padding-left: 36px;
}

.input-area {
  display: flex;
  padding: 12px;
  border-top: 1px solid #eee;
  background-color: #f9f9f9;
}

textarea {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 10px 15px;
  resize: none;
  outline: none;
  font-family: inherit;
  height: 40px;
  max-height: 120px;
  transition: height 0.2s;
}

textarea:focus {
  border-color: #4a6bdf;
}

.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-left: 8px;
  border: none;
  border-radius: 50%;
  background-color: #4a6bdf;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s;
}

.send-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.send-btn:not(:disabled):hover {
  background-color: #3a5bcf;
}

.typing-indicator {
  display: inline-flex;
  align-items: center;
  height: 20px;
}

.typing-indicator span {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #666;
  margin: 0 2px;
  animation: typing 1s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: 0s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .ai-chat-widget {
    width: 100%;
    max-width: 100%;
    bottom: 0;
    right: 0;
    border-radius: 0;
  }

  .ai-chat-widget.expanded {
    height: 70vh;
  }
}
</style>
