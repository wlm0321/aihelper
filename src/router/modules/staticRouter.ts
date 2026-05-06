import { RouteRecordRaw } from "vue-router";
import { HOME_URL } from "@/config";
/**
 * staticRouter (静态路由)
 */
export const staticRouter: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: HOME_URL
  },
  {
    path: "/index",
    component: () => import("@/views/AI/index.vue"),
    meta: {
      title: "AI智能助手"
    }
  }
  // {
  //   path: LOGIN_URL,
  //   name: "login",
  //   component: () => import("@/views/login.vue"),
  //   meta: {
  //     title: "登录"
  //   }
  // },
  // {
  //   path: "/layout",
  //   name: "layout",
  //   // component: () => import("@/layout/index.vue"),
  //   component: () => import("@/layout/indexAsync.vue"),
  //   redirect: HOME_URL,
  //   children: []
  // }
];

/**
 * errorRouter (错误页面路由)
 */
export const errorRouter = [
  // Resolve refresh page, route warnings
  // {
  //   path: "/:pathMatch(.*)*",
  //   component: () => import("@/views/error/404.vue")
  // }
];
