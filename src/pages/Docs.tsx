import { useEffect, useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import "../styles/docs.css";

const introExample = `---
version: alpha
name: Daylight Prestige
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary-60}"
    textColor: "{colors.primary-20}"
    rounded: "{rounded.md}"
    padding: 12px
---`;

const schemaExample = `version: <string>          # 可选，当前版本: "alpha"
name: <string>
description: <string>      # 可选
colors:
  <token-name>: <Color>
typography:
  <token-name>: <Typography>
rounded:
  <scale-level>: <Dimension>
spacing:
  <scale-level>: <Dimension | number>
components:
  <component-name>:
    <token-name>: <string | token reference>`;

const referenceExample = `components:
  button-primary:
    backgroundColor: "{colors.primary-60}"
    textColor: "{colors.primary-20}"
    rounded: "{rounded.md}"`;

const tokenReferenceExample = `colors:
  primary-60: "#1A1C1E"
  primary-20: "#F7F5F2"

components:
  button-primary:
    backgroundColor: "{colors.primary-60}"
    textColor: "{colors.primary-20}"
    rounded: "{rounded.md}"`;

const sectionExamples = {
  overview: `## Overview

A calm, professional interface for a healthcare
scheduling platform. Accessibility-first design with
high contrast and generous touch targets.`,
  colors: `## Colors

The palette is rooted in high-contrast neutrals and a
single accent color.

- **Primary (#1A1C1E):** Deep ink for headlines and core text.
- **Secondary (#6C7278):** Sophisticated slate for borders, captions, metadata.
- **Tertiary (#B8422E):** The sole driver for interaction.
- **Neutral (#F7F5F2):** Warm limestone foundation.`,
  colorsTokens: `colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
  neutral: "#F7F5F2"`,
  typography: `## Typography

- **Headlines:** Public Sans Semi-Bold for an institutional voice.
- **Body:** Public Sans Regular at 16px for long-form readability.
- **Labels:** Space Grotesk for technical data and metadata.`,
  typographyTokens: `typography:
  h1:
    fontFamily: Public Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.1em`,
  layout: `## Layout

The layout follows a Fluid Grid model for mobile and a
Fixed-Max-Width Grid for desktop (max 1200px). A strict
8px spacing scale is used.`,
  layoutTokens: `spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  gutter: 24px
  margin: 32px`,
  elevation: `## Elevation & Depth

Depth is achieved through tonal layers rather than heavy
shadows. Background uses a soft off-white; primary content
sits on pure white cards.`,
  shapes: `## Shapes

All interactive elements use a minimal 4px corner radius.
Modern enough to feel current, rigid enough to feel engineered.`,
  shapesTokens: `rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px`,
  components: `## Components

- **Buttons:** Rounded (8px), primary uses brand blue fill,
  secondary uses outline
- **Inputs:** 1px border, surface-variant background, 12px padding
- **Cards:** No elevation, 1px outline border, 12px corner radius`,
  componentsTokens: `components:
  button-primary:
    backgroundColor: "{colors.primary-60}"
    textColor: "{colors.primary-20}"
    rounded: "{rounded.md}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary-70}"`,
  dos: `## Do's and Don'ts

- Do use the primary color only for the single most
  important action per screen
- Don't mix rounded and sharp corners in the same view
- Do maintain WCAG AA contrast ratios (4.5:1 for normal text)
- Don't use more than two font weights on a single screen`,
};

const navGroups = [
  {
    label: "开始",
    links: [{ id: "overview", label: "概览" }],
  },
  {
    label: "设计令牌",
    links: [
      { id: "tokens", label: "令牌前置事项" },
      { id: "schema", label: "模式" },
      { id: "token-types", label: "令牌类型" },
      { id: "typography-properties", label: "排版属性" },
      { id: "references", label: "令牌引用" },
    ],
  },
  {
    label: "章节",
    links: [
      { id: "section-order", label: "章节顺序" },
      { id: "section-overview", label: "概述" },
      { id: "section-colors", label: "颜色" },
      { id: "section-typography", label: "排版" },
      { id: "section-layout", label: "布局" },
      { id: "section-elevation", label: "高度与深度" },
      { id: "section-shapes", label: "形状" },
      { id: "section-components", label: "组件" },
      { id: "section-dos", label: "注意事项" },
    ],
  },
  {
    label: "扩展",
    links: [
      { id: "unknown", label: "未知内容" },
      { id: "recommended", label: "推荐令牌名" },
    ],
  },
];

const flatIds = navGroups.flatMap((group) => group.links.map((link) => link.id));

function useActiveSection() {
  const [active, setActive] = useState(flatIds[0]);

  useEffect(() => {
    const elements = flatIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return active;
}

function DocsNav({ active }: { active: string }) {
  return (
    <nav className="docs-nav" aria-label="规范目录">
      {navGroups.map((group) => (
        <div className="docs-nav__group" key={group.label}>
          <span className="docs-nav__label">{group.label}</span>
          <ul>
            {group.links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? "is-active" : undefined}
                  aria-current={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function PropertyTable() {
  const rows = [
    ["fontFamily", "string", "字体族名称"],
    ["fontSize", "Dimension", "字号"],
    ["fontWeight", "number", "数值字重（如 400、700）。YAML 中裸数字与带引号字符串等价"],
    ["lineHeight", "Dimension | number", "尺寸（如 24px）或无单位倍数（如 1.6），推荐无单位"],
    ["letterSpacing", "Dimension", "字距调整"],
    ["fontFeature", "string", "配置 font-feature-settings"],
    ["fontVariation", "string", "配置 font-variation-settings"],
  ];

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, type, description]) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
              </td>
              <td>{type}</td>
              <td>{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Docs() {
  const active = useActiveSection();

  return (
    <div className="page">
      <SiteHeader variant="docs" />
      <div className="docs-hero">
        <div className="container">
          <span className="eyebrow">Design.md Specification</span>
          <h1 className="display docs-hero__title">规范</h1>
          <p className="lede">DESIGN.md 格式的正式规范——令牌模式、章节结构与类型系统。</p>
          <div className="docs-hero__meta">
            <span>Version alpha</span>
            <span>Google Stitch 开放</span>
            <span>中文翻译与整理</span>
          </div>
        </div>
      </div>

      <div className="container docs-shell">
        <aside className="docs-sidebar">
          <div className="docs-sidebar__inner">
            <span className="mono-label docs-sidebar__title">本页目录</span>
            <DocsNav active={active} />
            <a
              className="docs-sidebar__source"
              href="https://stitch.google.com/docs/design-md/specification"
              target="_blank"
              rel="noreferrer"
            >
              查看英文原文 ↗
            </a>
          </div>
        </aside>

        <main className="docs-content">
          <details className="docs-mobile-nav">
            <summary>本页目录</summary>
            <DocsNav active={active} />
          </details>

          <section id="overview" className="doc-section">
            <span className="doc-section__index">00 — 概览</span>
            <h2>概览</h2>
            <p>
              DESIGN.md 文件有两层。<strong>YAML 前置事项</strong>
              承载机器可读的设计令牌——智能体用来维持一致性的精确值。<strong>Markdown 正文</strong>
              提供人类可读的设计原理，并按 <code>##</code>{" "}
              章节组织。正文可以使用描述性颜色名（例如“午夜森林绿”），与系统化的令牌名（例如{" "}
              <code>primary</code>）相对应。令牌是规范值；正文提供如何应用它们的语境。
            </p>
            <div className="callout">
              <span className="callout__label">设计原则</span>
              <p>
                规范是<strong>基础，而非处方</strong>
                。它为智能体、工具与团队提供共同基础，同时保留为领域特定需求扩展格式的自由。
              </p>
            </div>
          </section>

          <section id="tokens" className="doc-section">
            <span className="doc-section__index">01 — 设计令牌</span>
            <h2>设计令牌</h2>
            <p>
              DESIGN.md 以 YAML 前置事项嵌入设计令牌。前置块必须以恰好包含 <code>---</code>{" "}
              的一行开始，并以恰好包含 <code>---</code> 的一行结束。分隔符之间的 YAML
              内容遵循下方定义的模式。
            </p>
            <p>
              令牌系统受 <a href="https://www.designtokens.org/">W3C Design Token Format</a>{" "}
              启发，可方便地与 <code>tokens.json</code>、Figma variables 以及 Tailwind
              主题配置相互转换。
            </p>
            <CodeBlock code={introExample} file="DESIGN.md · front matter" />

            <h3 id="schema">模式</h3>
            <p>以下是前置事项中设计令牌的完整模式：</p>
            <CodeBlock code={schemaExample} file="schema" />
            <p>
              <code>&lt;scale-level&gt;</code> 表示尺寸或间距标度中的具名层级。常见名称包括{" "}
              <code>xs</code>、<code>sm</code>、<code>md</code>、<code>lg</code>、<code>xl</code> 与{" "}
              <code>full</code>
              。任何描述性字符串键都有效。
            </p>
          </section>

          <section id="token-types" className="doc-section">
            <span className="doc-section__index">02 — 类型系统</span>
            <h2>令牌类型</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>类型</th>
                    <th>格式</th>
                    <th>示例</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Color</strong>
                    </td>
                    <td>
                      <code>#</code> + 十六进制（sRGB）
                    </td>
                    <td>
                      <code>"#1A1C1E"</code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Dimension</strong>
                    </td>
                    <td>
                      数字 + 单位（<code>px</code>、<code>em</code>、<code>rem</code>）
                    </td>
                    <td>
                      <code>48px</code>、<code>-0.02em</code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Token Reference</strong>
                    </td>
                    <td>
                      <code>{"{path.to.token}"}</code>
                    </td>
                    <td>
                      <code>{"{colors.primary}"}</code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Typography</strong>
                    </td>
                    <td>复合对象</td>
                    <td>见下方属性</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 id="typography-properties">排版属性</h3>
            <PropertyTable />

            <h3 id="references">令牌引用</h3>
            <p>
              令牌引用由花括号包裹，内含指向 YAML
              树中另一个值的对象路径。对大多数令牌组，引用必须指向原始值（例如{" "}
              <code>{"{colors.primary-60}"}</code>），而不是组。在 <code>components</code>{" "}
              章节内，允许引用复合值（例如 <code>{"{typography.label-md}"}</code>）。
            </p>
            <div className="doc-split">
              <CodeBlock code={referenceExample} file="components" />
              <CodeBlock code={tokenReferenceExample} file="tokens + components" />
            </div>
          </section>

          <section id="sections" className="doc-section">
            <span className="doc-section__index">03 — 章节</span>
            <h2>章节</h2>
            <p>
              每个 DESIGN.md
              都遵循相同结构。与项目无关的章节可以省略，但存在的章节应按下列顺序出现。所有章节使用{" "}
              <code>##</code> 标题。可选的 <code>#</code> 标题可用于文档命名，但不会被解析为章节。
            </p>
            <p>
              章节结构刻意保持开放。规范章节提供共享词汇；设计系统可以在此之外添加领域专属章节。
            </p>

            <h3 id="section-order">章节顺序</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>章节</th>
                    <th>别名</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1", "Overview", "Brand & Style"],
                    ["2", "Colors", "—"],
                    ["3", "Typography", "—"],
                    ["4", "Layout", "Layout & Spacing"],
                    ["5", "Elevation & Depth", "Elevation"],
                    ["6", "Shapes", "—"],
                    ["7", "Components", "—"],
                    ["8", "Do's and Don'ts", "—"],
                  ].map(([n, section, alias]) => (
                    <tr key={n}>
                      <td>{n}</td>
                      <td>
                        <strong>{section}</strong>
                      </td>
                      <td>{alias}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="section-overview" className="doc-section doc-section--sub">
            <h2>概述</h2>
            <p>
              也称为 “Brand &amp; Style”。对产品外观与感觉的整体描述。它定义品牌性格、目标受众，以及
              UI
              应唤起的情绪反应——例如俏皮或专业、密集或宽松。当具体规则或令牌未定义时，它作为指导智能体高层风格决策的基础语境。
            </p>
            <CodeBlock code={sectionExamples.overview} file="overview" language="markdown" />
          </section>

          <section id="section-colors" className="doc-section doc-section--sub">
            <h2>颜色</h2>
            <p>
              定义设计系统的调色板。至少应定义 <code>primary</code>{" "}
              调色板。其他调色板可以自由命名；常见约定是 <code>primary</code>、
              <code>secondary</code>、<code>tertiary</code> 与 <code>neutral</code>。
            </p>
            <CodeBlock code={sectionExamples.colors} file="colors" language="markdown" />
            <p className="doc-meta">
              <strong>设计令牌：</strong> <code>map&lt;string, Color&gt;</code>
              ，将令牌名映射到十六进制颜色值。
            </p>
            <CodeBlock code={sectionExamples.colorsTokens} file="tokens" />
          </section>

          <section id="section-typography" className="doc-section doc-section--sub">
            <h2>排版</h2>
            <p>
              定义排版层级。大多数设计系统有 9–15
              个层级，每个层级都有语义角色（headline、body、label）与字号变体（small、medium、large）。
            </p>
            <CodeBlock code={sectionExamples.typography} file="typography" language="markdown" />
            <p className="doc-meta">
              <strong>设计令牌：</strong> <code>map&lt;string, Typography&gt;</code>
              ，将令牌名映射到排版属性。
            </p>
            <CodeBlock code={sectionExamples.typographyTokens} file="tokens" />
          </section>

          <section id="section-layout" className="doc-section doc-section--sub">
            <h2>布局</h2>
            <p>也称为 “Layout &amp; Spacing”。描述布局与间距策略——网格模型、间距尺度与容器原则。</p>
            <CodeBlock code={sectionExamples.layout} file="layout" language="markdown" />
            <p className="doc-meta">
              <strong>设计令牌：</strong> <code>map&lt;string, Dimension | number&gt;</code>
              ，将间距尺度标识映射到尺寸或无单位数字（例如列数或比例）。
            </p>
            <CodeBlock code={sectionExamples.layoutTokens} file="tokens" />
          </section>

          <section id="section-elevation" className="doc-section doc-section--sub">
            <h2>高度与深度</h2>
            <p>
              也称为
              “Elevation”。描述视觉层级如何传达。对使用阴影的设计，定义阴影属性；对扁平设计，则解释替代方法（边框、色调层、颜色对比）。
            </p>
            <CodeBlock code={sectionExamples.elevation} file="elevation" language="markdown" />
          </section>

          <section id="section-shapes" className="doc-section doc-section--sub">
            <h2>形状</h2>
            <p>描述视觉元素如何成形——圆角、边缘处理与整体的形状语言。</p>
            <CodeBlock code={sectionExamples.shapes} file="shapes" language="markdown" />
            <p className="doc-meta">
              <strong>设计令牌：</strong> <code>map&lt;string, Dimension&gt;</code>
              ，将尺度层级映射到圆角值。
            </p>
            <CodeBlock code={sectionExamples.shapesTokens} file="tokens" />
          </section>

          <section id="section-components" className="doc-section doc-section--sub">
            <h2>组件</h2>
            <p>
              组件原子的样式指导。规范定义了常见组件类型——按钮、芯片、列表、输入、复选框、单选按钮、工具提示——但鼓励设计系统定义与自己领域相关的其他组件。
            </p>
            <CodeBlock code={sectionExamples.components} file="components" language="markdown" />
            <p className="doc-meta">
              <strong>设计令牌：</strong> <code>map&lt;string, map&lt;string, string&gt;&gt;</code>
              ，将组件标识映射到一组子令牌属性。令牌值可以是字面量，也可以是对其他已定义令牌的引用。
            </p>
            <p>
              <strong>变体。</strong>组件可以为不同的 UI
              状态（hover、active、pressed）定义变体。变体表示为使用相关键名的独立组件条目。
            </p>
            <CodeBlock code={sectionExamples.componentsTokens} file="components" />

            <h3>组件属性令牌</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["backgroundColor", "Color"],
                    ["textColor", "Color"],
                    ["typography", "Typography"],
                    ["rounded", "Dimension"],
                    ["padding", "Dimension"],
                    ["size", "Dimension"],
                    ["height", "Dimension"],
                    ["width", "Dimension"],
                  ].map(([property, type]) => (
                    <tr key={property}>
                      <td>
                        <code>{property}</code>
                      </td>
                      <td>{type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="section-dos" className="doc-section doc-section--sub">
            <h2>注意事项</h2>
            <p>实用指南与常见陷阱。它们在生成过程中充当护栏。</p>
            <CodeBlock code={sectionExamples.dos} file="do's and don'ts" language="markdown" />
          </section>

          <section id="unknown" className="doc-section">
            <span className="doc-section__index">04 — 扩展</span>
            <h2>未知内容的消费者行为</h2>
            <p>规范被设计为可扩展的。当消费者遇到规范未定义的内容时，应遵循以下行为：</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>场景</th>
                    <th>行为</th>
                    <th>示例</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["未知章节标题", "保留；不报错", "## Iconography"],
                    ["未知颜色令牌名称", "如果值有效则接受", "surface-container-high"],
                    ["未知排版令牌名称", "作为有效排版接受", "telemetry-data"],
                    ["未知间距值", "接受；如果不是有效尺寸则按字符串存储", "grid-columns: '5'"],
                    ["未知组件属性", "接受并警告", "borderColor"],
                    ["重复章节标题", "错误；拒绝文件", "两个 ## Colors"],
                  ].map(([scenario, behavior, example]) => (
                    <tr key={scenario}>
                      <td>{scenario}</td>
                      <td>{behavior}</td>
                      <td>
                        <code>{example}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="recommended" className="doc-section">
            <h2>推荐令牌名</h2>
            <p>以下名称在设计系统中普遍使用。它们不是必需的，但作为保持跨系统一致性的指导提供。</p>

            <div className="name-group">
              <span className="mono-label">Colors</span>
              <div className="chips">
                {[
                  "primary",
                  "secondary",
                  "tertiary",
                  "neutral",
                  "surface",
                  "on-surface",
                  "error",
                ].map((name) => (
                  <code className="chip" key={name}>
                    {name}
                  </code>
                ))}
              </div>
            </div>

            <div className="name-group">
              <span className="mono-label">Typography</span>
              <div className="chips">
                {[
                  "headline-display",
                  "headline-lg",
                  "headline-md",
                  "body-lg",
                  "body-md",
                  "body-sm",
                  "label-lg",
                  "label-md",
                  "label-sm",
                ].map((name) => (
                  <code className="chip" key={name}>
                    {name}
                  </code>
                ))}
              </div>
            </div>

            <div className="name-group">
              <span className="mono-label">Rounded</span>
              <div className="chips">
                {["none", "sm", "md", "lg", "xl", "full"].map((name) => (
                  <code className="chip" key={name}>
                    {name}
                  </code>
                ))}
              </div>
            </div>
          </section>

          <div className="docs-footer-note">
            <p>本页译自 Google Stitch 的 DESIGN.md 规范。格式版本为 alpha，规范仍在演进。</p>
            <a
              className="btn btn--ghost"
              href="https://stitch.google.com/docs/design-md/specification"
              target="_blank"
              rel="noreferrer"
            >
              阅读英文原文 ↗
            </a>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
