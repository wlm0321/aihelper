<template>
  <div class="AI flex-box">
    <!-- left -->
    <ai-left @get-hitory="getHitory" ref="aiLeftRef" @new-reply="newReply" @new-dialogue="newDialogue"></ai-left>
    <!-- right -->
    <ai-right :initialGreeting="initialGreeting" ref="aiRightRef" @updatehistory="updatehistory"></ai-right>
  </div>
</template>

<script setup lang="ts">
// import { useUserStore } from "@/store/modules/user";
import AiLeft from "./components/AiLeft.vue";
import AiRight from "./components/AiRight.vue";
const initialGreeting = "您好！我是智能客服助手，请问有什么可以帮您？";
// const parentAIData = computed(() => {
//   return useUserStore().parentAIData;
// });

const aiLeftRef = ref();
const aiRightRef = ref();
/**
 *
 * @param row 历史对话 id
 */
const getHitory = (row: any) => {
  aiRightRef.value?.getHistoryList(row.id);
};

const updatehistory = () => {
  aiLeftRef.value?.historyInfoPage();
};

//通用功能 新建
const newReply = (row: any) => {
  aiRightRef.value?.reply(row);
};
// 删除对话 新建对话
const newDialogue = () => {
  aiRightRef.value?.newDialogue();
};
</script>

<style scoped lang="scss">
.AI {
  width: 100%;
  height: 100%;
  background-color: rgba(239, 239, 239, 1);
  border: 1px solid rgba(187, 187, 187, 1);
}
</style>
