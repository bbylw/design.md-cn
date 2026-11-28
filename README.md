# DESIGN.md

一种用于向编码智能体描述视觉识别的格式规范。DESIGN.md 为智能体提供了一个持久化、结构化的设计系统理解。

## 格式

DESIGN.md 文件将机器可读的设计令牌（YAML 前置事项或穿插的 YAML 代码块）与人类可读的设计原理（Markdown 正文）相结合。令牌为智能体提供精确值，正文告诉它们这些值为什么存在以及如何应用。

```md
---
name: Heritage
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
  neutral: "#F7F5F2"
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 3rem
  body-md:
    fontFamily: Public Sans
    fontSize: 1rem
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 0.75rem
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
---

## 概述

建筑极简主义与新闻庄重感相结合。UI 唤起一种高级哑光质感——如同高端大报或当代画廊。

## 颜色

调色板以高对比度中性色和单一强调色为根基。

- **主色 (#1A1C1E):** 深墨色，用于标题和核心文本。
- **次色 (#6C7278):** 精致石板灰，用于边框、说明文字、元数据。
- **第三色 (#B8422E):** "波士顿陶土"——交互的唯一驱动色。
- **中性色 (#F7F5F2):** 温暖石灰岩底色，比纯白色更柔和。
```

阅读此文件的智能体将生成一个 UI：使用 Public Sans 字体的深墨色标题、温暖石灰岩背景和波士顿陶土行动号召按钮。

## 快速开始

验证 DESIGN.md 是否符合规范，捕获损坏的令牌引用，检查 WCAG 对比度比率，并以结构化 JSON 形式展示发现结果——所有这些都是智能体可以执行的操作。

```bash
npx @google/design.md lint DESIGN.md
```

```json
{
  "findings": [
    {
      "severity": "warning",
      "path": "components.button-primary",
      "message": "textColor (#ffffff) on backgroundColor (#1A1C1E) has contrast ratio 15.42:1 — passes WCAG AA."
    }
  ],
  "summary": { "errors": 0, "warnings": 1, "infos": 1 }
}
```

比较两个版本的设计系统，以检测令牌级别和正文回归：

```bash
npx @google/design.md diff DESIGN.md DESIGN-v2.md
```

```json
{
  "tokens": {
    "colors": { "added": ["accent"], "removed": [], "modified": ["tertiary"] },
    "typography": { "added": [], "removed": [], "modified": [] },
    "rounded": { "added": [], "removed": [], "modified": [] },
    "spacing": { "added": [], "removed": [], "modified": [] },
    "components": { "added": [], "removed": [], "modified": [] }
  },
  "findings": {
    "before": { "errors": 0, "warnings": 1, "infos": 1 },
    "after": { "errors": 0, "warnings": 1, "infos": 1 },
    "delta": { "errors": 0, "warnings": 0 }
  },
  "regression": false
}
```

## 规范

完整的 DESIGN.md 规范位于 [`docs/spec.md`](docs/spec.md)。以下是精简参考。

### 文件结构

DESIGN.md 文件有两层：

1. **YAML 设计令牌** — 机器可读的设计令牌，由文件顶部的 `---` 围栏分隔，也可以作为围栏式 YAML 代码块穿插在每个 `##` 章节中。
2. **Markdown 正文** — 人类可读的设计原理，按 `##` 章节组织。

令牌是规范值。正文提供如何应用它们的上下文。

### 令牌模式

```yaml
version: <string>          # 可选，当前: "alpha"
name: <string>
description: <string>      # 可选
omitted: <string[] | OmittedSection[]> # 可选，有意省略的章节列表
colors:
  <token-name>: <Color>
  <group-name>:            # 可选嵌套分组
    <token-name>: <Color>
typography:
  <token-name>: <Typography>
  <group-name>:            # 可选嵌套分组
    <token-name>: <Typography>
rounded:
  <scale-level>: <Dimension>
  <group-name>:            # 可选嵌套分组
    <scale-level>: <Dimension>
spacing:
  <scale-level>: <Dimension | number>
  <group-name>:            # 可选嵌套分组
    <scale-level>: <Dimension | number>
motion:
  <token-name>: <Motion>
components:
  <component-name>:
    <token-name>: <string | token reference>
```

### 令牌类型

| 类型     | 格式                                                                                                              | 示例                                                    |
| :------- | :---------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------ |
| 颜色     | 任意 CSS 颜色（十六进制、`rgb()`、`oklch()`、命名颜色等）                                                         | `"#1A1C1E"`, `"oklch(62% 0.18 250)"`                    |
| 尺寸     | 数字 + 单位 (`px`, `em`, `rem`)                                                                                   | `48px`, `-0.02em`                                       |
| 时长     | 数字 + `ms`                                                                                                       | `100ms`, `250ms`                                        |
| 令牌引用 | `{path.to.token}`                                                                                                 | `{colors.primary}`, `{colors.light.surface}`            |
| 排版     | 包含 `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation` 的对象 | 见上方示例                                              |
| 动效     | 包含 `duration`, `delay`, `timingFunction` 的对象                                                                 | `duration: 100ms`, `timingFunction: ease-out`           |

### 章节顺序

章节使用 `##` 标题。它们可以省略，但存在的章节必须按此顺序出现：

| #    | 章节           | 别名                   |
| :--- | :------------- | :--------------------- |
| 1    | 概述           | 品牌与风格             |
| 2    | 颜色           |                        |
| 3    | 排版           |                        |
| 4    | 布局           | 布局与间距             |
| 5    | 高度与深度     | 高度                   |
| 6    | 形状           |                        |
| 7    | 动效与微交互   | 动效与微交互、动效     |
| 8    | 语气与内容策略 |                        |
| 9    | 组件           |                        |
| 10   | 注意事项       |                        |

### 组件令牌

组件将名称映射到一组子令牌属性：

```yaml
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.tertiary-container}"
```

有效的组件属性：`backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`。

变体（悬停、激活、按下）以单独的组件条目表示，使用相关的键名。

组件章节可以使用外部引用（行内代码段中的 `@<path>[#<fragment>]`）指向组件套件的进一步说明，例如 HTML 中的组件模板或 JSX 中的组件源代码：

```markdown
## 组件

- **按钮** → `@components/button.html` — `button-primary`, `button-secondary`, `button-tertiary`, `button-icon`
- **卡片** → `@components/card.html` — `card-elevated`, `card-outlined`
```

### 未知内容的消费者行为

| 场景                                 | 行为                                       |
| :----------------------------------- | :----------------------------------------- |
| 未知章节标题                         | 保留；不报错                               |
| 未知颜色令牌名称                     | 如果值有效则接受                           |
| 未知排版令牌名称                     | 作为有效排版接受                           |
| 未知动效令牌名称                     | 作为有效动效接受                           |
| 分组令牌子映射                       | 展平为点分隔的令牌路径                     |
| 扁平与分组令牌名称冲突               | 错误；拒绝冲突的令牌                       |
| 未知组件属性                         | 接受并警告                                 |
| 正文中的外部 `@` 引用                | 保留；按需解析所引用的文件                 |
| 不支持的文件类型的外部 `@` 引用片段  | 忽略片段并使用整个文件；不视为损坏         |
| 重复章节标题                         | 错误；拒绝文件                             |
| 重复顶层 YAML 键                     | 错误；拒绝文件                             |

## CLI 参考

### 安装

```bash
npm install @google/design.md
```

在 **Windows** 上，如果你的 shell 对 `@` 有特殊处理（PowerShell、部分终端），请给包名加上引号：

```bash
npm install "@google/design.md"
```

或直接运行（始终从公共 npm 注册表解析）：

```bash
npx @google/design.md lint DESIGN.md
```

在 **Windows/PowerShell** 上，这种直接写法可能没有输出（或会用你的 Markdown 编辑器打开 `DESIGN.md`），因为 `design.md` bin 名称中的 `.md` 后缀在命令解析时会与 Windows 的 Markdown 文件关联冲突。请改用不带点的 `designmd` 别名——用 `-p` 让 `npx` 指向该包，然后调用 `designmd`：

```bash
npx -p @google/design.md designmd lint DESIGN.md
```

`designmd` shim 解析到同一个入口点，在所有平台上行为一致。

#### `npm error ENOVERSIONS`（"No versions available for @google/design.md"）

CLI 以 [`@google/design.md` 发布在 npm 上](https://www.npmjs.com/package/@google/design.md)。`ENOVERSIONS` 几乎总是意味着 npm 没有查询公共注册表（`.npmrc` 中的自定义 `registry=`、尚未同步此包的企业镜像，或为 `@google` scope 配置错误的 `@google:registry`）。

检查你的有效注册表：

```bash
npm config get registry
```

从互联网正常安装时，它应该是 `https://registry.npmjs.org/`。修复配置后，如果缓存了过期的 404，请用 `npm cache clean --force` 重试。

所有命令都接受文件路径或 `-` 作为标准输入。输出默认为 JSON。

> **Windows 提示**：当直接从 `package.json` 脚本调用 CLI（而不是通过 `npx`）时，请使用 `designmd` 别名而不是 `design.md`。原始 bin 名称中的 `.md` 后缀会让 Windows 命令解析与 Markdown 文件的文件关联混淆。`designmd` shim 解析到同一个入口点，在所有平台上行为一致。
>
> ```jsonc
> // package.json
> {
>   "scripts": {
>     "design:lint": "designmd lint DESIGN.md"
>   }
> }
> ```

### `lint`

验证 DESIGN.md 文件的结构正确性。

```bash
npx @google/design.md lint DESIGN.md
npx @google/design.md lint --format json DESIGN.md
cat DESIGN.md | npx @google/design.md lint -
```

| 选项       | 类型     | 默认值 | 描述                                    |
| :--------- | :------- | :----- | :-------------------------------------- |
| `file`     | 位置参数 | 必需   | DESIGN.md 的路径（或 `-` 表示标准输入） |
| `--format` | `json`   | `json` | 输出格式                                |

如果发现错误，退出代码为 `1`，否则为 `0`。

### `diff`

比较两个 DESIGN.md 文件并报告令牌级别的更改。

```bash
npx @google/design.md diff DESIGN.md DESIGN-v2.md
```

| 选项       | 类型     | 默认值 | 描述                     |
| :--------- | :------- | :----- | :----------------------- |
| `before`   | 位置参数 | 必需   | "之前" 的 DESIGN.md 路径 |
| `after`    | 位置参数 | 必需   | "之后" 的 DESIGN.md 路径 |
| `--format` | `json`   | `json` | 输出格式                 |

如果检测到回归（"之后" 文件中有更多错误或警告），退出代码为 `1`。

### `export`

将 DESIGN.md 令牌导出为其他格式。

```bash
npx @google/design.md export --format json-tailwind DESIGN.md > tailwind.theme.json
npx @google/design.md export --format css-tailwind DESIGN.md > theme.css
npx @google/design.md export --format dtcg DESIGN.md > tokens.json
```

| 选项       | 类型                                                          | 默认值 | 描述                                    |
| :--------- | :------------------------------------------------------------ | :----- | :-------------------------------------- |
| `file`     | 位置参数                                                      | 必需   | DESIGN.md 的路径（或 `-` 表示标准输入） |
| `--format` | `json-tailwind` \| `css-tailwind` \| `tailwind` \| `dtcg`     | 必需   | 输出格式                                |

| 格式           | 输出   | 描述                                                       |
| :------------- | :----- | :--------------------------------------------------------- |
| `json-tailwind` | JSON   | Tailwind v3 `theme.extend` 配置对象                        |
| `css-tailwind`  | CSS    | Tailwind v4 `@theme { ... }` 块，包含 CSS 自定义属性       |
| `tailwind`      | JSON   | `json-tailwind` 的别名                                     |
| `dtcg`          | JSON   | W3C 设计令牌格式模块                                       |

成功的导出退出代码为 `0`（无论源文件中有任何 lint 发现——请运行 `lint` 来对此把关），`--format` 无效或发射器错误时为 `1`，输入文件无法读取时为 `2`。

### `spec`

输出 DESIGN.md 格式规范（可用于将规范上下文注入智能体提示）。

```bash
npx @google/design.md spec
npx @google/design.md spec --rules
npx @google/design.md spec --rules-only --format json
```

| 选项           | 类型                 | 默认值     | 描述                    |
| :------------- | :------------------- | :--------- | :---------------------- |
| `--rules`      | 布尔值               | `false`    | 附加活动 linting 规则表 |
| `--rules-only` | 布尔值               | `false`    | 仅输出 linting 规则表   |
| `--format`     | `markdown` \| `json` | `markdown` | 输出格式                |

## Linting 规则

Linter 针对解析后的 DESIGN.md 运行十一条规则。每条规则产生固定严重级别的发现结果。

| 规则                 | 严重级别 | 检查内容                                                                                               |
| :------------------- | :------- | :----------------------------------------------------------------------------------------------------- |
| `broken-ref`         | 错误     | 无法解析的令牌引用 (`{colors.primary}`)、未知的组件子令牌，以及损坏或越界的外部 `@` 引用               |
| `missing-primary`    | 警告     | 颜色已定义但不存在 `primary` 颜色 — 智能体将自动生成一个                                               |
| `contrast-ratio`     | 警告     | 组件 `backgroundColor`/`textColor` 对比度低于 WCAG AA 最低标准 (4.5:1)                                 |
| `orphaned-tokens`    | 警告     | 颜色令牌已定义但未被任何组件引用                                                                       |
| `token-summary`      | 信息     | 每个章节中定义的令牌数量摘要                                                                           |
| `missing-sections`   | 信息     | 当其他令牌存在时，可选章节（间距、圆角）缺失                                                           |
| `missing-typography` | 警告     | 颜色已定义但不存在排版令牌 — 智能体将使用默认字体                                                      |
| `section-order`      | 警告     | 章节出现在规范定义的规范顺序之外                                                                       |
| `unknown-key`        | 警告     | 顶层 YAML 键看起来像已知模式键的拼写错误（例如 `colours:` → `colors:`）；自定义扩展键保持静默          |
| `token-like-ignored` | 警告     | 未知顶层键的值看起来像令牌（例如十六进制颜色、字体族、尺寸），暗示它被丢弃或拼写错误                   |
| `omitted-rules`      | 信息     | 验证 `omitted` 配置映射中的未知或冗余章节                                                              |

### 程序化 API

Linter 也可作为库使用：

```typescript
import { lint } from '@google/design.md/linter';

const report = lint(markdownString);

console.log(report.findings);       // Finding[]
console.log(report.summary);        // { errors, warnings, info }
console.log(report.designSystem);   // Parsed DesignSystemState
```

## 设计令牌互操作性

DESIGN.md 令牌受 [W3C 设计令牌格式](https://www.designtokens.org/) 启发。`export` 命令将令牌转换为其他格式：

- **Tailwind v3 配置 (JSON)** — `npx @google/design.md export --format json-tailwind DESIGN.md` — 为 `tailwind.config.js` 输出 `theme.extend` JSON 对象。`--format tailwind` 是向后兼容的别名。
- **Tailwind v4 主题 (CSS)** — `npx @google/design.md export --format css-tailwind DESIGN.md` — 输出使用 Tailwind v4 CSS 变量命名空间（`--color-*`, `--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--font-weight-*`, `--radius-*`, `--spacing-*`）的 CSS `@theme { ... }` 块。
- **DTCG tokens.json** ([W3C 设计令牌格式模块](https://tr.designtokens.org/format/)) — `npx @google/design.md export --format dtcg DESIGN.md`

## 状态

DESIGN.md 格式当前版本为 `alpha`。规范、令牌模式和 CLI 正在积极开发中。随着格式成熟，预计会有变化。

## 免责声明

此项目不符合 [Google 开源软件漏洞奖励计划](https://bughunters.google.com/open-source-security) 的条件。

---

> 汉化自 [https://github.com/google-labs-code/design.md](https://github.com/google-labs-code/design.md)
