# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/2.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026.12.07

### Added

- 在 Netlify 配置构建 Config Inspector，现在可以在网站上查看规则详情。

### Changed

- **破坏性变更：** `promise()` 改为异步函数，返回 `Promise<FlatConfigItem[]>` 以动态加载 TypeScript、Vue、Tailwind CSS 和 Prettier 配置。直接导出 `promise()` 的 ESLint 配置可以继续使用，需要展开或操作配置数组时，请先 `await promise()`。
- 启用 `import-x/no-named-as-default`。
- 升级 `unicorn` 版本至 80，其推荐规则及配置可能改变检查结果。
- 放宽 JavaScript 规则：不再配置 `camelcase` 和 `curly`，关闭 `no-constant-condition`。
- 关闭 `@typescript-eslint/no-floating-promises`，不再强制启用 `@typescript-eslint/no-shadow`；`no-confusing-void-expression` 忽略返回 void 的函数。
- 关闭部分 Unicorn 规则，包括 `explicit-length-check`、`no-asterisk-prefix-in-documentation-comments`、`no-top-level-assignment-in-function` 和 `no-top-level-side-effects`，并调整数字属性及注释相关规则。
- 更新 `local-pkg` 等依赖

### Removed

- **破坏性变更：** 移除 React 规则及 `enable.react` 选项。需要 React 专用规则的项目需自行安装并配置插件。
- **破坏性变更：** 移除 SonarJS 规则。需要这些规则的项目需自行安装并配置。
- **破坏性变更：** 移除 Perfectionist 和 `enable.sort` 选项，默认启用 `simple-import-sort` 作为替代

### Fixed

- 修复 Prettier 配置名称被覆盖的问题。

[Unreleased]: https://github.com/Promise2679/eslint-config/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/Promise2679/eslint-config/compare/v1.2.0...v2.0.0
