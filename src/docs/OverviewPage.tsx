import { CodeBlock } from "../components/CodeBlock";
import { DocsLayout } from "../components/DocsLayout";
import { getDocPage } from "./pages";

const frontMatter = `---
name: DevFocus Dark
colors:
  primary: "#2665fd"
  secondary: "#475569"
  surface: "#0b1326"
  on-surface: "#dae2fd"
  error: "#ffb4ab"
typography:
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
rounded:
  md: 8px
---`;

const body = `# Design System

## Overview

A focused, minimal dark interface for a developer
productivity tool. Clean lines, low visual noise, high
information density.

## Colors

- **Primary (#2665fd):** CTAs, active states, key interactive elements
- **Secondary (#475569):** Supporting UI, chips, secondary actions
- **Surface (#0b1326):** Page backgrounds
- **On-surface (#dae2fd):** Primary text on dark backgrounds
- **Error (#ffb4ab):** Validation errors, destructive actions

## Typography

- **Headlines:** Inter, semi-bold
- **Body:** Inter, regular, 14–16px
- **Labels:** Inter, medium, 12px, uppercase for section headers

## Components

- **Buttons:** Rounded (8px), primary uses brand blue fill
- **Inputs:** 1px border, subtle surface-variant background
- **Cards:** No elevation, relies on border and background contrast

## Do's and Don'ts

- Do use the primary color sparingly, only for the most important action
- Don't mix rounded and sharp corners in the same view
- Do maintain 4:1 contrast ratio for all text`;

const vibePrompt = `A playful coffee shop ordering app with warm colors,
rounded corners, and a friendly feel`;

export function OverviewPage() {
  return (
    <DocsLayout page={getDocPage("overview")}>
      <section id="concept" className="doc-section">
        <p>
          每个项目都有视觉识别：颜色、字体、间距、组件样式。传统上，它存在于 Figma 文件、品牌 PDF
          或设计师的脑中。这些都不是 AI 智能体能够读取的。
        </p>
        <p>
          <strong>DESIGN.md 改变了这一点。</strong>
          它是一份纯文本的设计系统文档，人和智能体都能读取、编辑与执行。可以把它看作{" "}
          <code>AGENTS.md</code> 在设计侧的对应物：
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>文件</th>
                <th>谁读</th>
                <th>定义什么</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>README.md</code>
                </td>
                <td>人类</td>
                <td>项目是什么</td>
              </tr>
              <tr>
                <td>
                  <code>AGENTS.md</code>
                </td>
                <td>编码智能体</td>
                <td>如何构建项目</td>
              </tr>
              <tr>
                <td>
                  <code>DESIGN.md</code>
                </td>
                <td>设计智能体</td>
                <td>项目应当看起来、感觉起来如何</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="benefits" className="doc-section">
        <h2>它带来什么</h2>
        <p>
          当 Stitch 这样的设计智能体读取你的 <code>DESIGN.md</code>{" "}
          时，它生成的每个屏幕都遵循同一套视觉规则：你的调色板、你的排版、你的组件模式。没有它，每个屏幕各自为政；有了它，它们看起来属于同一个产品。
        </p>
        <p>
          <code>DESIGN.md</code> 是<strong>活的产物</strong>
          ，而不是静态配置文件。它随设计一起演进：智能体生成它，你完善它，迭代时它会被重新应用到各个屏幕。
        </p>
        <p>
          在底层，每份 <code>DESIGN.md</code> 都有两层：
          <strong>YAML 前置事项</strong>
          包含机器可读的设计令牌（精确的十六进制颜色、字体属性、间距尺度），
          <strong>Markdown 正文</strong>
          提供人类可读的设计原理。令牌给智能体精确值，正文告诉它们这些值
          <em>为什么</em>存在。完整格式见
          <a href="/docs/specification/">规范</a>。
        </p>
      </section>

      <section id="philosophy" className="doc-section">
        <h2>理念</h2>
        <div className="callout">
          <span className="callout__label">设计原则</span>
          <p>
            DESIGN.md 规范是<strong>基础，而非处方</strong>
            。它为智能体、工具与团队提供共同基础——一套描述颜色、排版、布局与组件的共享词汇——同时保留为领域特定需求扩展格式的自由。未知章节与自定义令牌会被接受，而不是拒绝。
          </p>
        </div>
      </section>

      <section id="creation" className="doc-section">
        <h2>如何创建</h2>
        <p>
          创建一份 <code>DESIGN.md</code> 有三条路径，从省力到精确。
        </p>

        <h3>让智能体生成</h3>
        <p>描述感觉即可。智能体会把你的美学意图转译为令牌与指南。</p>
        <CodeBlock code={vibePrompt} file="prompt" language="markdown" compact />
        <p>
          Stitch 会生成完整的设计系统（颜色、排版、间距、组件样式），并把它总结为一份{" "}
          <code>DESIGN.md</code>。
        </p>

        <h3>从品牌派生</h3>
        <p>
          如果已经有品牌，提供 URL 或图片。智能体会提取调色板、排版与样式模式，基于既有品牌构建{" "}
          <code>DESIGN.md</code>。
        </p>

        <h3>手写</h3>
        <p>
          进阶用户可以直接编写 <code>DESIGN.md</code>，编码精确的设计偏好。每个章节都是普通的
          Markdown，前置事项中的设计令牌是可选的 YAML。除标准 Markdown 与 YAML 外没有特殊语法。
        </p>
      </section>

      <section id="example" className="doc-section">
        <h2>示例</h2>
        <p>
          下面是一个深色效率应用的最小 <code>DESIGN.md</code>。YAML
          前置事项定义精确的令牌值；Markdown 正文解释设计意图。
        </p>
        <CodeBlock code={frontMatter} file="DESIGN.md · front matter" />
        <CodeBlock code={body} file="DESIGN.md · markdown" language="markdown" />
        <p>
          这就是智能体在生成下一个屏幕时读到的内容。完整格式见
          <a href="/docs/specification/">规范</a>；要按规范校验你的 DESIGN.md，见
          <a href="/docs/cli/">使用 CLI 校验</a>。
        </p>
      </section>
    </DocsLayout>
  );
}
