<template>
  <div class="AiRight">
    <!-- 新建对话 -->
    <div class="new-dalogue">
      <div class="iconSvg flx-center" @click="toggleChat" v-if="isExpanded">
        <img src="@/assets/logo/icon_open.svg" alt="open" class="open" />
      </div>
      <div v-else></div>
      <div class="flx-center">
        <el-button type="primary" @click="newDialogue" class="btn"
          ><span
            ><el-icon class="addIcon"> <Plus /> </el-icon></span
          >新建对话</el-button
        >
        <el-icon class="close-icon" :size="24" @click="closeAiDialog">
          <Close />
        </el-icon>
      </div>
    </div>
    <!-- 对话列表 -->
    <div class="dialoguesList">
      <!-- <AIChatWidget /> -->
      <!-- 聊天组件 -->
      <div class="chat-body">
        <!-- 新对话 | 第一次聊天 -->
        <div class="new-dialogue-box" v-if="!messages.length">
          <div class="new-dialogue-icon">
            <img src="@/assets/logo/aiLogoDialog.gif" alt="" />
          </div>
          <div class="title">你好，亲爱的用户</div>
          <div class="weight-title">今天需要我帮你做点什么吗？</div>
          <div class="new-dialogue-content">
            <div
              v-for="(item, index) in newDialogueList"
              :key="index + 'newDialogueList'"
              class="newDialogueList"
              @click="reply(item)"
            >
              <svg-icon
                :icon-class="item.recommendIcon || ''"
                class="new-dialogue-img"
                fill="#fff"
                :style="{ background: item.bkColor }"
              ></svg-icon>
              <!-- <img :src="item.img" alt="" class="new-dialogue-img" :style="{ background: item.bkColor }" /> -->
              <div class="new-dialogue-text">{{ item.title }}</div>
            </div>
          </div>
        </div>
        <div v-else class="message-box">
          <div class="messages-container" ref="messagesContainer">
            <div v-for="(message, index) in messages" :key="index + 'messages'" :class="['message', message.role]">
              <div class="message-content">
                <span class="sender-avatar" v-if="message.role === 'ai'"
                  ><img src="@/assets/logo/aiLogo.png" alt="" class="logo"
                /></span>
                <!-- v-html="formatMessage(message.title)" -->
                <!-- 使用 v-html 显示消息内容，并添加动画类 -->

                <div v-if="message.role === 'user'" class="text">{{ message.message }}</div>
                <div
                  v-if="message.role === 'ai'"
                  class="text"
                  v-html="renderMarkdown(message.message)"
                  :class="{ 'typing-animation': !isTyping && message.role === 'ai' }"
                ></div>

                <span class="sender-avatar" v-if="message.role === 'user'">
                  <img src="@/assets/logo/user.svg" alt="" class="userLogo" />
                </span>
              </div>
              <div class="message-time">{{ formatTime(message.sessionTime) }}</div>
            </div>
            <div v-if="isTyping" class="message ai">
              <div class="message-content">
                <span class="sender-avatar"><img src="@/assets/logo/aiLogo.png" alt="" class="logo" /></span>
                <div class="text typing-indicator"><span></span><span></span><span></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 输入框 -->
      <div class="input-area">
        <div class="input-box">
          <el-input
            class="input-textarea"
            type="textarea"
            resize="none"
            v-model="userInput"
            @keydown.enter.exact.prevent="sendMessage"
            placeholder="请输入您的问题..."
          >
          </el-input>
          <el-button
            class="send-btn"
            @click="sendMessage"
            :disabled="!userInput.trim()"
            :class="{ 'empty-btn': !userInput.trim() }"
          >
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="#fff"></path>
            </svg>
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import AIChatWidget from "./AIChatWidget.vue";
import { submitSession, getSessionDetailPage, getRecommendInfoPage } from "@/api/ai/index";

import { AiType } from "../type";
import { useUserStore } from "@/store/modules/user";
import { parseTime } from "@/utils";
import markdownit from "markdown-it";
const md = markdownit();
// 获取当前环境
const currentEnv = import.meta.env.MODE as string;
console.log(currentEnv, currentEnv === "prod", "当前环境");
const aiSrc = computed(() => (currentEnv === "prod" ? "https://aihelp.youjiayun.com" : "https://aihelp-test.youjiayun.com"));
const userStore = useUserStore();
const userCode = computed(() => userStore.userInfo.userCode);
const isExpanded = computed(() => userStore.isExpanded);
const sourceSystem = computed(() => userStore.parentAIData.sourceSystem);
const props = withDefaults(
  defineProps<{
    apiUrl?: string;
    initialGreeting: string;
    // position: string;
  }>(),
  {
    apiUrl: "", // 后期防止api传入
    initialGreeting: "您好！我是智能客服助手，请问有什么可以帮您？"
  }
);
// 存储当前要渲染的消息
const currentMessage = ref("");
// 存储渲染后的 Markdown 内容
const currentRenderedMarkdown = ref("");

const clientId = ref();
const userInput = ref("");
const isTyping = ref(false); //loading 加载
const messagesContainer = ref<HTMLDivElement | null>(null);
let eventSource: any = null;
const isConnected = ref(false);
// 查询的问题
const messages = ref<AiType.messageProps[]>([]);
// 生成随机用户ID
const generateUserId = () => {
  clientId.value = new Date().getTime();
};
// 切换聊天窗口
const toggleChat = () => {
  userStore.setUserState("isExpanded", !isExpanded.value);
};
onUnmounted(() => {
  closeSSEConnection();
  window.removeEventListener("beforeunload", closeSSEConnection);
  // console.log("onUnmounted", eventSource);
  if (eventSource) {
    eventSource.close();
  }
});
// 初始化问候语
onMounted(() => {
  // generateUserId();
  // initSSEConnection();
  console.log(props);
});
const emits = defineEmits(["updatehistory"]);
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

// 关闭 SSE 连接的函数
const closeSSEConnection = () => {
  console.log("Closing SSE connection", eventSource);
  if (eventSource) {
    eventSource.close();
  }
};
//  连接确认 发送消息
const finshSendMessage = async () => {
  currentMessage.value = "";
  const text = userInput.value.trim();
  if (!text) return;
  // 添加用户消息
  addMessage(text, "user");
  userInput.value = "";
  // AI回复
  isTyping.value = true;
  // 用于存储 AI 回复的消息对象
  let sessionIdList = messages.value.filter(item => item.sessionId);
  try {
    let postData = {
      userCode: userCode.value,
      message: text,
      clientId: clientId.value,
      sessionId: sessionIdList[0]?.sessionId || null
    };
    await submitSession(postData);
    // addMessage("", "ai");
    // isTyping.value = false;
  } catch (error) {
    console.error("AI请求失败:", error);
    addMessage("抱歉，我暂时无法处理您的请求，请稍后再试。", "ai");
  } finally {
    console.log("finally");
  }
};
const initSSEConnection = () => {
  // 关闭现有连接（如果存在）
  if (eventSource) {
    eventSource.close();
  }
  // 创建新的SSE连接
  // 注意：这里使用相对路径，实际端口由前端页面决定
  eventSource = new EventSource(`${aiSrc.value}/customer/sessionDetail/stream-data?clientId=${clientId.value}`);
  console.log(eventSource, "创建");
  // 监听连接打开事件
  eventSource.addEventListener("open", () => {
    isConnected.value = true;
    console.log("SSE连接已建立");
    // addMessage("SSE连接已建立", "system");
  });
  // 监听自定义消息事件
  eventSource.addEventListener("message", async (event: any) => {
    try {
      const data = JSON.parse(event.data);
      isTyping.value = false;
      console.log("收到消息: message", data);
      handleSSEData(data);
    } catch (error) {
      isTyping.value = false;
      console.error("解析消息错误:", error);
    }
  });
  // 监听自定义消息事件
  eventSource.addEventListener("connected", (event: any) => {
    try {
      console.log("SSE连接已建立", event);
      finshSendMessage();
    } catch (error) {
      console.error("解析消息错误:", error);
    }
  });
  // 监听自定义消息事件
  eventSource.addEventListener("timeout", () => {
    try {
    } catch (error) {
      console.error("解析消息错误:", error);
    }
  });
  // 监听错误事件
  eventSource.addEventListener("error", (error: any) => {
    console.error("SSE连接错误:", error);
    closeSSEConnection();
    isConnected.value = false;

    // 尝试重新连接
    // setTimeout(initSSEConnection, 3000);
  });
  // eventSource.addEventListener("message", (event: any) => {
  //   const data = JSON.parse(event.data);
  //   console.log(data);
  //   // handleSSEData(data);
  // });

  // eventSource.addEventListener("error", (error: any) => {
  //   console.error("SSE连接错误:", error);
  //   isConnected.value = false;

  //   // 尝试重新连接
  //   // setTimeout(initSSEConnection, 3000);
  // });
};
// 处理SSE数据
const handleSSEData = async (data: any) => {
  let aiMessageIndex = -1;
  if (data.type === "chunk") {
    aiMessageIndex = messages.value.length - 1;
    console.log(aiMessageIndex, "aiMessageIndex");
    if (messages.value[aiMessageIndex]?.role !== "ai") {
      await addMessage("", "ai");
      messages.value[aiMessageIndex + 1].message += data.content.message;
    } else {
      messages.value[aiMessageIndex].sessionId = data.content.sessionId;
      // messages.value[aiMessageIndex].message += data.content.message;
      // 重新渲染 Markdown
      messages.value[aiMessageIndex].message += data.content.message;
    }

    // 滑动到底部
    nextTick(() => {
      scrollToBottom();
    });
    // 控制逐字输出的速度，单位为毫秒
    await new Promise(resolve => setTimeout(resolve, 150));
  } else if (data.type === "message") {
    addMessage(data.content.message, "ai");
  }
};
const newDialogue = async () => {
  // 关闭 SSE 连接
  closeSSEConnection();
  messages.value = [];
  //更新历史对话
  emits("updatehistory");
  // 生成新的 clientId
  generateUserId();
  // 重新初始化 SSE 连接
  // await initSSEConnection();
};
// 新对话框 问答
const newDialogueList: any = ref([]);
// 回复数据
const reply = (row: any): void => {
  messages.value = [];
  addMessage(row.title, "user");
  addMessage(row.titleAnswer, "ai");
};
/**
 * 获取常用会话列表
 */
const getGeneralPage = async () => {
  let postData = {
    sourceSystem: sourceSystem.value
  };
  let res = await getRecommendInfoPage(postData);
  if (res.code === 0) {
    newDialogueList.value = res.data.filter((item: any) => item.recommendType === 2);
  }
};
watch(
  () => sourceSystem.value,
  newVal => {
    console.log(newVal, "sourceSystemRight");
    if (newVal) {
      getGeneralPage();
    }
  },
  { immediate: true } // 立即执行回调
);
// 添加消息
const addMessage = (message: string, role: string) => {
  let time = new Date();
  messages.value.push({
    message,
    role,
    sessionTime: parseTime(time.getTime())
    // renderedMessage
  });
  // 如果窗口未展开，增加未读计数
  //   if (!isExpanded.value && type === "ai") {
  //     unreadCount.value++;
  //   }
};
// 格式化时间
const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
/**
 * 发送用户消息并获取AI回复的异步函数
 */
const sendMessage = async () => {
  generateUserId();
  initSSEConnection();
};

/**
 *历史对话记录
 */
const getHistoryList = async (id: number) => {
  let postData = {
    sessionInfoId: id,
    userCode: userCode.value
  };
  let res = await getSessionDetailPage(postData);
  if (res.code === 0) {
    messages.value = res.data;
    nextTick(() => {
      scrollToBottom();
    });
  }
};
// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};
// 添加新对话
const addSendMessage = async (row: any) => {
  // console.log(row);
  // 关闭 SSE 连接
  closeSSEConnection();
  messages.value = [];
  // 更新历史对话
  emits("updatehistory");
  // 生成新的 clientId
  generateUserId();
  // 重新初始化 SSE 连接
  await initSSEConnection();
  userInput.value = row.message;
  sendMessage();
};
// 转marked 格式
const renderMarkdown = (message: string) => {
  //console.log(message, "renderedMarkdown");
  return md.render(message);
};
// 监听 currentMessage 变化，触发 Markdown 渲染
watch(currentMessage, async newMessage => {
  if (newMessage) {
    currentRenderedMarkdown.value = await renderMarkdown(newMessage);
  }
});
//关闭iframe弹框
const closeAiDialog = () => {
  // 向父页面发送关闭弹框的消息
  window.parent.postMessage({ type: "closeIframeDialog", message: "关闭弹框" }, "*");
};
defineExpose({ getHistoryList, addSendMessage, newDialogue, reply });
</script>

<style scoped lang="scss">
.AiRight {
  display: flex;
  flex-direction: column;
  // padding-bottom: 24px;
  width: 100%;
  .new-dalogue {
    background: #fff;
    height: 68px;
    display: flex;
    justify-content: space-between;
    padding: 16px 24px;
    align-items: center;
    .iconSvg {
      border: 1px solid rgba(203, 213, 225, 1);
      height: 28px;
      border-radius: 8px;
      padding: 3px;
      cursor: pointer;
      .open {
        width: 21.5px;
        height: 100%;
      }
    }

    .btn {
      width: 110px;
      height: 36px;
      border-radius: 8px;
      background-color: rgba(55, 97, 255, 1);
      margin-right: 30px;
      .addIcon {
        margin-right: 5px;
      }
    }
    .close-icon {
      width: 24px;
      height: 24px;
      cursor: pointer;
    }
  }
  .dialoguesList {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .chat-body {
      flex: 1;
      display: flex;
      justify-content: center;
      height: 100%;
      overflow-y: scroll;
      @media (max-width: 1000px) {
        .new-dialogue-content {
          justify-content: space-between;
          .newDialogueList:nth-child(n + 2) {
            margin-right: 0;
          }
          .newDialogueList:nth-child(n + 3) {
            display: none;
          }
          .newDialogueList {
            width: 50% !important;
          }
        }
      }
      .new-dialogue-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      .message-box {
        display: flex;
        overflow: hidden;
        width: 100%;
        padding: 0px 24px 10px;
        .messages-container {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          .message {
            margin-bottom: 16px;
          }
          .message-content {
            display: flex;
            gap: 8px;
          }
          .ai {
            :deep(.message-content) {
              flex-direction: row;
              span,
              p,
              h3,
              h2,
              h1,
              h4,
              h5,
              h6,
              blockquote,
              pre,
              code,
              figure,
              table,
              dl,
              dd,
              dt,
              hr,
              img,
              video,
              iframe,
              a,
              button,
              input,
              textarea,
              select,
              canvas,
              ol,
              li,
              ul {
                margin: 0 !important;
                line-height: 21px;
                white-space: normal;
              }
              /* 保持列表项内容与标记在同一行 */
              li,
              li::marker {
                white-space: normal;
              }
            }
            .text {
              background-color: #dee5ef;
              border-bottom-left-radius: 4px;
              margin-left: 8px;
              font-size: 14px;
            }
            .message-time {
              text-align: left;
              padding-left: 36px;
            }
            .logo {
              height: 40px;
              border-radius: 50%;
            }
          }
          .user {
            .message-time {
              text-align: right;
            }
            .message-content {
              align-items: flex-end;
              justify-content: flex-end;
            }
            .sender-avatar {
              background-color: #4a6bdf;
              color: white;
            }
            .message-content {
              flex-direction: row;
            }
            .text {
              background-color: #4a6bdf;
              color: white;
              border-bottom-right-radius: 4px;
            }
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
            padding: 4px;
            .userLogo {
              width: 100%;
              color: #fff;
              height: 100%;
            }
          }
          .text {
            padding: 8px 12px;
            border-radius: 18px;
            max-width: 70%;
            word-wrap: break-word;
            line-height: 1.4;
            font-size: 14px;
            white-space: pre-wrap; // 保留换行和空格
          }
          .message-time {
            font-size: 11px;
            color: #999;
            margin-top: 4px;
          }
          :deep(.typing-animation) {
            display: inline-block;
            overflow: hidden;
            white-space: pre-wrap; // 保留换行和空格
            animation: typing 0.3s steps(40, end) both; // 调整动画时长和步长
            & p {
              margin: 0;
            }

            @keyframes typing {
              from {
                width: 0;
              }
              to {
                width: 100%;
              }
            }
          }
        }
      }
      .new-dialogue-icon {
        height: 120px;
        margin-bottom: 6px;
        img {
          height: 100%;
        }
      }
      .title {
        font-size: 16px;
        height: 28px;
        line-height: 28px;
        margin-bottom: 7px;
      }
      .weight-title {
        height: 34px;
        line-height: 34px;
        color: rgba(16, 16, 16, 1);
        font-size: 20px;
        margin-bottom: 24px;
      }
      .new-dialogue-content {
        display: flex;
        margin: 0 auto;
        .newDialogueList {
          max-width: 220px;
          width: 33%;
          height: 120px;
          display: flex;
          flex-direction: column;
          padding: 18px 16px;
          background: #fff;
          margin-right: 16px;
          border-radius: 16px;
          cursor: pointer;
          .new-dialogue-img {
            width: 32px;
            height: 32px;
            margin-bottom: 12px;
            padding: 6px;
            border-radius: 8px;
            color: white;
          }
          .new-dialogue-text {
            color: rgba(154, 154, 154, 1);
            font-size: 14px;
            font-family: PingFangSC-regular;
          }
        }
        .newDialogueList:last-child {
          margin-right: 0;
        }
      }
      .typing-indicator {
        display: inline-flex;
        align-items: center;
        height: 20px;
        span {
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #666;
          margin: 0 2px;
          animation: typing 1s infinite ease-in-out;
        }
        span:nth-child(1) {
          animation-delay: 0s;
        }
        span:nth-child(2) {
          animation-delay: 0.2s;
        }
        span:nth-child(3) {
          animation-delay: 0.4s;
        }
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
    }
    .input-area {
      padding: 0 24px;
      height: 140px;
      width: 100%;
      box-sizing: border-box;
      overflow: hidden;
      .input-box {
        font-size: 14px;
        font-family: PingFangSC-regular;
        border: 1px solid rgba(236, 236, 236, 1);
        width: 100%;
        display: flex;
        padding: 20px;
        box-shadow: 0px 1px 10px 0px rgba(0, 0, 0, 0.03);
        border-radius: 16px;
        flex-direction: column;
        background: #fff;
        align-items: flex-end;
        :deep(.el-textarea) {
          border: 0;
          --el-input-hover-border: transparent;
          --el-input-focus-border: transparent;
          --el-input-border-color: transparent;
          --el-input-focus-border-color: transparent;
          --el-input-hover-border-color: transparent;
        }
        .send-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background-color: rgba(55, 97, 255, 1);
        }
        .empty-btn {
          background-color: rgba(55, 97, 255, 0.3);
        }
      }
    }
  }
}
</style>
