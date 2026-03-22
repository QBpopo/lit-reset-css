[Lit]: <https://lit.dev/> "Lit"
[English]: <README.md> "English"

# lit-reset-css

[English] | 简体中文

我们在使用 [Lit] 构建 Web Components 时，通常希望在所有隔离的 Shadow DOM 中拥有一致的基础样式（真·全局 CSS）

`lit-reset-css` 是一种方法论，也是一次实践，它提供了一个扩展的 `LitElement` 基类，自动为每个继承它的组件注入 CSS 重置（Reset CSS）样式

> 原理是拦截了 Lit 原本 `LitElement` 基类的初始化生命周期，从而将重置样式与组件自身的样式无缝结合

## 使用方法

我们在使用 Lit 构建 Web Components 时，通常会导入它的 `LitElement`：

```ts
import { LitElement } from "lit";
```

`lit-reset-css` 的理念是最小变更原则，只需更改此行，便能实现无痛迁移：

```ts
- import { LitElement } from "lit";
+ import { LitElement } from "./lib.ts";
```

## 运行示例

该项目包含一个示例文件 (`compare-example.ts`)，对比了两个结构完全相同的组件

在本地运行查看：

```sh
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

## 许可证

本项目采取 Apache License 2.0 或 MIT 双重授权，您可以任选其一

除非您另有明确声明，否则根据 Apache-2.0 协议中的定义，由您有意有意提交到本项目的任何贡献，均应按上述方式进行双重授权，且不附加任何额外的条款或条件。
