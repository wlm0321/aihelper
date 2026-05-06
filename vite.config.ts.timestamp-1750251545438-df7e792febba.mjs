var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// package.json
var require_package = __commonJS({
  "package.json"(exports, module) {
    module.exports = {
      name: "zhangshangxiao-platfrom",
      private: false,
      version: "0.0.1",
      description: "\u638C\u4E0A\u9500-\u8FD0\u8425\u540E\u53F0\u7BA1\u7406\u7CFB\u7EDF",
      author: "zhangshangxiao",
      type: "module",
      scripts: {
        serve: "vite --mode dev",
        dev: "vue-tsc --noEmit && vite build --mode dev",
        "build:prod": "vue-tsc --noEmit --skipLibCheck && vite build --mode prod",
        "build:test": "vue-tsc --noEmit --skipLibCheck  &&  vite build   --mode dev",
        sit: "vue-tsc --noEmit && vite build --mode sit",
        uat: "vue-tsc --noEmit && vite build --mode uat",
        prod: "vue-tsc --noEmit && vite build --mode prod",
        "lint:prettier": 'prettier --write "src/**/*.{js,ts,json,tsx,css,less,scss,vue,html,md}"',
        deploy: "deploy.sh",
        preview: "vite preview"
      },
      dependencies: {
        "@element-plus/icons-vue": "^2.1.0",
        "@vueuse/core": "^10.4.1",
        "@wangeditor/editor": "^5.1.23",
        "@wangeditor/editor-for-vue": "^5.1.12",
        "animate.css": "^4.1.1",
        axios: "^1.3.4",
        dayjs: "^1.11.7",
        "driver.js": "^0.9.8",
        "element-china-area-data": "^6.0.0",
        "element-plus": "^2.3.3",
        "js-base64": "^3.7.5",
        "js-md5": "^0.7.3",
        lodash: "^4.17.21",
        mathjs: "^12.2.1",
        mitt: "^3.0.0",
        moment: "^2.30.1",
        nprogress: "^0.2.0",
        pinia: "^2.0.33",
        "pinia-plugin-persistedstate": "^3.1.0",
        "print-js": "^1.6.0",
        qs: "^6.11.1",
        "sass-migrator": "^2.3.2",
        sortablejs: "^1.15.0",
        typescript: "5.1.6",
        vue: "^3.2.47",
        "vue-i18n": "^9.2.2",
        "vue-router": "^4.1.6",
        vuedraggable: "^4.1.0"
      },
      devDependencies: {
        "@commitlint/cli": "^17.4.4",
        "@commitlint/config-conventional": "^17.4.4",
        "@types/js-cookie": "^3.0.3",
        "@types/js-md5": "^0.7.0",
        "@types/nprogress": "^0.2.0",
        "@types/qs": "^6.9.7",
        "@types/sortablejs": "^1.15.1",
        "@typescript-eslint/eslint-plugin": "^5.55.0",
        "@typescript-eslint/parser": "^5.55.0",
        "@vitejs/plugin-vue": "^4.1.0",
        "@vitejs/plugin-vue-jsx": "^3.0.1",
        autoprefixer: "^10.4.16",
        "cross-env": "^7.0.3",
        "cz-git": "^1.6.1",
        czg: "^1.6.1",
        eslint: "^8.36.0",
        "eslint-config-prettier": "^8.7.0",
        "eslint-plugin-prettier": "^4.2.1",
        "eslint-plugin-vue": "^9.9.0",
        husky: "^8.0.3",
        "js-cookie": "^3.0.1",
        jsencrypt: "3.0.0-rc.1",
        "lint-staged": "^13.2.0",
        postcss: "^8.4.21",
        "postcss-html": "^1.5.0",
        prettier: "^2.8.4",
        "rollup-plugin-visualizer": "^5.9.0",
        sass: "^1.79.3",
        "standard-version": "^9.5.0",
        stylelint: "^15.2.0",
        "stylelint-config-html": "^1.1.0",
        "stylelint-config-prettier": "^9.0.5",
        "stylelint-config-recess-order": "^4.0.0",
        "stylelint-config-recommended-scss": "^9.0.1",
        "stylelint-config-recommended-vue": "^1.4.0",
        "stylelint-config-standard": "^30.0.1",
        "stylelint-config-standard-scss": "^7.0.1",
        "unplugin-auto-import": "^0.17.1",
        "unplugin-vue-components": "^0.25.2",
        "unplugin-vue-setup-extend-plus": "^1.0.0",
        vite: "^4.3.9",
        "vite-plugin-compression": "^0.5.1",
        "vite-plugin-eslint": "^1.8.1",
        "vite-plugin-html": "^3.2.0",
        "vite-plugin-qiankun": "^1.0.15",
        "vite-plugin-resolve-externals": "^0.2.2",
        "vite-plugin-vue-setup-extend": "^0.4.0",
        "vue-tsc": "^1.2.0"
      }
    };
  }
});

// vite.config.ts
import { defineConfig, loadEnv } from "file:///D:/2025.5.13/aihelper/node_modules/vite/dist/node/index.js";
import { resolve } from "path";

// build/plugins.ts
import { createHtmlPlugin } from "file:///D:/2025.5.13/aihelper/node_modules/vite-plugin-html/dist/index.mjs";
import vue from "file:///D:/2025.5.13/aihelper/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueJsx from "file:///D:/2025.5.13/aihelper/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs";
import eslintPlugin from "file:///D:/2025.5.13/aihelper/node_modules/vite-plugin-eslint/dist/index.mjs";
import viteCompression from "file:///D:/2025.5.13/aihelper/node_modules/vite-plugin-compression/dist/index.mjs";
import vueSetupExtend from "file:///D:/2025.5.13/aihelper/node_modules/unplugin-vue-setup-extend-plus/dist/vite.js";
import AutoImport from "file:///D:/2025.5.13/aihelper/node_modules/unplugin-auto-import/dist/vite.js";
import resolveExternalsPlugin from "file:///D:/2025.5.13/aihelper/node_modules/vite-plugin-resolve-externals/src/index.js";
import qiankun from "file:///D:/2025.5.13/aihelper/node_modules/vite-plugin-qiankun/dist/index.js";
var packName = require_package().name;
var createVitePlugins = () => {
  return [
    vue(),
    // vue 可以使用 jsx/tsx 语法
    vueJsx(),
    // esLint 报错信息显示在浏览器界面上
    eslintPlugin(),
    // name 可以写在 script 标签上
    vueSetupExtend({}),
    AutoImport({
      imports: ["vue", "vue-router", "pinia"],
      // 自动导入vue、vue-router、pinia相关API
      dts: "src/auto-import.d.ts"
      // 生成 `auto-import.d.ts` 全局声明
    }),
    // 配置qiankun
    qiankun(`${packName}`, {
      useDevMode: true
    }),
    // 创建打包压缩配置
    viteCompression({
      verbose: true,
      disable: false,
      // 不禁用压缩
      deleteOriginFile: false,
      // 压缩后是否删除原文件
      threshold: 10240,
      // 压缩前最小文件大小
      algorithm: "gzip",
      // 压缩算法
      ext: ".gz"
      // 文件类型
    }),
    // 解决高德地图---找不到名称“AMap”
    resolveExternalsPlugin({
      AMap: "AMap"
    }),
    // 注入变量到 html 文件
    createHtmlPlugin({
      inject: {
        data: { title: "Wocwin-Admin" }
      }
    })
    // visualizer({
    //   open: true, //注意这里要设置为true，否则无效
    //   gzipSize: true,
    //   brotliSize: true
    // })
  ];
};

// vite.config.ts
var import_package = __toESM(require_package(), 1);
import autoprefixer from "file:///D:/2025.5.13/aihelper/node_modules/autoprefixer/lib/autoprefixer.js";
import dayjs from "file:///D:/2025.5.13/aihelper/node_modules/dayjs/dayjs.min.js";
var __vite_injected_original_dirname = "D:\\2025.5.13\\aihelper";
var { dependencies, devDependencies, name, version } = import_package.default;
var __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  lastBuildTime: dayjs().format("YYYY-MM-DD HH:mm:ss")
};
var vite_config_default = defineConfig(({ mode }) => {
  const root = process.cwd();
  const env = loadEnv(mode, root);
  let fileName = "dist";
  fileName = env.VITE_APP_NAME;
  return {
    base: env.VITE_MODE === "production" ? "./" : "/",
    root,
    // optimizeDeps: {
    //   include: optimizeDepsElementPlusIncludes
    // },
    resolve: {
      alias: {
        "@": resolve(__vite_injected_original_dirname, "./src"),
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
          api: "modern",
          // or "modern", "legacy"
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
          // target: "https://aihelp-test.youjiayun.com",
          target: "http://192.168.0.126:16301",
          changeOrigin: true
          // rewrite: p => p.replace(/^\/customer/, "")
        },
        // "^/tracks": {
        //   target: `https://apis.map.qq.com/tracks/trace/search`,
        //   changeOrigin: true,
        //   rewrite: path => path.replace(/^\/tracks/, "")
        // }，
        "/TMap": {
          target: "https://apis.map.qq.com/tracks/trace/search",
          // 第二个API服务器地址
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/TMap/, "")
        }
      }
    },
    plugins: createVitePlugins(),
    build: {
      sourcemap: false,
      outDir: fileName,
      minify: "terser",
      // esbuild打包速度最快，terser打包体积最小。
      // assetsInlineLimit: 4000, // 小于该值 图片将打包成Base64
      terserOptions: {
        compress: {
          // warnings: false,
          drop_console: false,
          //打包时删除console
          drop_debugger: true
          //打包时删除 debugger
          // pure_funcs: ["console.log"]
        },
        output: {
          // 去掉注释内容
          comments: true
        }
      },
      reportCompressedSize: false,
      // 禁用 gzip 压缩大小报告，可略微减少打包时间
      // 规定触发警告的 chunk 大小
      chunkSizeWarningLimit: 2500,
      rollupOptions: {
        output: {
          // js最小拆包
          manualChunks(id) {
            var _a;
            if (id.includes("node_modules")) {
              return (_a = id.toString().split("node_modules/")[1].split("/")[0]) == null ? void 0 : _a.toString();
            }
          },
          // 静态资源分类和包装
          chunkFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split("/") : [];
            const fileName2 = facadeModuleId[facadeModuleId.length - 2] || "[name]";
            return `js/${fileName2}/[name].[hash].js`;
          },
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]"
        }
      }
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsicGFja2FnZS5qc29uIiwgInZpdGUuY29uZmlnLnRzIiwgImJ1aWxkL3BsdWdpbnMudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIntcclxuICBcIm5hbWVcIjogXCJ6aGFuZ3NoYW5neGlhby1wbGF0ZnJvbVwiLFxyXG4gIFwicHJpdmF0ZVwiOiBmYWxzZSxcclxuICBcInZlcnNpb25cIjogXCIwLjAuMVwiLFxyXG4gIFwiZGVzY3JpcHRpb25cIjogXCJcdTYzOENcdTRFMEFcdTk1MDAtXHU4RkQwXHU4NDI1XHU1NDBFXHU1M0YwXHU3QkExXHU3NDA2XHU3Q0ZCXHU3RURGXCIsXHJcbiAgXCJhdXRob3JcIjogXCJ6aGFuZ3NoYW5neGlhb1wiLFxyXG4gIFwidHlwZVwiOiBcIm1vZHVsZVwiLFxyXG4gIFwic2NyaXB0c1wiOiB7XHJcbiAgICBcInNlcnZlXCI6IFwidml0ZSAtLW1vZGUgZGV2XCIsXHJcbiAgICBcImRldlwiOiBcInZ1ZS10c2MgLS1ub0VtaXQgJiYgdml0ZSBidWlsZCAtLW1vZGUgZGV2XCIsXHJcbiAgICBcImJ1aWxkOnByb2RcIjogXCJ2dWUtdHNjIC0tbm9FbWl0IC0tc2tpcExpYkNoZWNrICYmIHZpdGUgYnVpbGQgLS1tb2RlIHByb2RcIixcclxuICAgIFwiYnVpbGQ6dGVzdFwiOiBcInZ1ZS10c2MgLS1ub0VtaXQgLS1za2lwTGliQ2hlY2sgICYmICB2aXRlIGJ1aWxkICAgLS1tb2RlIGRldlwiLFxyXG4gICAgXCJzaXRcIjogXCJ2dWUtdHNjIC0tbm9FbWl0ICYmIHZpdGUgYnVpbGQgLS1tb2RlIHNpdFwiLFxyXG4gICAgXCJ1YXRcIjogXCJ2dWUtdHNjIC0tbm9FbWl0ICYmIHZpdGUgYnVpbGQgLS1tb2RlIHVhdFwiLFxyXG4gICAgXCJwcm9kXCI6IFwidnVlLXRzYyAtLW5vRW1pdCAmJiB2aXRlIGJ1aWxkIC0tbW9kZSBwcm9kXCIsXHJcbiAgICBcImxpbnQ6cHJldHRpZXJcIjogXCJwcmV0dGllciAtLXdyaXRlIFxcXCJzcmMvKiovKi57anMsdHMsanNvbix0c3gsY3NzLGxlc3Msc2Nzcyx2dWUsaHRtbCxtZH1cXFwiXCIsXHJcbiAgICBcImRlcGxveVwiOiBcImRlcGxveS5zaFwiLFxyXG4gICAgXCJwcmV2aWV3XCI6IFwidml0ZSBwcmV2aWV3XCJcclxuICB9LFxyXG4gIFwiZGVwZW5kZW5jaWVzXCI6IHtcclxuICAgIFwiQGVsZW1lbnQtcGx1cy9pY29ucy12dWVcIjogXCJeMi4xLjBcIixcclxuICAgIFwiQHZ1ZXVzZS9jb3JlXCI6IFwiXjEwLjQuMVwiLFxyXG4gICAgXCJAd2FuZ2VkaXRvci9lZGl0b3JcIjogXCJeNS4xLjIzXCIsXHJcbiAgICBcIkB3YW5nZWRpdG9yL2VkaXRvci1mb3ItdnVlXCI6IFwiXjUuMS4xMlwiLFxyXG4gICAgXCJhbmltYXRlLmNzc1wiOiBcIl40LjEuMVwiLFxyXG4gICAgXCJheGlvc1wiOiBcIl4xLjMuNFwiLFxyXG4gICAgXCJkYXlqc1wiOiBcIl4xLjExLjdcIixcclxuICAgIFwiZHJpdmVyLmpzXCI6IFwiXjAuOS44XCIsXHJcbiAgICBcImVsZW1lbnQtY2hpbmEtYXJlYS1kYXRhXCI6IFwiXjYuMC4wXCIsXHJcbiAgICBcImVsZW1lbnQtcGx1c1wiOiBcIl4yLjMuM1wiLFxyXG4gICAgXCJqcy1iYXNlNjRcIjogXCJeMy43LjVcIixcclxuICAgIFwianMtbWQ1XCI6IFwiXjAuNy4zXCIsXHJcbiAgICBcImxvZGFzaFwiOiBcIl40LjE3LjIxXCIsXHJcbiAgICBcIm1hdGhqc1wiOiBcIl4xMi4yLjFcIixcclxuICAgIFwibWl0dFwiOiBcIl4zLjAuMFwiLFxyXG4gICAgXCJtb21lbnRcIjogXCJeMi4zMC4xXCIsXHJcbiAgICBcIm5wcm9ncmVzc1wiOiBcIl4wLjIuMFwiLFxyXG4gICAgXCJwaW5pYVwiOiBcIl4yLjAuMzNcIixcclxuICAgIFwicGluaWEtcGx1Z2luLXBlcnNpc3RlZHN0YXRlXCI6IFwiXjMuMS4wXCIsXHJcbiAgICBcInByaW50LWpzXCI6IFwiXjEuNi4wXCIsXHJcbiAgICBcInFzXCI6IFwiXjYuMTEuMVwiLFxyXG4gICAgXCJzYXNzLW1pZ3JhdG9yXCI6IFwiXjIuMy4yXCIsXHJcbiAgICBcInNvcnRhYmxlanNcIjogXCJeMS4xNS4wXCIsXHJcbiAgICBcInR5cGVzY3JpcHRcIjogXCI1LjEuNlwiLFxyXG4gICAgXCJ2dWVcIjogXCJeMy4yLjQ3XCIsXHJcbiAgICBcInZ1ZS1pMThuXCI6IFwiXjkuMi4yXCIsXHJcbiAgICBcInZ1ZS1yb3V0ZXJcIjogXCJeNC4xLjZcIixcclxuICAgIFwidnVlZHJhZ2dhYmxlXCI6IFwiXjQuMS4wXCJcclxuICB9LFxyXG4gIFwiZGV2RGVwZW5kZW5jaWVzXCI6IHtcclxuICAgIFwiQGNvbW1pdGxpbnQvY2xpXCI6IFwiXjE3LjQuNFwiLFxyXG4gICAgXCJAY29tbWl0bGludC9jb25maWctY29udmVudGlvbmFsXCI6IFwiXjE3LjQuNFwiLFxyXG4gICAgXCJAdHlwZXMvanMtY29va2llXCI6IFwiXjMuMC4zXCIsXHJcbiAgICBcIkB0eXBlcy9qcy1tZDVcIjogXCJeMC43LjBcIixcclxuICAgIFwiQHR5cGVzL25wcm9ncmVzc1wiOiBcIl4wLjIuMFwiLFxyXG4gICAgXCJAdHlwZXMvcXNcIjogXCJeNi45LjdcIixcclxuICAgIFwiQHR5cGVzL3NvcnRhYmxlanNcIjogXCJeMS4xNS4xXCIsXHJcbiAgICBcIkB0eXBlc2NyaXB0LWVzbGludC9lc2xpbnQtcGx1Z2luXCI6IFwiXjUuNTUuMFwiLFxyXG4gICAgXCJAdHlwZXNjcmlwdC1lc2xpbnQvcGFyc2VyXCI6IFwiXjUuNTUuMFwiLFxyXG4gICAgXCJAdml0ZWpzL3BsdWdpbi12dWVcIjogXCJeNC4xLjBcIixcclxuICAgIFwiQHZpdGVqcy9wbHVnaW4tdnVlLWpzeFwiOiBcIl4zLjAuMVwiLFxyXG4gICAgXCJhdXRvcHJlZml4ZXJcIjogXCJeMTAuNC4xNlwiLFxyXG4gICAgXCJjcm9zcy1lbnZcIjogXCJeNy4wLjNcIixcclxuICAgIFwiY3otZ2l0XCI6IFwiXjEuNi4xXCIsXHJcbiAgICBcImN6Z1wiOiBcIl4xLjYuMVwiLFxyXG4gICAgXCJlc2xpbnRcIjogXCJeOC4zNi4wXCIsXHJcbiAgICBcImVzbGludC1jb25maWctcHJldHRpZXJcIjogXCJeOC43LjBcIixcclxuICAgIFwiZXNsaW50LXBsdWdpbi1wcmV0dGllclwiOiBcIl40LjIuMVwiLFxyXG4gICAgXCJlc2xpbnQtcGx1Z2luLXZ1ZVwiOiBcIl45LjkuMFwiLFxyXG4gICAgXCJodXNreVwiOiBcIl44LjAuM1wiLFxyXG4gICAgXCJqcy1jb29raWVcIjogXCJeMy4wLjFcIixcclxuICAgIFwianNlbmNyeXB0XCI6IFwiMy4wLjAtcmMuMVwiLFxyXG4gICAgXCJsaW50LXN0YWdlZFwiOiBcIl4xMy4yLjBcIixcclxuICAgIFwicG9zdGNzc1wiOiBcIl44LjQuMjFcIixcclxuICAgIFwicG9zdGNzcy1odG1sXCI6IFwiXjEuNS4wXCIsXHJcbiAgICBcInByZXR0aWVyXCI6IFwiXjIuOC40XCIsXHJcbiAgICBcInJvbGx1cC1wbHVnaW4tdmlzdWFsaXplclwiOiBcIl41LjkuMFwiLFxyXG4gICAgXCJzYXNzXCI6IFwiXjEuNzkuM1wiLFxyXG4gICAgXCJzdGFuZGFyZC12ZXJzaW9uXCI6IFwiXjkuNS4wXCIsXHJcbiAgICBcInN0eWxlbGludFwiOiBcIl4xNS4yLjBcIixcclxuICAgIFwic3R5bGVsaW50LWNvbmZpZy1odG1sXCI6IFwiXjEuMS4wXCIsXHJcbiAgICBcInN0eWxlbGludC1jb25maWctcHJldHRpZXJcIjogXCJeOS4wLjVcIixcclxuICAgIFwic3R5bGVsaW50LWNvbmZpZy1yZWNlc3Mtb3JkZXJcIjogXCJeNC4wLjBcIixcclxuICAgIFwic3R5bGVsaW50LWNvbmZpZy1yZWNvbW1lbmRlZC1zY3NzXCI6IFwiXjkuMC4xXCIsXHJcbiAgICBcInN0eWxlbGludC1jb25maWctcmVjb21tZW5kZWQtdnVlXCI6IFwiXjEuNC4wXCIsXHJcbiAgICBcInN0eWxlbGludC1jb25maWctc3RhbmRhcmRcIjogXCJeMzAuMC4xXCIsXHJcbiAgICBcInN0eWxlbGludC1jb25maWctc3RhbmRhcmQtc2Nzc1wiOiBcIl43LjAuMVwiLFxyXG4gICAgXCJ1bnBsdWdpbi1hdXRvLWltcG9ydFwiOiBcIl4wLjE3LjFcIixcclxuICAgIFwidW5wbHVnaW4tdnVlLWNvbXBvbmVudHNcIjogXCJeMC4yNS4yXCIsXHJcbiAgICBcInVucGx1Z2luLXZ1ZS1zZXR1cC1leHRlbmQtcGx1c1wiOiBcIl4xLjAuMFwiLFxyXG4gICAgXCJ2aXRlXCI6IFwiXjQuMy45XCIsXHJcbiAgICBcInZpdGUtcGx1Z2luLWNvbXByZXNzaW9uXCI6IFwiXjAuNS4xXCIsXHJcbiAgICBcInZpdGUtcGx1Z2luLWVzbGludFwiOiBcIl4xLjguMVwiLFxyXG4gICAgXCJ2aXRlLXBsdWdpbi1odG1sXCI6IFwiXjMuMi4wXCIsXHJcbiAgICBcInZpdGUtcGx1Z2luLXFpYW5rdW5cIjogXCJeMS4wLjE1XCIsXHJcbiAgICBcInZpdGUtcGx1Z2luLXJlc29sdmUtZXh0ZXJuYWxzXCI6IFwiXjAuMi4yXCIsXHJcbiAgICBcInZpdGUtcGx1Z2luLXZ1ZS1zZXR1cC1leHRlbmRcIjogXCJeMC40LjBcIixcclxuICAgIFwidnVlLXRzY1wiOiBcIl4xLjIuMFwiXHJcbiAgfVxyXG59XHJcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiRDpcXFxcMjAyNS41LjEzXFxcXGFpaGVscGVyXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFwyMDI1LjUuMTNcXFxcYWloZWxwZXJcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6LzIwMjUuNS4xMy9haWhlbHBlci92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZywgbG9hZEVudiwgQ29uZmlnRW52LCBVc2VyQ29uZmlnIH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHsgcmVzb2x2ZSB9IGZyb20gXCJwYXRoXCI7XHJcbi8vIGltcG9ydCB7IHdyYXBwZXJFbnYgfSBmcm9tIFwiLi9idWlsZC9nZXRFbnZcIjtcclxuaW1wb3J0IHsgY3JlYXRlVml0ZVBsdWdpbnMgfSBmcm9tIFwiLi9idWlsZC9wbHVnaW5zXCI7XHJcbmltcG9ydCBhdXRvcHJlZml4ZXIgZnJvbSBcImF1dG9wcmVmaXhlclwiO1xyXG4vLyBpbXBvcnQgcG9zdENzc1B4VG9SZW0gZnJvbSBcInBvc3Rjc3MtcHh0b3JlbVwiO1xyXG5pbXBvcnQgcGtnIGZyb20gXCIuL3BhY2thZ2UuanNvblwiO1xyXG5pbXBvcnQgZGF5anMgZnJvbSBcImRheWpzXCI7XHJcbi8vIGltcG9ydCBmcyBmcm9tIFwiZnNcIjtcclxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cclxuY29uc3QgeyBkZXBlbmRlbmNpZXMsIGRldkRlcGVuZGVuY2llcywgbmFtZSwgdmVyc2lvbiB9ID0gcGtnO1xyXG5jb25zdCBfX0FQUF9JTkZPX18gPSB7XHJcbiAgcGtnOiB7IGRlcGVuZGVuY2llcywgZGV2RGVwZW5kZW5jaWVzLCBuYW1lLCB2ZXJzaW9uIH0sXHJcbiAgbGFzdEJ1aWxkVGltZTogZGF5anMoKS5mb3JtYXQoXCJZWVlZLU1NLUREIEhIOm1tOnNzXCIpXHJcbn07XHJcbi8vIGxldCBSZWdFeHA7XHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZygoeyBtb2RlIH06IENvbmZpZ0Vudik6IFVzZXJDb25maWcgPT4ge1xyXG4gIGNvbnN0IHJvb3QgPSBwcm9jZXNzLmN3ZCgpO1xyXG4gIGNvbnN0IGVudiA9IGxvYWRFbnYobW9kZSwgcm9vdCk7XHJcbiAgbGV0IGZpbGVOYW1lID0gXCJkaXN0XCI7XHJcbiAgLy8gXHU1MTdDXHU1QkI5XHU2MDI3XHVGRjBDXHU0RUU1XHU5NjMyXHU2MjUzXHU1MzA1XHU1RDI5XHU2RTgzXHJcbiAgZmlsZU5hbWUgPSBlbnYuVklURV9BUFBfTkFNRTtcclxuICByZXR1cm4ge1xyXG4gICAgYmFzZTogZW52LlZJVEVfTU9ERSA9PT0gXCJwcm9kdWN0aW9uXCIgPyBcIi4vXCIgOiBcIi9cIixcclxuICAgIHJvb3QsXHJcbiAgICAvLyBvcHRpbWl6ZURlcHM6IHtcclxuICAgIC8vICAgaW5jbHVkZTogb3B0aW1pemVEZXBzRWxlbWVudFBsdXNJbmNsdWRlc1xyXG4gICAgLy8gfSxcclxuICAgIHJlc29sdmU6IHtcclxuICAgICAgYWxpYXM6IHtcclxuICAgICAgICBcIkBcIjogcmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9zcmNcIiksXHJcbiAgICAgICAgXCJ2dWUtaTE4blwiOiBcInZ1ZS1pMThuL2Rpc3QvdnVlLWkxOG4uY2pzLmpzXCJcclxuICAgICAgfSxcclxuICAgICAgZXh0ZW5zaW9uczogW1wiLmpzXCIsIFwiLnRzXCIsIFwiLmpzeFwiLCBcIi50c3hcIiwgXCIuanNvblwiLCBcIi52dWVcIiwgXCIubWpzXCJdXHJcbiAgICB9LFxyXG4gICAgZGVmaW5lOiB7XHJcbiAgICAgIF9fQVBQX0lORk9fXzogSlNPTi5zdHJpbmdpZnkoX19BUFBfSU5GT19fKVxyXG4gICAgfSxcclxuICAgIGNzczoge1xyXG4gICAgICBwcmVwcm9jZXNzb3JPcHRpb25zOiB7XHJcbiAgICAgICAgc2Nzczoge1xyXG4gICAgICAgICAgYXBpOiBcIm1vZGVyblwiLCAvLyBvciBcIm1vZGVyblwiLCBcImxlZ2FjeVwiXHJcbiAgICAgICAgICBzaWxlbmNlRGVwcmVjYXRpb25zOiBbXCJsZWdhY3ktanMtYXBpXCIsIFwiaW1wb3J0XCJdLFxyXG4gICAgICAgICAgYWRkaXRpb25hbERhdGE6IGBAaW1wb3J0IFwiQC9zdHlsZXMvdmFyLnNjc3NcIjtgXHJcbiAgICAgICAgfVxyXG4gICAgICB9LFxyXG4gICAgICBwb3N0Y3NzOiB7XHJcbiAgICAgICAgcGx1Z2luczogW1xyXG4gICAgICAgICAgYXV0b3ByZWZpeGVyKHtcclxuICAgICAgICAgICAgb3ZlcnJpZGVCcm93c2Vyc2xpc3Q6IFtcIkFuZHJvaWQgNC4xXCIsIFwiaU9TIDcuMVwiLCBcIkNocm9tZSA+IDMxXCIsIFwiZmYgPiAzMVwiLCBcImllID49IDhcIl1cclxuICAgICAgICAgIH0pXHJcbiAgICAgICAgICAvLyBwb3N0Q3NzUHhUb1JlbSh7XHJcbiAgICAgICAgICAvLyAgIC8vIFx1ODFFQVx1OTAwMlx1NUU5NFx1RkYwQ3B4PnJlbVx1OEY2Q1x1NjM2MlxyXG4gICAgICAgICAgLy8gICByb290VmFsdWU6IDMyLCAvLyA3NVx1ODg2OFx1NzkzQTc1MFx1OEJCRVx1OEJBMVx1N0EzRlx1RkYwQzM3LjVcdTg4NjhcdTc5M0EzNzVcdThCQkVcdThCQTFcdTdBM0YgLy8gMXJlbVx1NzY4NFx1NTkyN1x1NUMwRlxyXG4gICAgICAgICAgLy8gICB1bml0UHJlY2lzaW9uOiA2LCAvL3B4XHU1M0Q4XHU0RTNBcmVtXHU1NDBFXHU0RkREXHU3NTU5XHU3Njg0XHU1QzBGXHU2NTcwXHU0RjREXHU2NTcwXHJcbiAgICAgICAgICAvLyAgIHByb3BMaXN0OiBbXCIqXCJdLCAvLyBcdTk3MDBcdTg5ODFcdThGNkNcdTYzNjJcdTc2ODRcdTVDNUVcdTYwMjdcdUZGMENcdThGRDlcdTkxQ0NcdTkwMDlcdTYyRTlcdTUxNjhcdTkwRThcdTkwRkRcdThGREJcdTg4NENcdThGNkNcdTYzNjJcclxuICAgICAgICAgIC8vICAgc2VsZWN0b3JCbGFja0xpc3Q6IFtdLCAvLyBcdThGQzdcdTZFRTRcdTYzODl2YW4tXHU1RjAwXHU1OTM0XHU3Njg0Y2xhc3NcdUZGMENcdTRFMERcdThGREJcdTg4NENyZW1cdThGNkNcdTYzNjJcclxuICAgICAgICAgIC8vICAgbWluUGl4ZWxWYWx1ZTogNSwgLy9weFx1NUMwRlx1NEU4RTZweFx1NjVGNlx1NEUwRFx1NjZGRlx1NjM2Mlx1NEUzQXJlbVxyXG4gICAgICAgICAgLy8gICAvLyBleGNsdWRlOiAvLyAvLyBcdTVGRkRcdTc1NjVcdTUzMDVcdTY1ODdcdTRFRjZcdThGNkNcdTYzNjJyZW1cclxuICAgICAgICAgIC8vICAgZXhjbHVkZTogL14oKD8haDUpLikqJC9cclxuICAgICAgICAgIC8vIH0pXHJcbiAgICAgICAgXVxyXG4gICAgICB9XHJcbiAgICB9LFxyXG4gICAgc2VydmVyOiB7XHJcbiAgICAgIGhlYWRlcnM6IHtcclxuICAgICAgICBcIkFjY2Vzcy1Db250cm9sLUFsbG93LU9yaWdpblwiOiBcIipcIlxyXG4gICAgICB9LFxyXG4gICAgICBob3N0OiBcIjAuMC4wLjBcIixcclxuICAgICAgcG9ydDogMzMwMCxcclxuICAgICAgb3BlbjogdHJ1ZSxcclxuICAgICAgY29yczogdHJ1ZSxcclxuICAgICAgaHR0cHM6IGZhbHNlLFxyXG4gICAgICBwcm94eToge1xyXG4gICAgICAgIFwiXi9jdXN0b21lclwiOiB7XHJcbiAgICAgICAgICAvLyB0YXJnZXQ6IFwiaHR0cHM6Ly9haWhlbHAtdGVzdC55b3VqaWF5dW4uY29tXCIsXHJcbiAgICAgICAgICB0YXJnZXQ6IFwiaHR0cDovLzE5Mi4xNjguMC4xMjY6MTYzMDFcIixcclxuICAgICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZVxyXG4gICAgICAgICAgLy8gcmV3cml0ZTogcCA9PiBwLnJlcGxhY2UoL15cXC9jdXN0b21lci8sIFwiXCIpXHJcbiAgICAgICAgfSxcclxuICAgICAgICAvLyBcIl4vdHJhY2tzXCI6IHtcclxuICAgICAgICAvLyAgIHRhcmdldDogYGh0dHBzOi8vYXBpcy5tYXAucXEuY29tL3RyYWNrcy90cmFjZS9zZWFyY2hgLFxyXG4gICAgICAgIC8vICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxyXG4gICAgICAgIC8vICAgcmV3cml0ZTogcGF0aCA9PiBwYXRoLnJlcGxhY2UoL15cXC90cmFja3MvLCBcIlwiKVxyXG4gICAgICAgIC8vIH1cdUZGMENcclxuICAgICAgICBcIi9UTWFwXCI6IHtcclxuICAgICAgICAgIHRhcmdldDogXCJodHRwczovL2FwaXMubWFwLnFxLmNvbS90cmFja3MvdHJhY2Uvc2VhcmNoXCIsIC8vIFx1N0IyQ1x1NEU4Q1x1NEUyQUFQSVx1NjcwRFx1NTJBMVx1NTY2OFx1NTczMFx1NTc0MFxyXG4gICAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxyXG4gICAgICAgICAgcmV3cml0ZTogcGF0aCA9PiBwYXRoLnJlcGxhY2UoL15cXC9UTWFwLywgXCJcIilcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH0sXHJcbiAgICBwbHVnaW5zOiBjcmVhdGVWaXRlUGx1Z2lucygpLFxyXG4gICAgYnVpbGQ6IHtcclxuICAgICAgc291cmNlbWFwOiBmYWxzZSxcclxuICAgICAgb3V0RGlyOiBmaWxlTmFtZSxcclxuICAgICAgbWluaWZ5OiBcInRlcnNlclwiLCAvLyBlc2J1aWxkXHU2MjUzXHU1MzA1XHU5MDFGXHU1RUE2XHU2NzAwXHU1RkVCXHVGRjBDdGVyc2VyXHU2MjUzXHU1MzA1XHU0RjUzXHU3OUVGXHU2NzAwXHU1QzBGXHUzMDAyXHJcbiAgICAgIC8vIGFzc2V0c0lubGluZUxpbWl0OiA0MDAwLCAvLyBcdTVDMEZcdTRFOEVcdThCRTVcdTUwM0MgXHU1NkZFXHU3MjQ3XHU1QzA2XHU2MjUzXHU1MzA1XHU2MjEwQmFzZTY0XHJcbiAgICAgIHRlcnNlck9wdGlvbnM6IHtcclxuICAgICAgICBjb21wcmVzczoge1xyXG4gICAgICAgICAgLy8gd2FybmluZ3M6IGZhbHNlLFxyXG4gICAgICAgICAgZHJvcF9jb25zb2xlOiBmYWxzZSwgLy9cdTYyNTNcdTUzMDVcdTY1RjZcdTUyMjBcdTk2NjRjb25zb2xlXHJcbiAgICAgICAgICBkcm9wX2RlYnVnZ2VyOiB0cnVlIC8vXHU2MjUzXHU1MzA1XHU2NUY2XHU1MjIwXHU5NjY0IGRlYnVnZ2VyXHJcbiAgICAgICAgICAvLyBwdXJlX2Z1bmNzOiBbXCJjb25zb2xlLmxvZ1wiXVxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgb3V0cHV0OiB7XHJcbiAgICAgICAgICAvLyBcdTUzQkJcdTYzODlcdTZDRThcdTkxQ0FcdTUxODVcdTVCQjlcclxuICAgICAgICAgIGNvbW1lbnRzOiB0cnVlXHJcbiAgICAgICAgfVxyXG4gICAgICB9LFxyXG4gICAgICByZXBvcnRDb21wcmVzc2VkU2l6ZTogZmFsc2UsIC8vIFx1Nzk4MVx1NzUyOCBnemlwIFx1NTM4Qlx1N0YyOVx1NTkyN1x1NUMwRlx1NjJBNVx1NTQ0QVx1RkYwQ1x1NTNFRlx1NzU2NVx1NUZBRVx1NTFDRlx1NUMxMVx1NjI1M1x1NTMwNVx1NjVGNlx1OTVGNFxyXG4gICAgICAvLyBcdTg5QzRcdTVCOUFcdTg5RTZcdTUzRDFcdThCNjZcdTU0NEFcdTc2ODQgY2h1bmsgXHU1OTI3XHU1QzBGXHJcbiAgICAgIGNodW5rU2l6ZVdhcm5pbmdMaW1pdDogMjUwMCxcclxuICAgICAgcm9sbHVwT3B0aW9uczoge1xyXG4gICAgICAgIG91dHB1dDoge1xyXG4gICAgICAgICAgLy8ganNcdTY3MDBcdTVDMEZcdTYyQzZcdTUzMDVcclxuICAgICAgICAgIG1hbnVhbENodW5rcyhpZCkge1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXNcIikpIHtcclxuICAgICAgICAgICAgICByZXR1cm4gaWQudG9TdHJpbmcoKS5zcGxpdChcIm5vZGVfbW9kdWxlcy9cIilbMV0uc3BsaXQoXCIvXCIpWzBdPy50b1N0cmluZygpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgLy8gXHU5NzU5XHU2MDAxXHU4RDQ0XHU2RTkwXHU1MjA2XHU3QzdCXHU1NDhDXHU1MzA1XHU4OEM1XHJcbiAgICAgICAgICBjaHVua0ZpbGVOYW1lczogY2h1bmtJbmZvID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZmFjYWRlTW9kdWxlSWQgPSBjaHVua0luZm8uZmFjYWRlTW9kdWxlSWQgPyBjaHVua0luZm8uZmFjYWRlTW9kdWxlSWQuc3BsaXQoXCIvXCIpIDogW107XHJcbiAgICAgICAgICAgIGNvbnN0IGZpbGVOYW1lID0gZmFjYWRlTW9kdWxlSWRbZmFjYWRlTW9kdWxlSWQubGVuZ3RoIC0gMl0gfHwgXCJbbmFtZV1cIjtcclxuICAgICAgICAgICAgcmV0dXJuIGBqcy8ke2ZpbGVOYW1lfS9bbmFtZV0uW2hhc2hdLmpzYDtcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICBlbnRyeUZpbGVOYW1lczogXCJhc3NldHMvanMvW25hbWVdLVtoYXNoXS5qc1wiLFxyXG4gICAgICAgICAgYXNzZXRGaWxlTmFtZXM6IFwiYXNzZXRzL1tleHRdL1tuYW1lXS1baGFzaF0uW2V4dF1cIlxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH07XHJcbn0pO1xyXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkQ6XFxcXDIwMjUuNS4xM1xcXFxhaWhlbHBlclxcXFxidWlsZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcMjAyNS41LjEzXFxcXGFpaGVscGVyXFxcXGJ1aWxkXFxcXHBsdWdpbnMudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6LzIwMjUuNS4xMy9haWhlbHBlci9idWlsZC9wbHVnaW5zLnRzXCI7LypcclxuICogQEF1dGhvcjogd2FuZ2xpbWluZyA5NjIxNTcwNzNAcXEuY29tXHJcbiAqIEBEYXRlOiAyMDIzLTA4LTExIDEwOjEyOjQxXHJcbiAqIEBMYXN0RWRpdG9yczogd2FuZ2xpbWluZyA5NjIxNTcwNzNAcXEuY29tXHJcbiAqIEBMYXN0RWRpdFRpbWU6IDIwMjMtMDgtMTEgMTA6NTk6MjJcclxuICogQERlc2NyaXB0aW9uOlxyXG4gKiBARmlsZVBhdGg6IFxcd29jd2luLWFkbWluXFxidWlsZFxccGx1Z2lucy50c1xyXG4gKlxyXG4gKi9cclxuaW1wb3J0IHsgUGx1Z2luT3B0aW9uIH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHsgY3JlYXRlSHRtbFBsdWdpbiB9IGZyb20gXCJ2aXRlLXBsdWdpbi1odG1sXCI7XHJcbmltcG9ydCB2dWUgZnJvbSBcIkB2aXRlanMvcGx1Z2luLXZ1ZVwiO1xyXG5pbXBvcnQgdnVlSnN4IGZyb20gXCJAdml0ZWpzL3BsdWdpbi12dWUtanN4XCI7XHJcbmltcG9ydCBlc2xpbnRQbHVnaW4gZnJvbSBcInZpdGUtcGx1Z2luLWVzbGludFwiO1xyXG5pbXBvcnQgdml0ZUNvbXByZXNzaW9uIGZyb20gXCJ2aXRlLXBsdWdpbi1jb21wcmVzc2lvblwiO1xyXG5pbXBvcnQgdnVlU2V0dXBFeHRlbmQgZnJvbSBcInVucGx1Z2luLXZ1ZS1zZXR1cC1leHRlbmQtcGx1cy92aXRlXCI7XHJcbmltcG9ydCBBdXRvSW1wb3J0IGZyb20gXCJ1bnBsdWdpbi1hdXRvLWltcG9ydC92aXRlXCI7IC8vIFx1ODFFQVx1NTJBOFx1NUJGQ1x1NTE2NVxyXG5pbXBvcnQgcmVzb2x2ZUV4dGVybmFsc1BsdWdpbiBmcm9tIFwidml0ZS1wbHVnaW4tcmVzb2x2ZS1leHRlcm5hbHNcIjtcclxuLy8gaW1wb3J0IHsgdmlzdWFsaXplciB9IGZyb20gXCJyb2xsdXAtcGx1Z2luLXZpc3VhbGl6ZXJcIjtcclxuLy8gXHU5MTREXHU3RjZFcWlhbmt1blxyXG5pbXBvcnQgcWlhbmt1biBmcm9tIFwidml0ZS1wbHVnaW4tcWlhbmt1blwiO1xyXG5cclxuY29uc3QgcGFja05hbWUgPSByZXF1aXJlKFwiLi4vcGFja2FnZVwiKS5uYW1lO1xyXG5cclxuLyoqXHJcbiAqIFx1NTIxQlx1NUVGQSB2aXRlIFx1NjNEMlx1NEVGNlxyXG4gKiBAcGFyYW0gdml0ZUVudlxyXG4gKi9cclxuZXhwb3J0IGNvbnN0IGNyZWF0ZVZpdGVQbHVnaW5zID0gKCk6IChQbHVnaW5PcHRpb24gfCBQbHVnaW5PcHRpb25bXSlbXSA9PiB7XHJcbiAgcmV0dXJuIFtcclxuICAgIHZ1ZSgpLFxyXG4gICAgLy8gdnVlIFx1NTNFRlx1NEVFNVx1NEY3Rlx1NzUyOCBqc3gvdHN4IFx1OEJFRFx1NkNENVxyXG4gICAgdnVlSnN4KCksXHJcbiAgICAvLyBlc0xpbnQgXHU2MkE1XHU5NTE5XHU0RkUxXHU2MDZGXHU2NjNFXHU3OTNBXHU1NzI4XHU2RDRGXHU4OUM4XHU1NjY4XHU3NTRDXHU5NzYyXHU0RTBBXHJcbiAgICBlc2xpbnRQbHVnaW4oKSxcclxuICAgIC8vIG5hbWUgXHU1M0VGXHU0RUU1XHU1MTk5XHU1NzI4IHNjcmlwdCBcdTY4MDdcdTdCN0VcdTRFMEFcclxuICAgIHZ1ZVNldHVwRXh0ZW5kKHt9KSxcclxuICAgIEF1dG9JbXBvcnQoe1xyXG4gICAgICBpbXBvcnRzOiBbXCJ2dWVcIiwgXCJ2dWUtcm91dGVyXCIsIFwicGluaWFcIl0sIC8vIFx1ODFFQVx1NTJBOFx1NUJGQ1x1NTE2NXZ1ZVx1MzAwMXZ1ZS1yb3V0ZXJcdTMwMDFwaW5pYVx1NzZGOFx1NTE3M0FQSVxyXG4gICAgICBkdHM6IFwic3JjL2F1dG8taW1wb3J0LmQudHNcIiAvLyBcdTc1MUZcdTYyMTAgYGF1dG8taW1wb3J0LmQudHNgIFx1NTE2OFx1NUM0MFx1NThGMFx1NjYwRVxyXG4gICAgfSksXHJcbiAgICAvLyBcdTkxNERcdTdGNkVxaWFua3VuXHJcbiAgICBxaWFua3VuKGAke3BhY2tOYW1lfWAsIHtcclxuICAgICAgdXNlRGV2TW9kZTogdHJ1ZVxyXG4gICAgfSksXHJcbiAgICAvLyBcdTUyMUJcdTVFRkFcdTYyNTNcdTUzMDVcdTUzOEJcdTdGMjlcdTkxNERcdTdGNkVcclxuICAgIHZpdGVDb21wcmVzc2lvbih7XHJcbiAgICAgIHZlcmJvc2U6IHRydWUsXHJcbiAgICAgIGRpc2FibGU6IGZhbHNlLCAvLyBcdTRFMERcdTc5ODFcdTc1MjhcdTUzOEJcdTdGMjlcclxuICAgICAgZGVsZXRlT3JpZ2luRmlsZTogZmFsc2UsIC8vIFx1NTM4Qlx1N0YyOVx1NTQwRVx1NjYyRlx1NTQyNlx1NTIyMFx1OTY2NFx1NTM5Rlx1NjU4N1x1NEVGNlxyXG4gICAgICB0aHJlc2hvbGQ6IDEwMjQwLCAvLyBcdTUzOEJcdTdGMjlcdTUyNERcdTY3MDBcdTVDMEZcdTY1ODdcdTRFRjZcdTU5MjdcdTVDMEZcclxuICAgICAgYWxnb3JpdGhtOiBcImd6aXBcIiwgLy8gXHU1MzhCXHU3RjI5XHU3Qjk3XHU2Q0Q1XHJcbiAgICAgIGV4dDogXCIuZ3pcIiAvLyBcdTY1ODdcdTRFRjZcdTdDN0JcdTU3OEJcclxuICAgIH0pLFxyXG4gICAgLy8gXHU4OUUzXHU1MUIzXHU5QUQ4XHU1RkI3XHU1NzMwXHU1NkZFLS0tXHU2MjdFXHU0RTBEXHU1MjMwXHU1NDBEXHU3OUYwXHUyMDFDQU1hcFx1MjAxRFxyXG4gICAgcmVzb2x2ZUV4dGVybmFsc1BsdWdpbih7XHJcbiAgICAgIEFNYXA6IFwiQU1hcFwiXHJcbiAgICB9KSxcclxuICAgIC8vIFx1NkNFOFx1NTE2NVx1NTNEOFx1OTFDRlx1NTIzMCBodG1sIFx1NjU4N1x1NEVGNlxyXG4gICAgY3JlYXRlSHRtbFBsdWdpbih7XHJcbiAgICAgIGluamVjdDoge1xyXG4gICAgICAgIGRhdGE6IHsgdGl0bGU6IFwiV29jd2luLUFkbWluXCIgfVxyXG4gICAgICB9XHJcbiAgICB9KVxyXG4gICAgLy8gdmlzdWFsaXplcih7XHJcbiAgICAvLyAgIG9wZW46IHRydWUsIC8vXHU2Q0U4XHU2MTBGXHU4RkQ5XHU5MUNDXHU4OTgxXHU4QkJFXHU3RjZFXHU0RTNBdHJ1ZVx1RkYwQ1x1NTQyNlx1NTIxOVx1NjVFMFx1NjU0OFxyXG4gICAgLy8gICBnemlwU2l6ZTogdHJ1ZSxcclxuICAgIC8vICAgYnJvdGxpU2l6ZTogdHJ1ZVxyXG4gICAgLy8gfSlcclxuICBdO1xyXG59O1xyXG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQUNFLE1BQVE7QUFBQSxNQUNSLFNBQVc7QUFBQSxNQUNYLFNBQVc7QUFBQSxNQUNYLGFBQWU7QUFBQSxNQUNmLFFBQVU7QUFBQSxNQUNWLE1BQVE7QUFBQSxNQUNSLFNBQVc7QUFBQSxRQUNULE9BQVM7QUFBQSxRQUNULEtBQU87QUFBQSxRQUNQLGNBQWM7QUFBQSxRQUNkLGNBQWM7QUFBQSxRQUNkLEtBQU87QUFBQSxRQUNQLEtBQU87QUFBQSxRQUNQLE1BQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLFFBQ2pCLFFBQVU7QUFBQSxRQUNWLFNBQVc7QUFBQSxNQUNiO0FBQUEsTUFDQSxjQUFnQjtBQUFBLFFBQ2QsMkJBQTJCO0FBQUEsUUFDM0IsZ0JBQWdCO0FBQUEsUUFDaEIsc0JBQXNCO0FBQUEsUUFDdEIsOEJBQThCO0FBQUEsUUFDOUIsZUFBZTtBQUFBLFFBQ2YsT0FBUztBQUFBLFFBQ1QsT0FBUztBQUFBLFFBQ1QsYUFBYTtBQUFBLFFBQ2IsMkJBQTJCO0FBQUEsUUFDM0IsZ0JBQWdCO0FBQUEsUUFDaEIsYUFBYTtBQUFBLFFBQ2IsVUFBVTtBQUFBLFFBQ1YsUUFBVTtBQUFBLFFBQ1YsUUFBVTtBQUFBLFFBQ1YsTUFBUTtBQUFBLFFBQ1IsUUFBVTtBQUFBLFFBQ1YsV0FBYTtBQUFBLFFBQ2IsT0FBUztBQUFBLFFBQ1QsK0JBQStCO0FBQUEsUUFDL0IsWUFBWTtBQUFBLFFBQ1osSUFBTTtBQUFBLFFBQ04saUJBQWlCO0FBQUEsUUFDakIsWUFBYztBQUFBLFFBQ2QsWUFBYztBQUFBLFFBQ2QsS0FBTztBQUFBLFFBQ1AsWUFBWTtBQUFBLFFBQ1osY0FBYztBQUFBLFFBQ2QsY0FBZ0I7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsaUJBQW1CO0FBQUEsUUFDakIsbUJBQW1CO0FBQUEsUUFDbkIsbUNBQW1DO0FBQUEsUUFDbkMsb0JBQW9CO0FBQUEsUUFDcEIsaUJBQWlCO0FBQUEsUUFDakIsb0JBQW9CO0FBQUEsUUFDcEIsYUFBYTtBQUFBLFFBQ2IscUJBQXFCO0FBQUEsUUFDckIsb0NBQW9DO0FBQUEsUUFDcEMsNkJBQTZCO0FBQUEsUUFDN0Isc0JBQXNCO0FBQUEsUUFDdEIsMEJBQTBCO0FBQUEsUUFDMUIsY0FBZ0I7QUFBQSxRQUNoQixhQUFhO0FBQUEsUUFDYixVQUFVO0FBQUEsUUFDVixLQUFPO0FBQUEsUUFDUCxRQUFVO0FBQUEsUUFDViwwQkFBMEI7QUFBQSxRQUMxQiwwQkFBMEI7QUFBQSxRQUMxQixxQkFBcUI7QUFBQSxRQUNyQixPQUFTO0FBQUEsUUFDVCxhQUFhO0FBQUEsUUFDYixXQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsUUFDZixTQUFXO0FBQUEsUUFDWCxnQkFBZ0I7QUFBQSxRQUNoQixVQUFZO0FBQUEsUUFDWiw0QkFBNEI7QUFBQSxRQUM1QixNQUFRO0FBQUEsUUFDUixvQkFBb0I7QUFBQSxRQUNwQixXQUFhO0FBQUEsUUFDYix5QkFBeUI7QUFBQSxRQUN6Qiw2QkFBNkI7QUFBQSxRQUM3QixpQ0FBaUM7QUFBQSxRQUNqQyxxQ0FBcUM7QUFBQSxRQUNyQyxvQ0FBb0M7QUFBQSxRQUNwQyw2QkFBNkI7QUFBQSxRQUM3QixrQ0FBa0M7QUFBQSxRQUNsQyx3QkFBd0I7QUFBQSxRQUN4QiwyQkFBMkI7QUFBQSxRQUMzQixrQ0FBa0M7QUFBQSxRQUNsQyxNQUFRO0FBQUEsUUFDUiwyQkFBMkI7QUFBQSxRQUMzQixzQkFBc0I7QUFBQSxRQUN0QixvQkFBb0I7QUFBQSxRQUNwQix1QkFBdUI7QUFBQSxRQUN2QixpQ0FBaUM7QUFBQSxRQUNqQyxnQ0FBZ0M7QUFBQSxRQUNoQyxXQUFXO0FBQUEsTUFDYjtBQUFBLElBQ0Y7QUFBQTtBQUFBOzs7QUNuR3VQLFNBQVMsY0FBYyxlQUFzQztBQUNwVCxTQUFTLGVBQWU7OztBQ1N4QixTQUFTLHdCQUF3QjtBQUNqQyxPQUFPLFNBQVM7QUFDaEIsT0FBTyxZQUFZO0FBQ25CLE9BQU8sa0JBQWtCO0FBQ3pCLE9BQU8scUJBQXFCO0FBQzVCLE9BQU8sb0JBQW9CO0FBQzNCLE9BQU8sZ0JBQWdCO0FBQ3ZCLE9BQU8sNEJBQTRCO0FBR25DLE9BQU8sYUFBYTtBQUVwQixJQUFNLFdBQVcsa0JBQXNCO0FBTWhDLElBQU0sb0JBQW9CLE1BQXlDO0FBQ3hFLFNBQU87QUFBQSxJQUNMLElBQUk7QUFBQTtBQUFBLElBRUosT0FBTztBQUFBO0FBQUEsSUFFUCxhQUFhO0FBQUE7QUFBQSxJQUViLGVBQWUsQ0FBQyxDQUFDO0FBQUEsSUFDakIsV0FBVztBQUFBLE1BQ1QsU0FBUyxDQUFDLE9BQU8sY0FBYyxPQUFPO0FBQUE7QUFBQSxNQUN0QyxLQUFLO0FBQUE7QUFBQSxJQUNQLENBQUM7QUFBQTtBQUFBLElBRUQsUUFBUSxHQUFHLFFBQVEsSUFBSTtBQUFBLE1BQ3JCLFlBQVk7QUFBQSxJQUNkLENBQUM7QUFBQTtBQUFBLElBRUQsZ0JBQWdCO0FBQUEsTUFDZCxTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUE7QUFBQSxNQUNULGtCQUFrQjtBQUFBO0FBQUEsTUFDbEIsV0FBVztBQUFBO0FBQUEsTUFDWCxXQUFXO0FBQUE7QUFBQSxNQUNYLEtBQUs7QUFBQTtBQUFBLElBQ1AsQ0FBQztBQUFBO0FBQUEsSUFFRCx1QkFBdUI7QUFBQSxNQUNyQixNQUFNO0FBQUEsSUFDUixDQUFDO0FBQUE7QUFBQSxJQUVELGlCQUFpQjtBQUFBLE1BQ2YsUUFBUTtBQUFBLFFBQ04sTUFBTSxFQUFFLE9BQU8sZUFBZTtBQUFBLE1BQ2hDO0FBQUEsSUFDRixDQUFDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBTUg7QUFDRjs7O0FEaEVBLHFCQUFnQjtBQUZoQixPQUFPLGtCQUFrQjtBQUd6QixPQUFPLFdBQVc7QUFQbEIsSUFBTSxtQ0FBbUM7QUFVekMsSUFBTSxFQUFFLGNBQWMsaUJBQWlCLE1BQU0sUUFBUSxJQUFJLGVBQUFBO0FBQ3pELElBQU0sZUFBZTtBQUFBLEVBQ25CLEtBQUssRUFBRSxjQUFjLGlCQUFpQixNQUFNLFFBQVE7QUFBQSxFQUNwRCxlQUFlLE1BQU0sRUFBRSxPQUFPLHFCQUFxQjtBQUNyRDtBQUVBLElBQU8sc0JBQVEsYUFBYSxDQUFDLEVBQUUsS0FBSyxNQUE2QjtBQUMvRCxRQUFNLE9BQU8sUUFBUSxJQUFJO0FBQ3pCLFFBQU0sTUFBTSxRQUFRLE1BQU0sSUFBSTtBQUM5QixNQUFJLFdBQVc7QUFFZixhQUFXLElBQUk7QUFDZixTQUFPO0FBQUEsSUFDTCxNQUFNLElBQUksY0FBYyxlQUFlLE9BQU87QUFBQSxJQUM5QztBQUFBO0FBQUE7QUFBQTtBQUFBLElBSUEsU0FBUztBQUFBLE1BQ1AsT0FBTztBQUFBLFFBQ0wsS0FBSyxRQUFRLGtDQUFXLE9BQU87QUFBQSxRQUMvQixZQUFZO0FBQUEsTUFDZDtBQUFBLE1BQ0EsWUFBWSxDQUFDLE9BQU8sT0FBTyxRQUFRLFFBQVEsU0FBUyxRQUFRLE1BQU07QUFBQSxJQUNwRTtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sY0FBYyxLQUFLLFVBQVUsWUFBWTtBQUFBLElBQzNDO0FBQUEsSUFDQSxLQUFLO0FBQUEsTUFDSCxxQkFBcUI7QUFBQSxRQUNuQixNQUFNO0FBQUEsVUFDSixLQUFLO0FBQUE7QUFBQSxVQUNMLHFCQUFxQixDQUFDLGlCQUFpQixRQUFRO0FBQUEsVUFDL0MsZ0JBQWdCO0FBQUEsUUFDbEI7QUFBQSxNQUNGO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxTQUFTO0FBQUEsVUFDUCxhQUFhO0FBQUEsWUFDWCxzQkFBc0IsQ0FBQyxlQUFlLFdBQVcsZUFBZSxXQUFXLFNBQVM7QUFBQSxVQUN0RixDQUFDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxRQVdIO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLFNBQVM7QUFBQSxRQUNQLCtCQUErQjtBQUFBLE1BQ2pDO0FBQUEsTUFDQSxNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsUUFDTCxjQUFjO0FBQUE7QUFBQSxVQUVaLFFBQVE7QUFBQSxVQUNSLGNBQWM7QUFBQTtBQUFBLFFBRWhCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFFBTUEsU0FBUztBQUFBLFVBQ1AsUUFBUTtBQUFBO0FBQUEsVUFDUixjQUFjO0FBQUEsVUFDZCxTQUFTLFVBQVEsS0FBSyxRQUFRLFdBQVcsRUFBRTtBQUFBLFFBQzdDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFNBQVMsa0JBQWtCO0FBQUEsSUFDM0IsT0FBTztBQUFBLE1BQ0wsV0FBVztBQUFBLE1BQ1gsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBO0FBQUE7QUFBQSxNQUVSLGVBQWU7QUFBQSxRQUNiLFVBQVU7QUFBQTtBQUFBLFVBRVIsY0FBYztBQUFBO0FBQUEsVUFDZCxlQUFlO0FBQUE7QUFBQTtBQUFBLFFBRWpCO0FBQUEsUUFDQSxRQUFRO0FBQUE7QUFBQSxVQUVOLFVBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRjtBQUFBLE1BQ0Esc0JBQXNCO0FBQUE7QUFBQTtBQUFBLE1BRXRCLHVCQUF1QjtBQUFBLE1BQ3ZCLGVBQWU7QUFBQSxRQUNiLFFBQVE7QUFBQTtBQUFBLFVBRU4sYUFBYSxJQUFJO0FBcEgzQjtBQXFIWSxnQkFBSSxHQUFHLFNBQVMsY0FBYyxHQUFHO0FBQy9CLHNCQUFPLFFBQUcsU0FBUyxFQUFFLE1BQU0sZUFBZSxFQUFFLENBQUMsRUFBRSxNQUFNLEdBQUcsRUFBRSxDQUFDLE1BQXBELG1CQUF1RDtBQUFBLFlBQ2hFO0FBQUEsVUFDRjtBQUFBO0FBQUEsVUFFQSxnQkFBZ0IsZUFBYTtBQUMzQixrQkFBTSxpQkFBaUIsVUFBVSxpQkFBaUIsVUFBVSxlQUFlLE1BQU0sR0FBRyxJQUFJLENBQUM7QUFDekYsa0JBQU1DLFlBQVcsZUFBZSxlQUFlLFNBQVMsQ0FBQyxLQUFLO0FBQzlELG1CQUFPLE1BQU1BLFNBQVE7QUFBQSxVQUN2QjtBQUFBLFVBQ0EsZ0JBQWdCO0FBQUEsVUFDaEIsZ0JBQWdCO0FBQUEsUUFDbEI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJwa2ciLCAiZmlsZU5hbWUiXQp9Cg==
