import { CodeBlock } from "../components/CodeBlock";
import { DocsLayout } from "../components/DocsLayout";
import { getDocPage } from "./pages";

const quickPrompt = `Context — 可选
补充代码库的用途、关键文件与目标。

Instructions
在设计之前先阅读代码库和/或网站。仓库和/或网站是唯一事实来源。
从真实内容开始：从 README 提取产品名、标语与文案；从配置文件、
CLI 帮助文本、schema 和错误信息中提取标签、数值与术语。
不要编造，不要占位符——仓库里没有的内容，设计里就不出现。

从现有代码中寻找视觉识别：颜色值、字阶、间距令牌、组件模式。
如果已有设计系统，继承它；如果值散落在各个文件里，把它们收集起来——
即使没有文档，它们也揭示了视觉意图。

阅读核心逻辑与数据结构，而不只是文档。它们体现产品的原生形态——
时间线、关系图、目录，还是一条流水线。让这种形态组织页面，
而不是套用章节模板。

找到 README 最先强调的内容，那就是页面的主角。先确定它的分量，
再放置其他元素——先有重点，再谈度量。`;

const installPrompt = `npx plugins add google-labs-code/stitch-skills --scope project --target claude-code`;

const extractPrompt = `Extract the design system from ./src and write it to .stitch/DESIGN.md`;

const uploadPrompt = `Upload .stitch/DESIGN.md to Stitch and create a design system from it.`;

const pipelinePrompt = `Upload the frontend at ./my-app into a Stitch project called "My App Migration".`;

export function ImportPage() {
  return (
    <DocsLayout page={getDocPage("import")}>
      <section id="prompt" className="doc-section">
        <p>
          你的代码库里已经有设计语言——颜色散落在样式表中，间距模式埋在组件文件里，排版选择锁在
          Tailwind 配置里。一份 <code>DESIGN.md</code> 把它们收拢到一处，让 Stitch
          生成的屏幕看起来属于你的产品，而不是空白模板。
        </p>
        <p>
          有两条路径：一段可以粘贴到任意编码智能体的提示词，或者一个自动化整条流水线的专用 skill。
        </p>

        <h2>快速提示词</h2>
        <p>
          把这段提示词粘贴到任意编码智能体（Gemini、Claude
          Code、Cursor、Antigravity）中，在项目目录下运行。不需要 skill
          或插件——智能体会读取源文件，并根据发现写出 <code>DESIGN.md</code>。
        </p>
        <CodeBlock code={quickPrompt} file="prompt" language="markdown" />
      </section>

      <section id="what-it-does" className="doc-section">
        <h2>提示词做了什么</h2>
        <p>
          这段提示词让智能体从你的代码<strong>反向推导</strong>
          ，而不是从模板正向填充。它提取三个层次：
        </p>
        <ol className="doc-list">
          <li>
            <strong>内容</strong> — 直接从源文件取得的产品名、标签与文案。没有填充文字，没有 lorem
            ipsum。
          </li>
          <li>
            <strong>视觉识别</strong> — 从样式表、主题文件与 Tailwind
            配置中收集的颜色、字体、间距与组件模式。
          </li>
          <li>
            <strong>信息架构</strong> — 产品数据的自然形态，决定页面如何组织。
          </li>
        </ol>
        <p>
          输出是一份 <code>DESIGN.md</code>，可以直接放进 <code>.stitch/DESIGN.md</code>
          ，立即用于屏幕生成。
        </p>
      </section>

      <section id="tips" className="doc-section">
        <h2>更好结果的技巧</h2>
        <ul className="doc-list">
          <li>
            <strong>指向具体目录。</strong>在 Context 中加上类似“关注 <code>src/styles/</code>、
            <code>tailwind.config.ts</code> 与 <code>src/components/</code>”的说明。
          </li>
          <li>
            <strong>说明技术栈。</strong>告诉智能体“这是 React + Tailwind + shadcn/ui
            项目”，能帮助它在正确的位置查找。
          </li>
          <li>
            <strong>迭代。</strong>
            第一次提取捕获整体画面；继续细化，例如“强调色应该是导航栏里的青色，而不是页脚的蓝色”。
          </li>
        </ul>
      </section>

      <section id="skills" className="doc-section">
        <h2>用 Stitch Design Skills 自动化提取</h2>
        <p>
          上面的提示词在任何地方都能用，但它依赖智能体的通用推理。
          <strong>Stitch Design Skills</strong>{" "}
          是专门构建的智能体指令，知道在各大框架（React、Vue、Svelte、Angular、原生 CSS 与
          Tailwind）中应该去哪里寻找设计令牌。
        </p>

        <h3>什么是 Stitch Design Skills？</h3>
        <p>
          <a
            href="https://github.com/google-labs-code/stitch-skills"
            target="_blank"
            rel="noreferrer"
          >
            Stitch Design Skills
          </a>{" "}
          是一个开源合集，包含 13 个智能体 skill，组织为三个插件：
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>插件</th>
                <th>作用</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>stitch-design</strong>
                </td>
                <td>创建与捕获设计——从代码中提取令牌、快照运行中的应用、上传到 Stitch</td>
              </tr>
              <tr>
                <td>
                  <strong>stitch-build</strong>
                </td>
                <td>把设计变成代码——React 组件、演示视频、shadcn/ui 集成</td>
              </tr>
              <tr>
                <td>
                  <strong>stitch-utilities</strong>
                </td>
                <td>提升质量——提示词优化、高级设计系统、自主多页生成</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Skills 遵循 <a href="https://agentskills.io/">Agent Skills</a>{" "}
          开放标准，可与任意兼容的编码智能体配合使用。
        </p>

        <h3>安装插件套件</h3>
        <CodeBlock code={installPrompt} file="terminal" compact />
        <p>
          根据你的智能体，把 <code>claude-code</code> 换成 <code>cursor</code>、
          <code>gemini-cli</code> 或 <code>antigravity</code>。
        </p>

        <h3>从源码提取 DESIGN.md</h3>
        <p>
          <code>extract-design-md</code> skill 会扫描源码树，无需构建或运行应用：
        </p>
        <CodeBlock code={extractPrompt} file="prompt" compact />
        <p>
          该 skill 会自动识别技术栈（Tailwind 配置、CSS
          自定义属性、主题文件、styled-components），并逐一处理设计维度：
        </p>
        <ul className="doc-list">
          <li>
            <strong>视觉氛围</strong> — 整体情绪、留白哲学、色彩温度
          </li>
          <li>
            <strong>调色板</strong> — 每个唯一颜色，去重并分配功能角色
          </li>
          <li>
            <strong>排版</strong> — 字体族、字阶层次、字重与间距模式
          </li>
          <li>
            <strong>组件样式</strong> — 按钮、卡片、导航、输入与领域专属元素
          </li>
          <li>
            <strong>布局原则</strong> — 网格系统、响应式断点、间距策略
          </li>
        </ul>
        <p>
          输出同时包含 YAML 前置事项（机器可读令牌）与 Markdown
          正文（人类可读的设计原理）。这种双模态格式正是
          <code>DESIGN.md</code> 能同时服务工具与 AI 智能体的原因。
        </p>

        <h3>上传到 Stitch</h3>
        <p>
          有了 <code>DESIGN.md</code> 之后，把它推入 Stitch
          项目，让每个生成的屏幕都遵循你的设计系统：
        </p>
        <CodeBlock code={uploadPrompt} file="prompt" compact />
        <p>
          <code>manage-design-system</code> skill
          负责上传，并在项目层级注册设计系统。之后所有屏幕都会自动继承你的令牌。
        </p>
      </section>

      <section id="pipeline" className="doc-section">
        <h2>完整的 code-to-design 流程</h2>
        <p>若要一次性完成导入——提取设计系统、捕获静态 HTML、上传到 Stitch——使用编排 skill：</p>
        <CodeBlock code={pipelinePrompt} file="prompt" compact />
        <p>
          <code>code-to-design</code> skill 串联三个步骤：从运行中的应用提取静态
          HTML、从源码反向推导设计系统、把全部内容上传到 Stitch。
        </p>
      </section>

      <section id="which-method" className="doc-section">
        <h2>该用哪种方式？</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>场景</th>
                <th>推荐方式</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>快速提取，无需安装</td>
                <td>把上面的提示词粘贴到任意智能体</td>
              </tr>
              <tr>
                <td>彻底、框架感知的提取</td>
                <td>
                  安装 skills，使用 <code>extract-design-md</code>
                </td>
              </tr>
              <tr>
                <td>完整迁移到 Stitch</td>
                <td>
                  安装 skills，使用 <code>code-to-design</code>
                </td>
              </tr>
              <tr>
                <td>从零编写 DESIGN.md</td>
                <td>
                  见 <a href="/docs/">什么是 DESIGN.md？</a>了解格式
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </DocsLayout>
  );
}
