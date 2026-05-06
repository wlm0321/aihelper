import request from "@/utils/request";

// 查询用户
export function myPortalInfo(data: any) {
  return request({
    url: "/customer/userInfo/getUserInfo",
    method: "POST",
    data
  });
}
// 历史会话记录
export function getSessionInfoPage(data: any) {
  return request({
    url: "/customer/sessionDetail/getSessionInfoPage",
    method: "POST",
    data
  });
}
// 通用功能
export function getRecommendInfoPage(data: any) {
  return request({
    url: "/customer/recommendInfo/getRecommendInfoPage",
    method: "POST",
    data
  });
}
// 发起会话
export function submitSession(data: any) {
  return request({
    url: "/customer/sessionDetail/submitSession",
    method: "POST",
    data
  });
}
// 会话记录
export function getSessionDetailPage(data: any) {
  return request({
    url: "/customer/sessionDetail/getSessionDetailPage",
    method: "POST",
    data
  });
}
// 删除历史会话记录
export function delSessionInfo(id: any) {
  return request({
    url: "/customer/sessionDetail/delSessionInfo?id=" + id,
    method: "GET"
  });
}
// 修改会话标题
export function updateSession(data: any) {
  return request({
    url: "/customer/sessionDetail/updateSession",
    method: "POST",
    data
  });
}
