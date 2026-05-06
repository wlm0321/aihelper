/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-09-04 16:16:37
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-10-31 10:11:21
 * @Description:
 * @FilePath: \ztportal-web\src\utils\sessionStorage.ts
 *
 */
class Keys {
  static globalKey = "ztPortal-global";
  static userKey = "ztPortal-user";
  static tabsKey = "ztPortal-tabs";
}
export const removeGlobalKey = () => sessionStorage.removeItem(Keys.globalKey);
export const removeUserKey = () => sessionStorage.removeItem(Keys.userKey);
export const removeTabsKey = () => sessionStorage.removeItem(Keys.tabsKey);
