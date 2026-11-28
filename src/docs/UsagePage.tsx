import { DocsLayout } from "../components/DocsLayout";
import { getDocPage } from "./pages";

export function UsagePage() {
  return (
    <DocsLayout page={getDocPage("usage")}>
      <section id="view" className="doc-section">
        <p>
          在 Stitch 界面中，设计系统不需要手动打开文件就能查看。打开任意屏幕的
          <strong>Design System</strong> 面板，即可看到当前生效的设计系统。
        </p>
        <p>
          面板展示解析后的令牌：颜色、字体、圆角、间距与组件模式。如果项目有多个设计系统，面板会显示应用到当前选中屏幕的那一个。
        </p>
      </section>

      <section id="default" className="doc-section">
        <h2>设置默认设计系统</h2>
        <p>
          要把某个设计系统应用到项目里之后生成的所有屏幕，把它设为项目默认。此后的新屏幕会自动继承它的令牌。
        </p>
        <p>已有屏幕不会被追溯更新。要让它们保持一致，需要逐个把设计系统应用到这些屏幕上。</p>
      </section>

      <section id="edit" className="doc-section">
        <h2>通过 Design System 面板编辑</h2>
        <p>
          面板支持直接编辑当前设计系统。这里的修改会同时更新结构化令牌与 <code>DESIGN.md</code>{" "}
          摘要。
        </p>
        <p>可编辑的属性包括：</p>
        <ul className="doc-list">
          <li>
            <strong>调色板</strong>：primary、secondary、tertiary 与 neutral 基础色
          </li>
          <li>
            <strong>排版</strong>：headline、body 与 label 的字体族
          </li>
          <li>
            <strong>圆角</strong>：圆角尺度
          </li>
        </ul>
        <p>
          需要更细粒度的修改（组件指南、注意事项、概述叙述）时，直接编辑 <code>DESIGN.md</code> 的
          Markdown 正文。
        </p>
      </section>

      <section id="export" className="doc-section">
        <h2>随项目导出</h2>
        <p>
          导出项目时，<code>DESIGN.md</code> 会与生成的屏幕一起打包进
          zip。这为下游消费者（开发者、其他设计工具或其他智能体）提供了一份可移植的设计系统记录。
        </p>
        <p>
          导出的 <code>DESIGN.md</code> 是独立文档，不依赖 Stitch 也能使用。
        </p>
      </section>

      <section id="outside" className="doc-section">
        <h2>在 Stitch 之外工作？</h2>
        <p>
          <a href="/docs/cli/">
            <code>@google/design.md</code> CLI
          </a>{" "}
          可以按正式规范校验任意 DESIGN.md 文件、检查 WCAG 对比度，并把令牌导出为 Tailwind 或 W3C
          Design Token 格式。它适用于任何 DESIGN.md——无论是 Stitch 生成还是手写的。
        </p>
      </section>
    </DocsLayout>
  );
}
