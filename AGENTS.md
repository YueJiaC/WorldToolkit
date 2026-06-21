# WorldToolkit 项目说明

## 项目定位
WorldToolkit 是一个基于 `uni-app + Vue 3 + Vite + TypeScript` 的多端应用，当前重点功能是“短视频/平台链接文案提取”。项目同时面向 `H5` 和 `mp-weixin` 构建。

## 目录概览

- `src/main.ts`：应用入口，挂载全局样式。
- `src/App.vue`：根组件，目前仅保留空壳。
- `src/pages.json`：页面路由与页面级样式配置。
- `src/manifest.json`：应用元信息与各端配置。
- `src/styles/global.scss`：全局基础样式。
- `src/utils/extract.ts`：提取结果、本地历史、复制能力等核心工具。
- `src/pages/index/`：首页，承载底部 Tab 与功能入口。
- `src/pages/copy-extract/`：文案提取页，核心业务页面。
- `src/pages/extract-result/`：提取结果页。
- `src/pages/extract-history/`：提取历史页。
- `dist/`：构建产物，不作为手工编辑目标。

## 页面结构

### 首页

- 首页采用底部双 Tab：`首页` / `我的`。
- `首页` 当前只提供一个入口：`短视频链接`。
- `我的` 页包含会员权益、历史入口和反馈入口，很多按钮目前只是占位提示。

### 文案提取页

- 页面路由：`/pages/copy-extract/index`
- 核心输入：粘贴短视频链接文本。
- 支持选择识别语言。
- 校验规则：
  - 需要能从输入中解析出 `http/https` 链接。
  - 仅接受指定平台域名。
- 提取方式：
  - 通过 `POST http://106.55.22.13/api/extract`
  - 请求体包含 `sourceUrl` 和 `language`
- 成功后会：
  - 格式化文本
  - 写入本地历史
  - 写入当前结果
  - 跳转到结果页

### 结果页

- 页面路由：`/pages/extract-result/index`
- 从本地存储读取当前提取结果。
- 提供“复制结果内容”等操作。
- 其他能力目前多为占位。

### 历史页

- 页面路由：`/pages/extract-history/index`
- 读取最近 7 天的提取记录。
- 支持复制单条结果。
- 记录按时间倒序展示。

## 核心数据与存储

- 历史记录 key：`WT_EXTRACT_HISTORY`
- 当前结果 key：`WT_CURRENT_EXTRACT_RESULT`
- 历史保留规则：只保留最近 7 天的数据。
- `src/utils/extract.ts` 负责：
  - 历史读写
  - 当前结果读写
  - 文本格式化
  - 剪贴板复制

## 当前支持的平台

代码里明确识别的域名包括：

- `douyin.com`
- `iesdouyin.com`
- `kuaishou.com`
- `gifshow.com`
- `ixigua.com`
- `xigua.com`
- `xiaohongshu.com`
- `xhslink.com`
- `toutiao.com`
- `bilibili.com`
- `b23.tv`

## 构建与运行

`package.json` 里只有这些脚本：

- `npm run dev:h5`
- `npm run build:h5`
- `npm run dev:mp-weixin`
- `npm run build:mp-weixin`

## 代码习惯

- 默认使用 `TypeScript`。
- 样式以 `SCSS` 为主。
- 组件和页面使用 `uni-app` 的 `view/text/button/textarea/scroll-view` 等跨端标签。
- 本地状态主要用 Vue `ref` / `computed`。

## 修改前先确认的点

- 不要把 `dist/` 当作源码改。
- 提取接口地址目前是硬编码的，改动前先确认后端约定。
- 历史和当前结果都依赖本地存储，改数据结构要同时兼容读写逻辑。
- 页面里很多文案在源码中呈现为乱码样式，像是编码或导出问题；如果要继续维护，优先统一检查这些字符串再做大改。

## 验证建议

- 改完页面或提取逻辑后，优先跑对应端的构建命令。
- 如果动到历史、复制、结果展示，重点检查：
  - 路由跳转是否正常
  - 本地存储是否可读
  - 剪贴板复制是否在 H5 和小程序都可用
  - 提取失败时的提示是否清晰

