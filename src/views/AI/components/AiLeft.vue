<template>
  <div class="AiLeft flex-box" :class="{ expanded: isExpanded }">
    <!-- header -->
    <div class="flex-box header">
      <div class="header_logo flex-box" :class="{ 'hide-logo': isExpanded }">
        <img src="@/assets/logo/aiLogo.gif" alt="logo" class="logo" />
        <div class="logo_text">AI智能助手</div>
      </div>
      <div class="iconSvg flx-center" @click="toggleChat">
        <img src="@/assets/logo/close.svg" alt="close" class="close" v-if="!isExpanded" />
        <img src="@/assets/logo/aiLogo.gif" alt="close" class="logo" v-if="isExpanded" />
      </div>
    </div>
    <!-- main -->
    <div class="main" v-show="!isExpanded">
      <!-- 通用功能 -->
      <div class="general">
        <div class="text">通用功能</div>
        <div class="guidance_list">
          <div
            class="guidance"
            v-for="(item, index) in generalList"
            :key="index + 'generalList'"
            :class="guidanceIndex === index ? 'guidance_active' : ''"
            @click="guidanceClick(item, index)"
          >
            <div class="flex-box wid100Per">
              <svg-icon :icon-class="item.recommendIcon || ''" class="logo"></svg-icon>
              <div class="guidance_text sle">{{ item.title }}</div>
            </div>
          </div>
        </div>
      </div>
      <!-- 历史对话 -->
      <div class="history">
        <div class="text">历史对话</div>
        <div class="guidance_list" @scroll="handleScroll" ref="historyRef" v-if="historyList.length > 0">
          <div
            class="guidance history_box"
            v-for="(item, index) in historyList"
            :key="index + 'historyList'"
            @click="historyClick(item)"
          >
            <div class="history_display flex-box flex-ver-v" v-if="!item.type || item.type === 'text'">
              <img src="@/assets/logo/history.svg" alt="logo" class="logo" />
              <div class="guidance_text history_text">{{ item.sessionTitle }}</div>
            </div>

            <!-- 重命名 -->
            <div class="history_input" v-if="item.type === 'input'" @click.stop="">
              <!--  @focus="(e:any) => e.target.focus()"   @blur="(e:any)=>handleBlur(e)"-->
              <el-input
                ref="inputRef"
                v-model="item.sessionTitle"
                @keyup.enter="handleEnter(item)"
                @blur="handleBlur(item)"
              ></el-input>
            </div>
            <el-popconfirm
              class="box-item"
              placement="bottom-start"
              :hide-icon="true"
              :teleported="false"
              :width="110"
              :hide-after="0"
              style="min-width: 100px"
              @click.stop=""
              @confirm.stop="confirmDialog(item)"
              @cancel.stop="cancelDialog(item)"
            >
              <template #actions="{ confirm, cancel }">
                <div class="edit-btn" @click="cancel">
                  <img src="@/assets/logo/edit.svg" alt="" class="edit-img" />
                  <span class="text">重命名</span>
                </div>
                <div class="delete-btn" @click="confirm">
                  <el-icon :size="20" class="delete_icon"><Delete /></el-icon>
                  <span class="text">删除</span>
                </div>
              </template>
              <template #reference>
                <div class="more" @click.stop="">
                  <div class="moreIcon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        fill-rule="evenodd"
                        d="M3 12a2 2 0 1 1 4 0 2 2 0 0 1-4 0m7 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0m7 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </div>
                </div>
              </template>
            </el-popconfirm>
          </div>
        </div>
        <div v-else class="flx-center empty">
          <img src="@/assets/logo/occupyposition.svg" alt="" class="occupyposition" />
          <div class="occupyposition-text">暂无对话</div>
        </div>
        <!-- 加载图标 -->
        <div class="loading" v-show="isLoading && historyList.length > 0">
          <svg class="spinner" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="20" fill="none" stroke="#409eff" class="path"></circle>
          </svg>
          <span>加载中...</span>
        </div>
      </div>
      <!-- 服务平台 -->
      <div class="servicePlatform">
        <div class="yjylogo">
          <img :src="yjylogo" alt="" v-show="yjylogo" />
        </div>
        <div class="plateform">
          <div class="logo_name">{{ platformName }}</div>
          <div class="logo_text sle">为企业提供更好的服务</div>
        </div>
      </div>
    </div>
    <el-dialog v-model="dialogVisible" title="永久删除对话" width="420" :append-to-body="true" class="deleteDialog">
      <span class="dekete_text">删除后，该对话将不可恢复。确认删除吗？</span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="deleteSubmit"> 删除 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { getSessionInfoPage, getRecommendInfoPage, delSessionInfo, updateSession } from "@/api/ai/index";
import { useUserStore } from "@/store/modules/user";
import { debounce } from "@/utils/scale";
import { ElInput } from "element-plus";
const userStore = useUserStore();
const userCode = computed(() => userStore.userInfo.userCode);
const sourceSystem = computed(() => userStore.parentAIData.sourceSystem);
const yjylogo = computed(() => userStore.parentAIData.sourceChannelLogo);
const platformName = computed(() => userStore.parentAIData.platformName);
const isExpanded = computed(() => userStore.isExpanded);

const guidanceIndex = ref(0);
const pageNum = ref(1);
const pageSize = ref(10);
const generalList: any = ref([]);
// 历史对话列表
const historyList: any = ref([]);
// 历史对话容器 ref
const historyRef = ref<HTMLElement | null>(null);
// 加载状态
const isLoading = ref(false);
// 删除对话框
const dialogVisible = ref(false);
// 切换聊天窗口
const toggleChat = () => {
  userStore.setUserState("isExpanded", !isExpanded.value);
};
// 处理图标点击事件，禁止事件向上冒泡
// const handleIconClick = (event: MouseEvent) => {
//   event.stopPropagation();
// };
/**
 * 获取常用会话列表
 */
const getGeneralPage = async () => {
  let postData = {
    sourceSystem: sourceSystem.value
  };
  let res = await getRecommendInfoPage(postData);
  if (res.code === 0) {
    console.log(
      res.data.filter((item: any) => item.recommendType === 1),
      "getGeneralPage"
    );
    generalList.value = res.data.filter((item: any) => item.recommendType === 1);
  }
};
/**
 * 获取历史会话列表
 */
const historyInfoPage = async () => {
  if (isLoading.value) return;
  isLoading.value = true;
  try {
    let postData = {
      userCode: userCode.value,
      pageNum: pageNum.value,
      pageSize: pageSize.value
    };
    let res = await getSessionInfoPage(postData);
    if (res.code === 0) {
      //没有下一页 禁止请求
      if (pageNum.value * pageSize.value > res.total) {
        finished.value = true;
      }
      if (pageNum.value === 1) {
        historyList.value = res.data;
      } else {
        historyList.value = [...historyList.value, ...res.data];
      }
    }
  } catch (error) {
    console.error("获取历史会话列表失败:", error);
  } finally {
    isLoading.value = false;
  }
};
const finished = ref(false);
// 处理滚动事件
const handleScroll = debounce(() => {
  if (historyRef.value && !finished.value) {
    const { scrollTop, scrollHeight, clientHeight } = historyRef.value;
    // 检查是否滚动到底部距离 20 像素
    if (scrollHeight - scrollTop - clientHeight <= 5) {
      pageNum.value++;
      historyInfoPage();
    }
  }
}, 500);
const emits = defineEmits(["getHitory", "newReply", "newDialogue"]);
// 通用功能对话
const guidanceClick = (row: any, index: number) => {
  guidanceIndex.value = index;
  // 通用功能回复
  emits("newReply", { ...row });
};
// 获取历史会话
const historyClick = async (row: any) => {
  emits("getHitory", { id: row.id });
};
//删除历史对话newReply
const confirmDialog = (row: any) => {
  console.log(row, "confirmDialog");
  dialogVisible.value = true;
  deleteRow.value = row;
};
let deleteRow = ref();
// 删除对话
const deleteSubmit = async () => {
  let res = await delSessionInfo(deleteRow.value.id);
  if (res.code === 0) {
    dialogVisible.value = false;
    historyInfoPage();
    // 新对话
    emits("newDialogue");
  }
};
// 定义 ref
const inputRef = ref();
// };
const cancelDialog = async (row: any) => {
  // 先关闭弹窗
  const index = historyList.value.findIndex((item: any) => item === row);
  console.log(index, "index");
  if (index !== -1) {
    // 尝试获取 el-popconfirm 实例并关闭
    const popconfirm: any = document.querySelector(`.el-popconfirm[data-index="${index}"]`);
    if (popconfirm) {
      popconfirm.style.display = "none";
    }
  }
  console.log(row, "row");
  // 延迟设置 item.type
  setTimeout(async () => {
    row.type = "input";
    // 确保 inputRef 有值且找到对应的 input 元素
    await nextTick();
    console.log(inputRef.value, "inputRef.value");
    if (inputRef.value) {
      if (index !== -1 && inputRef.value[0]) {
        console.log(inputRef.value[0]);
        inputRef.value[0]?.focus();
      }
    }
  }, 400); // 延迟 100 毫秒
};
//失焦保存
const handleBlur = async (item: any) => {
  item.type = "text"; // 恢复为文本显示状态
  let postData = { id: item.id, sessionTitle: item.sessionTitle };
  if (item.sessionTitle && item.sessionTitle !== "") {
    let res = await updateSession(postData);
    if (res.code === 0) {
      historyInfoPage();
    }
  }
};
// 处理回车键按下事件
const handleEnter = async (item: any) => {
  console.log("按下回车键，当前输入内容：", item.sessionTitle);
  // 这里可以添加保存输入内容等其他逻辑
  item.type = "text"; // 恢复为文本显示状态
  let postData = { id: item.id, sessionTitle: item.sessionTitle };
  console.log(!item.sessionTitle, "!item.sessionTitle");
  if (item.sessionTitle && item.sessionTitle !== "") {
    let res = await updateSession(postData);
    if (res.code === 0) {
      historyInfoPage();
    }
  }
};
watch(
  () => userCode.value,
  newVal => {
    if (newVal) {
      historyInfoPage();
    }
  },
  { immediate: true } // 立即执行回调
);
watch(
  () => sourceSystem.value,
  newVal => {
    console.log(newVal, "sourceSystemleft");
    if (newVal) {
      getGeneralPage();
    }
  },
  { immediate: true } // 立即执行回调
);
onMounted(() => {
  // getGeneralPage();
});
defineExpose({ historyInfoPage });
</script>

<style scoped lang="scss">
.AiLeft {
  width: 30%;
  height: 100%;
  background: #fff;
  border-right: 1px solid rgba(224, 224, 224, 1);
  flex-direction: column;
  padding-bottom: 15px;
  transition: width 0.3s ease;
  overflow: hidden;
  &.expanded {
    width: 60px; /* 收起时只显示图标区域 */
    .header {
      padding: 0;
      justify-content: center;
    }
    .header_logo {
      display: none;
    }
    .iconSvg {
      padding: 0 !important;
      border: 0 !important;
      height: 40px !important;
      .logo {
        height: 40px !important;
      }
    }
  }
  .header_logo {
    display: flex;
    align-items: center;
    transition: opacity 0.3s ease;

    &.hide-logo {
      opacity: 0;
      pointer-events: none;
    }
  }
  .header {
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    height: 82px;
    box-sizing: border-box;
    .header_logo {
      align-items: center;
      overflow: hidden;
      .logo {
        height: 32px;
      }
      .logo_text {
        margin-left: 6px;
        font-family: PingFangSC-bold;
        font-size: 24px;
        height: 34px;
        font-weight: 700;
        color: rgba(16, 16, 16, 1);
        white-space: nowrap;
        width: 95%;
        overflow: hidden;
      }
    }
    .iconSvg {
      border: 1px solid rgba(203, 213, 225, 1);
      height: 28px;
      border-radius: 8px;
      padding: 6px;
      cursor: pointer;
      .close {
        width: 15.5px;
        height: 14.5px;
      }
      .logo {
        height: 20px;
      }
    }
  }

  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transition: all 0.3s ease;
    .general,
    .history {
      padding: 0 20px;
      .text {
        font-size: 12px;
        text-align: left;
        font-family: PingFangSC-regular;
        margin-bottom: 16px;
      }
      .guidance {
        width: 100%;
        height: 30px;
        margin-bottom: 4px;
        display: flex;
        align-items: center;
        box-sizing: border-box;
        overflow: hidden;
        border-radius: 12px;
        padding: 0 10px 0 24px;
        cursor: pointer;
        .history_input,
        .history_display {
          width: 88%;
          flex: 1;
        }
        .history_input {
          height: 30px;
          & :deep(.el-input__wrapper) {
            box-shadow: none;
          }
          & :deep(.el-input__wrapper.is-focus) {
            box-shadow: none;
          }
          :deep(.el-input) {
            height: 30px;
          }
        }
        .logo {
          width: 16px;
          height: 16px;
          margin-right: 15px;
          min-width: 16px;
          fill: rgb(68 149 231) !important;
        }
        .guidance_text {
          font-size: 12px;
          color: #000;
        }
        .history_text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          width: 95%;
        }
        .more {
          display: flex;
          padding: 4px;
          width: 24px;
          height: 24px;
          line-height: 16px;
          display: none; // 默认隐藏图标
          .moreIcon {
            width: 16px;
            height: 16px;
            font-size: 16px;
          }
        }
        // 鼠标悬停时显示图标并设置背景为白色
        &:hover .more {
          display: block;
          background-color: white;
          border-radius: 8px;
        }
        &:hover .history_input ~ .more {
          display: none;
        }
        &:hover .history_display ~ .more {
          display: block;
        }
        :deep(.delete-btn) {
          font-size: 12px;
          display: flex;
          align-items: center;
          color: #ef4444;
          padding: 8px;
          border-radius: 8px;
          &:hover {
            cursor: pointer;
          }
          .text {
            font-size: 12px;
            margin-bottom: 0;
            margin-left: 12px;
          }
          .delete_icon {
            color: #ef4444;
          }
        }
        :deep(.edit-btn) {
          display: flex;
          align-items: center;
          color: #7a7373;
          padding: 8px;
          border-radius: 8px;
          font-size: 12px;
          &:hover {
            cursor: pointer;
          }
          .text {
            font-size: 12px;
            margin-bottom: 0;
            margin-left: 12px;
          }
          .edit-img {
            width: 20px;
            height: 20px;
            color: #7a7373;
          }
        }
      }
      .guidance_active {
        background-color: rgba(249, 249, 251, 1);
        border: 1px solid rgba(236, 236, 236, 1);
        border-radius: 12px;
      }
      .history_box {
        // padding: 17px 10px 17px 24px;
        height: 30px;
        font-family: PingFangSC-regular;
        border: 1px solid rgba(236, 236, 236, 1);
        &:hover {
          background: rgb(249, 249, 251);
        }
        &:has(.history_input) {
          border: 2px solid #3498db; // 可根据需求修改颜色
          padding: 0;
        }
      }
    }
    .general {
      height: 28%;
      display: flex;
      flex-direction: column;
      padding-bottom: 10px;
    }
    .guidance_list {
      flex: 1;
      overflow-y: scroll;
    }
    .empty {
      flex-direction: column;
      flex: 1;
      .occupyposition {
        width: 50%;
      }
      .occupyposition-text {
        font-size: 12px;
        color: #5e5c5c;
      }
    }
    .history {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding-bottom: 20px;
      height: 100%;
    }
    .servicePlatform {
      height: 65px;
      margin: 0 24px;
      background: #f2f1ff;
      color: rgba(16, 16, 16, 1);
      font-size: 16px;
      font-family: PingFangSC-regular;
      border-radius: 16px;
      width: calc(100% - 48px);
      padding: 20px 20px 23px 16px;
      display: flex;
      align-items: center;
      overflow: hidden;
      box-sizing: border-box;
      .yjylogo {
        width: 35;
        height: 35px;
        min-width: 35px;
        min-height: 35px;
        background: #fff;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .plateform {
        margin-left: 12px;
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow: hidden;
        .logo_name {
          font-weight: 700;
          height: 24px;
          font-size: 15px;
          line-height: 24px;
        }
        .logo_text {
          width: 95%;
          font-size: 12px;
          line-height: 17px;
          height: 17px;
          color: rgba(108, 108, 108, 1);
        }
      }
    }
  }
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    .spinner {
      width: 24px;
      height: 24px;
      animation: spin 2s linear infinite;
      margin-right: 5px;

      circle {
        transform-origin: center;
        stroke-linecap: round;
      }
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  }
}
:deep(.el-popover.el-popper) {
  width: 100px;
  min-width: 100px;
  border-radius: 12px;
  padding: 4px;
  .el-popconfirm__action {
    margin-top: 0;
  }
  .el-popconfirm {
    border-radius: 8px;
  }
  .delete-btn:hover {
    background: #fef4f4;
    border-radius: 8px;
  }
  .edit-btn:hover {
    background: #f5f5f5;
  }
  .popper__arrow {
    display: none;
  }
}
:deep(.el-popconfirm) {
  &.el-popper {
    transition: none !important;
    animation: none !important;

    // 确保弹出层立即消失
    &.is-light {
      transition: none !important;
    }
  }

  // 禁用所有过渡效果
  * {
    transition: none !important;
  }
}
</style>
<style lang="scss">
:deep(.deleteDialog) {
  .el-dialog__body {
    background: transparent;
  }
  .el-dialog__header {
    border-bottom: 0 !important;
  }
}
</style>
