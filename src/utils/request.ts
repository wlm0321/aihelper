import axios from "axios";
import { ElMessage } from "element-plus";
// import { showFullScreenLoading, tryHideFullScreenLoading } from "@/config/serviceLoading";
import { getToken } from "@/utils/cookies";
export default (config: any) => {
  // 创建axios实例
  const service: any = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_API as string,
    // 超时
    timeout: 50000
    // transformRequest: [
    //   function (data) {
    //     let ret = "";
    //     let params = data;
    //     for (const key in params) {
    //       const newKey = encodeURIComponent(key);
    //       // 检查value值 如果值为数组或对象 先转成Json字符串 再传值
    //       let newValue = "";
    //       if (typeof data[key] === "object" && data[key] !== null && data[key] !== undefined) {
    //         // console.log('监测到对象元素' + key)
    //         newValue = encodeURIComponent(JSON.stringify(data[key]));
    //       } else {
    //         newValue = encodeURIComponent(data[key]);
    //       }
    //       ret += newKey + "=" + newValue + "&";
    //     }

    //     ret = ret.substring(0, ret.length - 1);
    //     return ret;
    //   }
    // ]
  });
  // 用于存储节流定时器
  const throttleMap = new Map();
  // 请求拦截器
  service.interceptors.request.use(
    (config: any) => {
      // 当前请求不需要显示 loading，在 api 服务中通过指定的第三个参数: { noLoading: true } 来控制
      config.noLoading;
      // 是否需要防止数据重复提交
      const isRepeatSubmit = (config.headers || {}).repeatSubmit === false;
      config.headers["Authorization"] = "Bearer " + getToken() || "";
      config.headers["Content-Type"] = "application/json;charset=utf-8";

      if (config.method && config.method.toLowerCase() === "get") {
        config.data = true;
      }
      if (!isRepeatSubmit && (config.method === "post" || config.method === "put")) {
        const requestObj = {
          url: config.url,
          data: typeof config.data === "object" ? JSON.stringify(config.data) : config.data,
          time: new Date().getTime()
        };
        const requestSize = Object.keys(JSON.stringify(requestObj)).length;
        const limitSize = 5 * 1024 * 1024;
        if (requestSize >= limitSize) {
          console.warn(`[${config.url}]: ` + "请求数据大小超出允许的5M限制，无法进行防重复提交验证。");
          return config;
        }

        //改用 时间戳比对 或 防抖机制 来替代定时器，减少不必要的异步操作。
        // 生成请求的唯一标识
        const requestKey = config.url + (typeof config.data === "object" ? JSON.stringify(config.data) : config.data);
        const now = Date.now();
        const lastRequestTime = throttleMap.get(requestKey);
        // 如果存在之前的定时器，清除它
        if (lastRequestTime && now - lastRequestTime < 50) {
          return Promise.reject("操作太频繁，请稍后再试");
        }
        throttleMap.set(requestKey, now);
        // 可选：定期清理过期的请求记录（例如每30秒）
        setTimeout(() => {
          throttleMap.delete(requestKey);
        }, 10000); // 清理10秒前的记录
        return config;
      }
      return config;
    },
    (error: any) => {
      return Promise.reject(error);
    }
  );
  // 响应拦截器
  service.interceptors.response.use(
    (response: any) => {
      // 对话框 流式 特殊处理
      if (response.config.url.includes("/customer/sessionDetail/submitSession")) {
        return response.data;
      } else {
        const code = response.data.code;

        if (response && response.data.msg === "成功") {
          if (code === 0) {
            return response.data;
          } else {
            ElMessage.closeAll();
            ElMessage({
              message: response.data.message,
              type: "error",
              duration: 5 * 1000
            });
            return response.data;
          }
        } else {
          return ElMessage({
            message: response.data.message || "网络错误",
            type: "error",
            duration: 5 * 1000
          });
        }
      }
    },
    (error: any) => {
      // tryHideFullScreenLoading();
      // 如果是节流导致的拒绝，不显示错误信息
      if (error === "操作太频繁，请稍后再试") {
        return Promise.reject(error);
      }

      let { message } = error;
      if (message == "Network Error") {
        message = "后端接口连接异常";
      } else if (message.includes("timeout")) {
        message = "系统接口请求超时";
      } else if (message.includes("Request failed with status code")) {
        message = "系统接口" + message.substr(message.length - 3) + "异常";
      }
      ElMessage({
        message: message || error.message,
        type: "error",
        duration: 5 * 1000
      });
      return Promise.reject(error);
    }
  );
  return service(config);
};
