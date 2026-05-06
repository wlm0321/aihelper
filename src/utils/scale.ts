/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-19 12:01:23
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-19 23:01:11
 * @Description:
 * @FilePath: \ztportal-web\src\utils\scale.ts
 *
 */
// 防抖
// 不管怎么点击，只在500毫秒后触发事件，500毫秒内点击也要等到500毫秒后再触发事件
export const debounce = (fn: Function, delay = 500) => {
  let timer: string | number | NodeJS.Timeout | null | undefined = null;
  return (...args: any[]) => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};
export const throttle = (fn: Function, delay = 500) => {
  let canRun = true;
  if (!canRun) return;
  canRun = false;
  return (...args: any[]) => {
    setTimeout(() => {
      fn(...args);
      canRun = true;
    }, delay);
  };
};
