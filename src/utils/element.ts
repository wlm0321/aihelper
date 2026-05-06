/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-18 14:32:23
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-11-23 17:12:04
 * @Description:
 * @FilePath: \ztportal-web\src\utils\element.ts
 *
 */
import { MessageOptions, type MessageHandler } from "element-plus";
// import type { MessageParams } from "element-plus";
//解决Message弹出多个提示框
let showElMessage: MessageHandler;
export type messageTypes = "success" | "warning" | "info" | "error";

export const showMessage = (options: MessageOptions) => {
  const { proxy } = getCurrentInstance() as any;
  const $ElMessage = proxy.$ElMessage;
  let defaultOptions = {
    showClose: true,
    duration: 3000
  };
  if (showElMessage) {
    $ElMessage.closeAll();
  }
  showElMessage = $ElMessage({
    ...defaultOptions,
    ...options
  });
  return showElMessage;
};
