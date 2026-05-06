export const systemRouter: Menu.MenuOptions[] = [
  {
    path: "/merchant",
    name: "merchant",
    // code: "861668",
    router: "/merchant/management/index",
    component: () => import("@/views/merchant/management/index.vue"),
    meta: {
      icon: "",
      title: "商户管理",
      isLink: "",
      isHide: false,
      isFull: false,
      isAffix: false,
      isKeepAlive: true,
      isMenu: false,
      iconName: "icon-tongxunlu",
      currentRouteFile: "configurationSystem"
    }
  }
];
