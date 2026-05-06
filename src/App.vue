<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-14 17:36:31
 * @LastEditors: wlm 962157073@qq.com
 * @LastEditTime: 2025-06-25 19:24:07
 * @Description: 
 * @FilePath: \aihelper\src\App.vue
 * 
-->
<template>
  <div id="app">
    <router-view />
  </div>
</template>
<script setup lang="ts">
import { useUserStore } from "@/store/modules/user";
import { myPortalInfo } from "@/api/ai/index";

const userStore = useUserStore();
const iframeData = ref();
// 监听 Vue2 消息
const handleVue2Message = (event: any) => {
  try {
    userStore.setUserState("parentAIData", JSON.parse(event.data));
    iframeData.value = JSON.parse(event.data);
    if (iframeData.value.sourceChannel) {
      init(iframeData.value);
    }

    // 验证来源
  } catch (e) {
    console.error("消息解析失败", e);
  }
};
// 初始化 查询用户
const init = async (data: any) => {
  // iframe 传值
  // let postData = { ...iframeData };
  let postData = {
    sourceChannel: data.sourceChannel,
    sourceChannelLogo: data.sourceChannelLogo,
    sourceSystem: data.sourceSystem,
    sourceSystemId: data.sourceSystemId,
    sourceSystemName: data.sourceSystemName,
    sourceUserId: data.sourceUserId,
    sourceUserName: data.sourceSystem
  };
  console.log(postData, "postData");
  let res = await myPortalInfo(postData);
  if (res.code === 0) {
    console.log(res.results, "res.results");
    userStore.setUserState("userInfo", res.results);
  }
};
// 安全监听
onMounted(() => {
  // 确保在页面加载完成后添加监听器
  if (document.readyState === "complete") {
    window.addEventListener("message", handleVue2Message);
  } else {
    window.addEventListener(
      "load",
      () => {
        window.addEventListener("message", handleVue2Message);
      },
      { once: true }
    );
  }
});

onUnmounted(() => window.removeEventListener("message", handleVue2Message));
</script>
<style lang="scss">
body {
  overflow-x: hidden;
  margin: 0px;
  background-color: #f6f6f6 !important;
}

#app {
  display: flex;
  width: 100%;
  height: 100%;
  font-variant: tabular-nums;
  color: #2c3e50;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  align-items: center;
  justify-content: center;
}
</style>
