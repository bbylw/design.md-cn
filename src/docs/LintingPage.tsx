import type { ReactNode } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { DocsLayout } from "../components/DocsLayout";
import { getDocPage } from "./pages";

type Severity = "error" | "warning" | "info";

const severityLabel: Record<Severity, string> = {
  error: "错误",
  warning: "警告",
  info: "信息",
};

function Rule({
  id,
  name,
  severity,
  triggers,
  example,
  resolution,
  children,
}: {
  id: string;
  name: string;
  severity: Severity;
  triggers: ReactNode;
  example: string;
  resolution: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="doc-section doc-rule">
      <div className="doc-rule__head">
        <h2>
          <code>{name}</code>
        </h2>
        <span className={`severity severity--${severity}`}>{severityLabel[severity]}</span>
      </div>
      {children}
      <p>
        <strong>触发条件：</strong>
        {triggers}
      </p>
      <p>
        <strong>示例发现：</strong>
      </p>
      <CodeBlock code={example} file="finding" language="markdown" compact />
      <p className="doc-resolution">
        <strong>修复：</strong>
        {resolution}
      </p>
    </section>
  );
}

export function LintingPage() {
  return (
    <DocsLayout page={getDocPage("linting")}>
      <div className="doc-section doc-section--intro">
        <p>
          <code>@google/design.md</code> linter 对解析后的 DESIGN.md
          文件运行规则。每条规则以固定严重级别产生发现结果：<strong>错误</strong>（退出代码 1）、
          <strong>警告</strong>或<strong>信息</strong>。
        </p>
      </div>

      <Rule
        id="broken-ref"
        name="broken-ref"
        severity="error"
        triggers={
          <>
            组件引用了不存在的令牌路径（例如没有定义 <code>accent</code> 时使用{" "}
            <code>{"{colors.accent}"}</code>）；或者组件使用了不在识别集合中的属性名（
            <code>backgroundColor</code>、<code>textColor</code>、<code>typography</code>、
            <code>rounded</code>、<code>padding</code>、<code>size</code>、<code>height</code>、
            <code>width</code>）。
          </>
        }
        example={`error  components.button-primary  Reference {colors.accent} does not resolve to any defined token.`}
        resolution={
          <>
            在 YAML
            前置事项中定义缺失的令牌，或修正引用路径。对于未知属性，改用已识别的组件子令牌名称。
          </>
        }
      >
        <p>
          检测无法解析到 YAML 前置事项中任何已定义令牌的令牌引用（<code>{"{path.to.token}"}</code>
          ），同时标记未知的组件子令牌属性名。
        </p>
      </Rule>

      <Rule
        id="missing-primary"
        name="missing-primary"
        severity="warning"
        triggers={
          <>
            <code>colors</code> 章节有一个或多个条目，但没有任何一个名为 <code>primary</code>。
          </>
        }
        example={`warning  colors  No 'primary' color defined. The agent will auto-generate key colors, reducing your control over the palette.`}
        resolution={
          <>
            在 <code>colors</code> 章节中添加 <code>primary</code> 条目。
          </>
        }
      >
        <p>
          当前置事项定义了颜色，但不存在名为 <code>primary</code>{" "}
          的令牌时发出警告。没有主色，智能体会自动生成一个，从而削弱你对调色板的控制。
        </p>
      </Rule>

      <Rule
        id="contrast-ratio"
        name="contrast-ratio"
        severity="warning"
        triggers={
          <>
            组件同时定义了 <code>backgroundColor</code> 与 <code>textColor</code>
            ，且解析后的颜色对比度低于 4.5:1。
          </>
        }
        example={`warning  components.card-dark  textColor (#ffffff) on backgroundColor (#6C7278) has contrast ratio 3.48:1, below WCAG AA minimum of 4.5:1.`}
        resolution={<>调整背景色或文字色，使对比度达到 4.5:1 的最低要求。</>}
      >
        <p>
          检查组件 <code>backgroundColor</code> 与 <code>textColor</code> 配对的 WCAG 对比度。低于
          AA 最低标准 4.5:1 时发出警告。
        </p>
      </Rule>

      <Rule
        id="orphaned-tokens"
        name="orphaned-tokens"
        severity="warning"
        triggers={
          <>
            <code>colors</code>{" "}
            中存在颜色令牌，但没有任何组件的属性引用它。只有至少定义了一个组件时才会触发。
          </>
        }
        example={`warning  colors.tertiary  'tertiary' is defined but never referenced by any component.`}
        resolution={<>在组件中引用该令牌；如果它已不再需要，则删除。</>}
      >
        <p>
          找出已定义但从未被任何组件引用的颜色令牌。孤立令牌会增加噪音，也可能意味着设计系统并不完整。
        </p>
      </Rule>

      <Rule
        id="missing-typography"
        name="missing-typography"
        severity="warning"
        triggers={
          <>
            <code>colors</code> 章节有条目，但 <code>typography</code> 章节为空。
          </>
        }
        example={`warning  typography  No typography tokens defined. Agents will use default font choices, reducing your control over the design system's typographic identity.`}
        resolution={
          <>
            在前置事项中添加至少一个排版令牌（例如 <code>body-md</code>）。
          </>
        }
      >
        <p>当颜色已定义但不存在排版令牌时发出警告。没有排版令牌，智能体会回退到自己的字体选择。</p>
      </Rule>

      <Rule
        id="section-order"
        name="section-order"
        severity="warning"
        triggers={
          <>
            某个已识别的章节标题出现在本应排在它前面的章节之前。检查前会先解析章节别名（例如
            “Elevation” 对应 “Elevation &amp; Depth”）。
          </>
        }
        example={`warning  Section 'Components' appears before 'Typography', which is out of order. Expected order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts`}
        resolution={<>按规范顺序重排 Markdown 正文中的章节。</>}
      >
        <p>
          当 Markdown 章节的顺序偏离
          <a href="/docs/specification/#section-order">规范定义的顺序</a>
          时发出警告。期望顺序为：Overview、Colors、Typography、Layout、Elevation &amp;
          Depth、Shapes、Components、Do&apos;s and Don&apos;ts。
        </p>
      </Rule>

      <Rule
        id="missing-sections"
        name="missing-sections"
        severity="info"
        triggers={
          <>
            <code>colors</code> 章节有条目，但 <code>spacing</code> 或 <code>rounded</code>{" "}
            没有条目。
          </>
        }
        example={`info  spacing  No 'spacing' section defined. Layout spacing will fall back to agent defaults.`}
        resolution={
          <>
            如果希望显式控制这些值，在前置事项中添加 <code>spacing</code> 或 <code>rounded</code>{" "}
            章节。
          </>
        }
      >
        <p>
          提醒：已经定义了其他令牌的文件缺少可选令牌章节（<code>spacing</code>、<code>rounded</code>
          ）。这些章节不是必需的，但缺失意味着智能体会回退到默认值。
        </p>
      </Rule>

      <Rule
        id="token-summary"
        name="token-summary"
        severity="info"
        triggers={<>总会触发，用于汇总。</>}
        example={`info  Design system defines 4 colors, 3 typography scales, 2 rounding levels, 6 spacing tokens, 3 components.`}
        resolution={<>纯信息，无需修复。</>}
      >
        <p>输出汇总诊断，报告每个章节定义了多少令牌。它纯粹是信息性的。</p>
      </Rule>

      <section id="summary" className="doc-section">
        <h2>汇总</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>规则</th>
                <th>严重级别</th>
                <th>检查内容</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["broken-ref", "错误", "无法解析的令牌引用；未知组件子令牌"],
                ["missing-primary", "警告", "已定义颜色但没有 primary"],
                ["contrast-ratio", "警告", "组件背景/文字对比度低于 WCAG AA 4.5:1"],
                ["orphaned-tokens", "警告", "颜色令牌已定义但未被任何组件引用"],
                ["missing-typography", "警告", "已定义颜色但没有排版令牌"],
                ["section-order", "警告", "章节顺序不符合规范"],
                ["missing-sections", "信息", "可选章节（spacing、rounded）缺失"],
                ["token-summary", "信息", "各章节定义的令牌数量"],
              ].map(([rule, severity, description]) => (
                <tr key={rule}>
                  <td>
                    <code>{rule}</code>
                  </td>
                  <td>{severity}</td>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DocsLayout>
  );
}
