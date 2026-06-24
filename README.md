# 字有来处 · 中国成语历史地图

把成语重新放回它诞生的时间与地点：通过朝代时间轴、历史地图、搜索和典故卡片探索中国成语。

当前包含 30,895 条带拼音、释义和出处的开放成语索引，以及 110 条带人物、典故和真实经纬度的地理考证条目。无法可靠考证地点的成语会明确标为“地理待考”，并以稳定散点方式展示在中国境内。索引在用户搜索时按需加载。

## 技术栈

- Vue 3.5.17：组合式 API 单页应用
- TypeScript 5.8.3：类型安全的数据模型
- Vite 7.0.0：开发服务器与生产构建
- Vitest 3.2.4 + Vue Test Utils 2.4.6：单元与组件测试
- 原生 SVG + CSS：零地图密钥、零运行时地图依赖
- Three.js 0.178.0：可拖拽三维世界地球
- chinese-idiom-chengyu 1.1.0：MIT 许可的成语名称与拼音索引源

## 环境要求

- Node.js 20.19+ 或 22.12+
- npm 10+
- Windows PowerShell 5.1+（仅初始化脚本需要；其他系统可直接使用 npm 命令）

## 快速开始

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\init.ps1
npm run dev
```

也可手动运行：

```bash
npm install
npm run test
npm run dev
```

生产构建使用 `npm run build`，本地预览使用 `npm run preview`。当前数据以内置 TypeScript 文件提供，不需要数据库初始化。

## 分层目录

```text
idiom-history-map/
├─ scripts/                 # 初始化与运维脚本
│  └─ init.ps1
├─ src/
│  ├─ components/          # 地图、时间轴、详情展示组件
│  ├─ composables/         # 搜索筛选等可复用业务状态
│  ├─ data/                # 可独立替换的成语数据层
│  ├─ styles/              # 全局视觉与响应式样式
│  ├─ types/               # 领域类型定义
│  ├─ App.vue              # 页面编排层
│  └─ main.ts              # 应用入口
├─ tests/                  # 单元测试与组件测试
├─ .env.example            # 环境变量模板
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

## 数据扩展

在 `src/data/idioms.ts` 中按 `Idiom` 类型添加条目即可。地图坐标使用相对于地图容器的百分比 `x/y`，便于快速人工校准。后续若接入后端，只需把数据层替换为 API 请求，展示组件无需重写。

运行 `node scripts/import-open-idioms.mjs` 可从已安装的开放数据包重新生成 `src/data/idiom-index.json`。第三方许可见 `THIRD_PARTY_NOTICES.md`。
