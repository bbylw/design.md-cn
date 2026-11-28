import { CodeBlock } from "../components/CodeBlock";
import { DocsLayout } from "../components/DocsLayout";
import { getDocPage } from "./pages";

const install = `npm install @google/design.md`;

const lintCommand = `npx @google/design.md lint DESIGN.md`;

const lintOutput = `{
  "findings": [
    {
      "severity": "warning",
      "path": "colors",
      "message": "No 'primary' color defined. The agent will auto-generate key colors, reducing your control over the palette."
    },
    {
      "severity": "info",
      "message": "Design system defines 4 colors, 3 typography scales, 2 rounding levels."
    }
  ],
  "summary": { "errors": 0, "warnings": 1, "infos": 1 }
}`;

const diffCommand = `npx @google/design.md diff DESIGN.md DESIGN-v2.md`;

const diffOutput = `{
  "tokens": {
    "colors": { "added": ["accent"], "removed": [], "modified": ["tertiary"] },
    "typography": { "added": [], "removed": [], "modified": [] }
  },
  "findings": {
    "before": { "errors": 0, "warnings": 1 },
    "after": { "errors": 0, "warnings": 2 },
    "delta": { "errors": 0, "warnings": 1 }
  },
  "regression": true
}`;

const exportTailwind = `npx @google/design.md export --format tailwind DESIGN.md`;

const exportDtcg = `npx @google/design.md export --format dtcg DESIGN.md`;

const specCommands = `npx @google/design.md spec
npx @google/design.md spec --rules
npx @google/design.md spec --rules-only --format json`;

const apiExample = `import { lint } from '@google/design.md/linter';

const report = lint(markdownString);

console.log(report.findings);       // Finding[]
console.log(report.summary);        // { errors, warnings, infos }
console.log(report.designSystem);   // Resolved DesignSystemState
console.log(report.tailwindConfig); // Generated Tailwind theme`;

export function CliPage() {
  return (
    <DocsLayout page={getDocPage("cli")}>
      <section id="install" className="doc-section">
        <p>
          <code>@google/design.md</code> CLI 按规范校验你的设计系统，捕获损坏的令牌引用，检查 WCAG
          对比度，并把令牌导出为其他格式——全部以结构化 JSON 输出，智能体可以直接据此行动。
        </p>

        <h2>安装</h2>
        <CodeBlock code={install} file="terminal" compact />
        <p>或者不安装，直接运行：</p>
        <CodeBlock code={lintCommand} file="terminal" compact />
        <p>
          所有命令都接受文件路径或 <code>-</code> 作为标准输入。输出默认为 JSON。
        </p>
      </section>

      <section id="lint" className="doc-section">
        <h2>Lint 一份 DESIGN.md</h2>
        <p>
          校验 DESIGN.md 文件的结构正确性。linter 会解析 YAML 前置事项、解析所有令牌引用、运行
          <a href="/docs/linting-rules/"> 8 条 lint 规则</a>，并报告发现结果。
        </p>
        <CodeBlock code={lintCommand} file="terminal" compact />
        <p>示例输出：</p>
        <CodeBlock code={lintOutput} file="lint output" />
        <p>如果是以程序方式生成 DESIGN.md，可以从标准输入管道传入：</p>
        <CodeBlock code={`cat DESIGN.md | npx @google/design.md lint -`} file="terminal" compact />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>选项</th>
                <th>类型</th>
                <th>默认</th>
                <th>描述</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>file</code>
                </td>
                <td>位置参数</td>
                <td>必需</td>
                <td>
                  DESIGN.md 的路径（或 <code>-</code> 表示标准输入）
                </td>
              </tr>
              <tr>
                <td>
                  <code>--format</code>
                </td>
                <td>
                  <code>json</code> | <code>text</code>
                </td>
                <td>
                  <code>json</code>
                </td>
                <td>输出格式</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          有错误时退出代码为 <code>1</code>，否则为 <code>0</code>。
        </p>
      </section>

      <section id="diff" className="doc-section">
        <h2>比较两个版本</h2>
        <p>
          检测两个 DESIGN.md 文件之间的令牌级变化。<code>diff</code>{" "}
          命令报告哪些令牌被新增、删除或修改，并标记回归（“之后”的文件有更多错误或警告）。
        </p>
        <CodeBlock code={diffCommand} file="terminal" compact />
        <p>示例输出：</p>
        <CodeBlock code={diffOutput} file="diff output" />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>选项</th>
                <th>类型</th>
                <th>默认</th>
                <th>描述</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>before</code>
                </td>
                <td>位置参数</td>
                <td>必需</td>
                <td>“之前”的 DESIGN.md 路径</td>
              </tr>
              <tr>
                <td>
                  <code>after</code>
                </td>
                <td>位置参数</td>
                <td>必需</td>
                <td>“之后”的 DESIGN.md 路径</td>
              </tr>
              <tr>
                <td>
                  <code>--format</code>
                </td>
                <td>
                  <code>json</code> | <code>text</code>
                </td>
                <td>
                  <code>json</code>
                </td>
                <td>输出格式</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          检测到回归时退出代码为 <code>1</code>。
        </p>
      </section>

      <section id="export" className="doc-section">
        <h2>导出令牌</h2>
        <p>把 DESIGN.md 令牌转换为代码库中可用的其他格式。</p>

        <h3>Tailwind CSS</h3>
        <p>
          生成 <code>theme.extend</code> 配置对象：
        </p>
        <CodeBlock code={exportTailwind} file="terminal" compact />
        <p>
          输出是包含 <code>colors</code>、<code>fontFamily</code>、<code>fontSize</code>、
          <code>borderRadius</code> 与 <code>spacing</code> 的 JSON
          对象，由设计令牌映射而来。可直接放入 <code>tailwind.config.js</code>。
        </p>

        <h3>DTCG（W3C Design Tokens）</h3>
        <p>
          生成符合
          <a href="https://tr.designtokens.org/format/"> W3C Design Tokens Format Module</a> 的{" "}
          <code>tokens.json</code>：
        </p>
        <CodeBlock code={exportDtcg} file="terminal" compact />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>选项</th>
                <th>类型</th>
                <th>默认</th>
                <th>描述</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>file</code>
                </td>
                <td>位置参数</td>
                <td>必需</td>
                <td>DESIGN.md 的路径</td>
              </tr>
              <tr>
                <td>
                  <code>--format</code>
                </td>
                <td>
                  <code>tailwind</code> | <code>dtcg</code>
                </td>
                <td>必需</td>
                <td>导出目标格式</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="spec" className="doc-section">
        <h2>查看规范</h2>
        <p>
          输出 DESIGN.md
          格式规范。这适合把规范上下文注入智能体提示词，让智能体确切知道应当产出什么结构。
        </p>
        <CodeBlock code={specCommands} file="terminal" compact />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>选项</th>
                <th>类型</th>
                <th>默认</th>
                <th>描述</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>--rules</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>附加当前生效的 lint 规则表</td>
              </tr>
              <tr>
                <td>
                  <code>--rules-only</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>仅输出 lint 规则表</td>
              </tr>
              <tr>
                <td>
                  <code>--format</code>
                </td>
                <td>
                  <code>markdown</code> | <code>json</code>
                </td>
                <td>
                  <code>markdown</code>
                </td>
                <td>输出格式</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="api" className="doc-section">
        <h2>程序化 API</h2>
        <p>linter 也可以作为 TypeScript 库使用：</p>
        <CodeBlock code={apiExample} file="lint.ts" />
      </section>
    </DocsLayout>
  );
}
