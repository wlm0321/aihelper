/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wlm 962157073@qq.com
 * @LastEditTime: 2025-06-23 14:24:56
 * @Description:
 * @FilePath: \aihelper\src\store\modules\user.ts
 *
 */
import { UserState } from "@/store/interface";
import piniaPersistConfig from "@/config/piniaPersist";
import { removeToken, setToken, getToken } from "@/utils/cookies";
// import md5 from "js-md5";
import { useTheme } from "@/hooks/useTheme";
import { getInfo, login } from "@/api/login";

export const useUserStore = defineStore({
  id: "user",
  state: (): UserState => ({
    token: getToken() || "",
    name: "",
    userPhone: "",
    nickName: "",
    userId: null,
    roles: [],
    userInfo: {},
    parentAIData: {},
    permissions: [],
    isExpanded: false
  }),
  actions: {
    // 登录
    Login(userInfo: any) {
      return new Promise(async (resolve: any, reject) => {
        // password: md5(userInfo.password).toUpperCase()
        login({ ...userInfo })
          .then(async (res: any) => {
            if (res.token) {
              setToken(res.token);
              this.token = res.token;
              let { configurationSystem } = useTheme();
              configurationSystem("merchant");
            }
            resolve(res.data);
          })
          .catch((error: any) => {
            reject(error);
          });
      });
    },
    // 获取用户信息
    async GetInfo() {
      const res: any = await getInfo();
      console.log(res, "res");
      const user = res.user;
      this.userInfo = user;
      // const avatar = user.avatar == "" || user.avatar == null ? "" : user.avatar;
      if (res.roles && res.roles.length > 0) {
        // 验证返回的roles是否是一个非空数组
        this.roles = res.roles;
        this.permissions = res.permissions;
      } else {
        this.roles = [];
      }
      this.name = user.userName;
      this.userPhone = user.phonenumber;
      this.userId = user.userId;
      this.permissions = res.permissions;
    },
    // 前端退出
    FedLogOut() {
      removeToken();
      this.token = "";
    },
    // Set Token
    setToken(token: string) {
      this.token = token;
    },
    setUserState(key: keyof UserState, val: any) {
      this.$patch({ [key]: val });
    },
    // Set setUserInfo
    setUserInfo(userInfo: UserState["userInfo"]) {
      this.userInfo = userInfo;
    }
  },
  persist: piniaPersistConfig("zhangshangxiao-user")
});
