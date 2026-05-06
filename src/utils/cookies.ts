/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wlm 962157073@qq.com
 * @LastEditTime: 2025-05-21 11:18:41
 * @Description:
 * @FilePath: \zhangshangxiao-platform\src\utils\cookies.ts
 *
 */
import Cookies from "js-cookie";
class Keys {
  static sidebarStatusKey = "sidebarStatusKey";
  static sizeKey = "sizeKey";
  static tokenKey = "zhangsxiao-token";
}
export const getSidebarStatus = () => Cookies.get(Keys.sidebarStatusKey);
export const setSidebarStatus = (sidebarStatus: string) => Cookies.set(Keys.sidebarStatusKey, sidebarStatus);

export const getSize = () => Cookies.get(Keys.sizeKey);
export const setSize = (size: string) => Cookies.set(Keys.sizeKey, size);

export const getToken = () => Cookies.get(Keys.tokenKey);
export const setToken = (token: string) => Cookies.set(Keys.tokenKey, token);
export const removeToken = () => Cookies.remove(Keys.tokenKey);
