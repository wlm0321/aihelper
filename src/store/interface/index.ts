/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-07 14:19:42
 * @LastEditors: wlm 962157073@qq.com
 * @LastEditTime: 2025-06-20 09:29:31
 * @Description:
 * @FilePath: \aihelper\src\store\interface\index.ts
 *
 */
export type LayoutType = "vertical" | "classic" | "transverse" | "columns";

export type AssemblySizeType = "large" | "default" | "small";
export type LoginOption = "account" | "forgetPassword";
export type LanguageType = "zh" | "en" | null;

/* GlobalState */
export interface GlobalState {
  layout: LayoutType;
  assemblySize: AssemblySizeType;
  language: LanguageType;
  maximize: boolean;
  primary: string;
  isDark: boolean;
  isGrey: boolean;
  isWeak: boolean;
  asideInverted: boolean;
  isCollapse: boolean;
  breadcrumb: boolean;
  breadcrumbIcon: boolean;
  tabs: boolean;
  tabsIcon: boolean;
  footer: boolean;
  loginOption: LoginOption;
}

/* UserState */
export interface UserState {
  token: string;
  name: string;
  userPhone: string;
  nickName: string;
  userId: null;
  roles: string[];
  userInfo: Partial<UserInfoProps>;
  permissions: string[];
  parentAIData: any;
  isExpanded: boolean;
}
export interface UserInfoProps {
  name?: string;
  avatar: string | null;
  accessCodes: Array<string>;
  id: number;
  phone: string;
  staffId?: string;
  token: string;
  userId: number;
  companyId: number;
  userCode: string;
  sourceSystem: string;
}

/* tabsMenuProps */
export interface TabsMenuProps {
  icon: string;
  title: string;
  path: string;
  name: string;
  close: boolean;
}

/* TabsState */
export interface TabsState {
  tabsMenuList: TabsMenuProps[];
}

/* AuthState */
export interface AuthState {
  routeName: string;
  flag: boolean;
  authButtonList: {
    [key: string]: string[];
  };
  authMenuList: Menu.MenuOptions[];
}

/* KeepAliveState */
export interface KeepAliveState {
  keepAliveName: string[];
}
