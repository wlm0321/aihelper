<template>
  <div v-html="renderedMarkdown" v-if="renderedMarkdown"></div>
</template>

<script setup>
//import { computed } from "vue";
//import { marked } from "marked";
//import DOMPurify from "dompurify";
import markdownit from "markdown-it";
const md = markdownit();
// const props = defineProps({
//   markdown: {
//     type: String,
//     required: true
//   }
// });

const renderedMarkdown = computed(() => {
  console.log(md);
  return md.render("# markdown-it rulezz!");
  // return DOMPurify.sanitize(marked(props.markdown));
});
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
