import { defineConfig, loadEnv, ConfigEnv, UserConfig } from "vite";
import { resolve } from "path";
// import { wrapperEnv } from "./build/getEnv";
import { createVitePlugins } from "./build/plugins";
import autoprefixer from "autoprefixer";
// import postCssPxToRem from "postcss-pxtorem";
import pkg from "./package.json";
import dayjs from "dayjs";
// import fs from "fs";
// https://vitejs.dev/config/
const { dependencies, devDependencies, name, version } = pkg;
const __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  lastBuildTime: dayjs().format("YYYY-MM-DD HH:mm:ss")
};
// let RegExp;
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const root = process.cwd();
  const env = loadEnv(mode, root);
  let fileName = "dist";
  // 兼容性，以防打包崩溃
  fileName = env.VITE_APP_NAME;
  return {
    base: env.VITE_MODE === "production" ? "./" : "/",
    root,
    // optimizeDeps: {
    //   include: optimizeDepsElementPlusIncludes
    // },
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
        "vue-i18n": "vue-i18n/dist/vue-i18n.cjs.js"
      },
      extensions: [".js", ".ts", ".jsx", ".tsx", ".json", ".vue", ".mjs"]
    },
    define: {
      __APP_INFO__: JSON.stringify(__APP_INFO__)
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern", // or "modern", "legacy"
          silenceDeprecations: ["legacy-js-api", "import"],
          additionalData: `@import "@/styles/var.scss";`
        }
      },
      postcss: {
        plugins: [
          autoprefixer({
            overrideBrowserslist: ["Android 4.1", "iOS 7.1", "Chrome > 31", "ff > 31", "ie >= 8"]
          })
          // postCssPxToRem({
          //   // 自适应，px>rem转换
          //   rootValue: 32, // 75表示750设计稿，37.5表示375设计稿 // 1rem的大小
          //   unitPrecision: 6, //px变为rem后保留的小数位数
          //   propList: ["*"], // 需要转换的属性，这里选择全部都进行转换
          //   selectorBlackList: [], // 过滤掉van-开头的class，不进行rem转换
          //   minPixelValue: 5, //px小于6px时不替换为rem
          //   // exclude: // // 忽略包文件转换rem
          //   exclude: /^((?!h5).)*$/
          // })
        ]
      }
    },
    server: {
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      host: "0.0.0.0",
      port: 3300,
      open: true,
      cors: true,
      https: false,
      proxy: {
        "^/customer": {
          target: "https://aihelp-test.youjiayun.com",
          // target: "http://192.168.0.126:16301",
          changeOrigin: true
          // rewrite: p => p.replace(/^\/customer/, "")
        },
        // "^/tracks": {
        //   target: `https://apis.map.qq.com/tracks/trace/search`,
        //   changeOrigin: true,
        //   rewrite: path => path.replace(/^\/tracks/, "")
        // }，
        "/TMap": {
          target: "https://apis.map.qq.com/tracks/trace/search", // 第二个API服务器地址
          changeOrigin: true,
          rewrite: path => path.replace(/^\/TMap/, "")
        }
      }
    },
    plugins: createVitePlugins(),
    build: {
      sourcemap: false,
      outDir: fileName,
      minify: "terser", // esbuild打包速度最快，terser打包体积最小。
      // assetsInlineLimit: 4000, // 小于该值 图片将打包成Base64
      terserOptions: {
        compress: {
          // warnings: false,
          drop_console: false, //打包时删除console
          drop_debugger: true //打包时删除 debugger
          // pure_funcs: ["console.log"]
        },
        output: {
          // 去掉注释内容
          comments: true
        }
      },
      reportCompressedSize: false, // 禁用 gzip 压缩大小报告，可略微减少打包时间
      // 规定触发警告的 chunk 大小
      chunkSizeWarningLimit: 2500,
      rollupOptions: {
        output: {
          // js最小拆包
          manualChunks(id) {
            if (id.includes("node_modules")) {
              return id.toString().split("node_modules/")[1].split("/")[0]?.toString();
            }
          },
          // 静态资源分类和包装
          chunkFileNames: chunkInfo => {
            const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split("/") : [];
            const fileName = facadeModuleId[facadeModuleId.length - 2] || "[name]";
            return `js/${fileName}/[name].[hash].js`;
          },
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]"
        }
      }
    }
  };
});
