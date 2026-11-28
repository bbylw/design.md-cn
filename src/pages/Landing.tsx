import { CodeBlock } from "../components/CodeBlock";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import "../styles/landing.css";

const heroCode = `---
version: alpha
name: Daylight Prestige
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
  neutral: "#F7F5F2"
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
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
    padding: 12px
---`;

const frontMatterExample = `---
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
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
    padding: 12px
---`;

const bodyExample = `## Overview

A calm, professional interface for a healthcare
scheduling platform. Accessibility-first design with
high contrast and generous touch targets.

## Colors

The palette is rooted in high-contrast neutrals and a
single accent color.

- **Primary (#1A1C1E):** Deep ink for headlines.
- **Tertiary (#B8422E):** The sole driver for interaction.`;

const tokenTypes = [
  {
    index: "01",
    name: "Color",
    cn: "颜色",
    description: "十六进制 sRGB 颜色值。调色板令牌的底座。",
    sample: '"#1A1C1E"',
    note: "sRGB · #RRGGBB",
  },
  {
    index: "02",
    name: "Dimension",
    cn: "尺寸",
    description: "数字加单位，用于间距、圆角、字号与行高。",
    sample: "48px · -0.02em",
    note: "px · em · rem",
  },
  {
    index: "03",
    name: "Token Reference",
    cn: "令牌引用",
    description: "用花括号指向 YAML 树中的另一个值，保持单一事实来源。",
    sample: "{colors.primary}",
    note: "{path.to.token}",
  },
  {
    index: "04",
    name: "Typography",
    cn: "排版",
    description: "复合对象，描述一个字型层级的完整属性。",
    sample: "fontFamily · fontSize",
    note: "composite object",
  },
];

const typographyProps = [
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "fontFeature",
  "fontVariation",
];

const sections = [
  {
    n: "1",
    en: "Overview",
    cn: "概述",
    alias: "Brand & Style",
    description: "品牌性格、目标受众，以及界面应当唤起的情绪。",
  },
  {
    n: "2",
    en: "Colors",
    cn: "颜色",
    alias: "",
    description: "调色板与颜色令牌；至少定义 primary。",
  },
  {
    n: "3",
    en: "Typography",
    cn: "排版",
    alias: "",
    description: "9–15 个字型层级，每个都有语义角色与字号变体。",
  },
  {
    n: "4",
    en: "Layout",
    cn: "布局",
    alias: "Layout & Spacing",
    description: "网格模型、间距尺度与容器原则。",
  },
  {
    n: "5",
    en: "Elevation & Depth",
    cn: "高度与深度",
    alias: "Elevation",
    description: "用阴影，或用色调层与边框表达视觉层级。",
  },
  {
    n: "6",
    en: "Shapes",
    cn: "形状",
    alias: "",
    description: "圆角、边缘处理与整体的形状语言。",
  },
  {
    n: "7",
    en: "Components",
    cn: "组件",
    alias: "",
    description: "按钮、输入、卡片等原子组件与状态变体。",
  },
  {
    n: "8",
    en: "Do's and Don'ts",
    cn: "注意事项",
    alias: "",
    description: "生成过程中的护栏、边界与常见陷阱。",
  },
];

const behaviors = [
  {
    title: "未知章节",
    verdict: "保留，不报错",
    example: "## Iconography",
    description: "团队可以自由扩展领域专属章节，消费者不会因此拒绝文件。",
    tone: "neutral" as const,
  },
  {
    title: "未知令牌名",
    verdict: "值有效即接受",
    example: "surface-container-high",
    description: "命名不必来自白名单；只要值符合该令牌类型即可。",
    tone: "neutral" as const,
  },
  {
    title: "重复章节",
    verdict: "错误，拒绝文件",
    example: "## Colors × 2",
    description: "同一章节出现两次意味着规范出现歧义，必须显式修复。",
    tone: "error" as const,
  },
];

export function Landing() {
  return (
    <div className="page">
      <SiteHeader variant="landing" />
      <main>
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <span className="eyebrow">Google Stitch · 开放规范</span>
              <h1 className="display hero__title">
                让设计系统成为
                <br />
                智能体的<span className="accent">共同语言</span>。
              </h1>
              <p className="lede hero__lede">
                DESIGN.md 用一个文件同时写给人和智能体：YAML 令牌给出精确值，Markdown
                正文解释这些值为什么存在、又该如何应用。
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="/docs/specification/">
                  阅读规范
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a className="btn btn--ghost" href="#format">
                  查看格式
                </a>
              </div>
              <ul className="hero__meta">
                <li>单一纯文本文件</li>
                <li>机器可读 + 人类可读</li>
                <li>可转换为 tokens.json / Figma / Tailwind</li>
              </ul>
            </div>

            <div className="hero__panel">
              <CodeBlock code={heroCode} file="DESIGN.md" />
              <div className="hero__note">
                <div>
                  <span className="mono-label">令牌层</span>
                  <p>智能体读取的精确值。</p>
                </div>
                <div>
                  <span className="mono-label">正文层</span>
                  <p>团队共享的决策理由。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="strip" aria-hidden="true">
          <div className="strip__track">
            {[0, 1].map((cycle) => (
              <div className="strip__group" key={cycle}>
                {sections.map((section) => (
                  <span className="strip__item" key={`${cycle}-${section.en}`}>
                    {section.en}
                    <span>{String(section.n).padStart(2, "0")}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section" id="why">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">01 — 为什么</span>
                <h2 className="h2 section__title">
                  写给人读，
                  <br />
                  也写给模型读。
                </h2>
              </div>
              <p className="lede">
                设计规范常常散落在设计文件、组件库和口口相传的约定里。DESIGN.md
                把规范收敛成一份可版本化、可审查的纯文本——既能在设计评审里读，也能直接放进智能体的上下文。
              </p>
            </div>

            <div className="principles">
              <article className="principle">
                <span className="principle__index">01</span>
                <h3 className="h3">令牌是规范值</h3>
                <p>
                  颜色、排版、间距、圆角与组件属性全部写在 YAML
                  前置事项里。当正文描述与令牌冲突时，以令牌为准。
                </p>
              </article>
              <article className="principle">
                <span className="principle__index">02</span>
                <h3 className="h3">正文解释原因</h3>
                <p>
                  “为什么用这个陶土色”和“什么时候不该用”写在 ##
                  章节里，让智能体在没有具体规则的新场景下也能做出取舍。
                </p>
              </article>
              <article className="principle">
                <span className="principle__index">03</span>
                <h3 className="h3">开放而可扩展</h3>
                <p>
                  未知章节被保留，未知但有效的令牌被接受。规范给出共同基础，而不是一份封闭清单。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="format">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">02 — 格式</span>
                <h2 className="h2 section__title">
                  从一个 <span className="code-inline">---</span> 开始。
                </h2>
              </div>
              <p className="lede">
                前置事项必须由单独一行的 <code className="code-inline">---</code>{" "}
                开始，并以单独一行的 <code className="code-inline">---</code> 结束。之后是普通的
                Markdown 正文，用 <code className="code-inline">##</code> 组织章节。
              </p>
            </div>

            <div className="format">
              <div className="format__code">
                <CodeBlock code={frontMatterExample} file="DESIGN.md · front matter" />
                <CodeBlock code={bodyExample} file="DESIGN.md · markdown" language="markdown" />
              </div>
              <ol className="format__notes">
                <li>
                  <span className="format__num">01</span>
                  <div>
                    <h3 className="h3">先写门面</h3>
                    <p>
                      <code className="code-inline">version</code> 可选且当前为 alpha；
                      <code className="code-inline">name</code> 必填；
                      <code className="code-inline">description</code> 可选。
                    </p>
                  </div>
                </li>
                <li>
                  <span className="format__num">02</span>
                  <div>
                    <h3 className="h3">名称自由，约定优先</h3>
                    <p>常用 primary、secondary、tertiary、neutral，但任何描述性字符串键都有效。</p>
                  </div>
                </li>
                <li>
                  <span className="format__num">03</span>
                  <div>
                    <h3 className="h3">用引用保持单一事实来源</h3>
                    <p>
                      花括号语法 <code className="code-inline">{"{path.to.token}"}</code>{" "}
                      指向另一个令牌；组件内允许引用排版等复合值。
                    </p>
                  </div>
                </li>
                <li>
                  <span className="format__num">04</span>
                  <div>
                    <h3 className="h3">章节按序，可省略</h3>
                    <p>全部使用 ## 标题，按规范顺序出现；与项目无关的章节可以整体省略。</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="section" id="tokens">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">03 — 令牌类型</span>
                <h2 className="h2 section__title">
                  四种令牌，
                  <br />
                  覆盖视觉决策。
                </h2>
              </div>
              <p className="lede">
                令牌类型决定了值的形状与校验方式。排版是唯一的复合类型，其余都是可被引用的原始值。
              </p>
            </div>

            <div className="tokens">
              {tokenTypes.map((token) => (
                <article className="token-card" key={token.name}>
                  <div className="token-card__top">
                    <span className="token-card__index">{token.index}</span>
                    <span className="token-card__cn">{token.cn}</span>
                  </div>
                  <h3 className="token-card__name">{token.name}</h3>
                  <p>{token.description}</p>
                  <code className="token-card__sample">{token.sample}</code>
                  <span className="token-card__note">{token.note}</span>
                </article>
              ))}
            </div>

            <div className="typography-props">
              <span className="mono-label">Typography 属性</span>
              <div className="chips">
                {typographyProps.map((prop) => (
                  <code className="chip" key={prop}>
                    {prop}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="sections">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">04 — 章节</span>
                <h2 className="h2 section__title">
                  八个章节，
                  <br />
                  一套顺序。
                </h2>
              </div>
              <p className="lede">
                章节结构是刻意开放的：这里给出共享词汇，设计系统可以在此之外增加领域专属章节。存在的章节按序排列，重复则视为错误。
              </p>
            </div>

            <div className="sections-list">
              {sections.map((section) => (
                <article className="section-row" key={section.en}>
                  <span className="section-row__n">{section.n}</span>
                  <div className="section-row__names">
                    <h3>{section.cn}</h3>
                    <span>{section.en}</span>
                  </div>
                  <p>{section.description}</p>
                  <span className="section-row__alias">{section.alias || "—"}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="extend">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">05 — 扩展</span>
                <h2 className="h2 section__title">
                  规范是基础，
                  <br />
                  不是处方。
                </h2>
              </div>
              <p className="lede">
                当消费者遇到规范未定义的内容时，行为是可预测的：能安全忽略的就保留，会导致歧义的就拒绝。
              </p>
            </div>

            <div className="behaviors">
              {behaviors.map((behavior) => (
                <article
                  className={`behavior${behavior.tone === "error" ? " behavior--error" : ""}`}
                  key={behavior.title}
                >
                  <div className="behavior__head">
                    <h3 className="h3">{behavior.title}</h3>
                    <span className="behavior__verdict">{behavior.verdict}</span>
                  </div>
                  <p>{behavior.description}</p>
                  <code>{behavior.example}</code>
                </article>
              ))}
            </div>

            <div className="recommended">
              <div>
                <span className="mono-label">推荐令牌名</span>
                <p>非强制，但跨设计系统复用时更容易被理解。</p>
              </div>
              <div className="recommended__groups">
                <div>
                  <span>Colors</span>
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
                <div>
                  <span>Typography</span>
                  <div className="chips">
                    {["headline-display", "headline-lg", "body-md", "label-sm"].map((name) => (
                      <code className="chip" key={name}>
                        {name}
                      </code>
                    ))}
                  </div>
                </div>
                <div>
                  <span>Rounded</span>
                  <div className="chips">
                    {["none", "sm", "md", "lg", "xl", "full"].map((name) => (
                      <code className="chip" key={name}>
                        {name}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="container closing__inner">
            <div>
              <span className="eyebrow eyebrow--plain closing__eyebrow">下一步</span>
              <h2 className="h2 closing__title">先写一份自己的 DESIGN.md。</h2>
              <p>
                从概述与颜色开始，逐步补齐排版、布局、组件与护栏。规范全文包含每个章节的示例与消费者行为表。
              </p>
            </div>
            <div className="closing__actions">
              <a className="btn btn--light" href="/docs/specification/">
                阅读完整规范
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="closing__link" href="/docs/">
                了解什么是 DESIGN.md
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
