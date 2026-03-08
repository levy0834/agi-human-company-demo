# AGENTS.md（Project Level）

## 项目目标

本仓库用于《最后的人类公司》H5 游戏原型。重点是快速验证玩法闭环，不追求重框架。

## 技术栈

- Vite
- TypeScript
- 原生 DOM UI（无前端框架）

## 分层约束

- `src/core` 只放纯逻辑：不可依赖 DOM、`window`、`localStorage`。
- `src/content` 只放静态内容数据：不可写业务流程。
- `src/platform` 负责平台能力封装：浏览器实现 + 微信小游戏占位接口。
- `src/ui` 负责展示与交互：调用 `core`，不直接改动游戏规则。

## 开发命令

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
```

## 代码约定

- 保持 TypeScript `strict` 可通过。
- 规则改动优先在 `core/engine.ts` 完成，并同步更新 README 玩法说明。
- 新增内容优先在 `src/content/*` 扩展，避免硬编码到 UI。
- 平台差异统一落在 `src/platform`，避免污染核心逻辑。

## 发布建议

- 若部署 GitHub Pages，注意 `vite.config.ts` 的 `base` 与仓库名一致。
- 如需接微信小游戏，先实现 `src/platform/wechat.ts` 的真实 API 适配，再接入 UI 初始化流程。
