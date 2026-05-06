/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wlm 962157073@qq.com
 * @LastEditTime: 2025-05-22 15:14:53
 * @Description:
 * @FilePath: \zhangshangxiao-platform\src\config\index.ts
 *
 */
// ? 全局默认配置项

// 首页地址（默认）
export const HOME_URL: string = "/index";

// 登录页地址（默认）
export const LOGIN_URL: string = "/login";

// 默认主题颜色 蓝色
export const DEFAULT_PRIMARY: string = "#409eff";

// 路由白名单地址（必须是本地存在的路由 staticRouter.ts 中）
export const ROUTER_WHITE_LIST: string[] = ["/index"];
