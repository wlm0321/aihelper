<template>
  <div class="scale-wrapper" :style="wrapperStyle">
    <div class="scale-container" :style="containerStyle" ref="containerRef">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  // 设计稿基准宽度（默认1920）
  baseWidth: {
    type: Number,
    default: 1920
  },
  // 基准高度（默认1080）
  baseHeight: {
    type: Number,
    default: 1080
  }
});

const scale = ref(1);
const wrapperStyle = ref({});
const containerStyle = ref({});
const defaultHeight = window.innerHeight;
// 动态计算缩放比例
const calculateScale = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let practicalWidth;
  // 同时考虑宽高比例
  console.log(vw, window.innerWidth, props.baseWidth);
  const widthRatio = props.baseWidth / vw;
  const heightRatio = defaultHeight / vh;
  if (widthRatio < 1) {
    practicalWidth = vw / widthRatio;
  } else if (practicalWidth > 1) {
    practicalWidth = vw * widthRatio;
  }
  // 取最小比例保证内容完全可见
  scale.value = widthRatio;
  console.log(heightRatio, vh);
  // 容器样式计算
  containerStyle.value = {
    transform: `scale(${scale.value})`,
    width: `${practicalWidth || props.baseWidth}px`,
    transformOrigin: "top left",
    position: "relative"
  };

  // 包裹层样式
  wrapperStyle.value = {
    width: `${vw}px`,
    overflow: "hidden",
    position: "relative"
  };
};

// 智能resize处理
let resizeTimer = null;
const handleResize = () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    calculateScale();
    // 处理移动端横竖屏切换
    if (window.orientation !== undefined) {
      window.dispatchEvent(new Event("orientationchange"));
    }
  }, 150);
};

// 初始化
onMounted(() => {
  calculateScale();
  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", calculateScale);
});

// 清理
onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
  window.removeEventListener("orientationchange", calculateScale);
  clearTimeout(resizeTimer);
});
</script>

<style scoped>
.scale-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 0;
}

.scale-container {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #ffffff; /* 根据实际背景色修改 */
  will-change: transform;
}

/* 全局样式重置 */
body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  width: 100vw;
  height: 100vh;
}
</style>
