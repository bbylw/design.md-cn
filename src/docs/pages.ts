export type TocGroup = {
  label?: string;
  links: { id: string; label: string }[];
};

export type DocPageMeta = {
  id: string;
  path: string;
  label: string;
  english: string;
  title: string;
  lede: string;
  toc: TocGroup[];
};

export const docPages: DocPageMeta[] = [
  {
    id: "overview",
    path: "/docs/",
    label: "什么是 DESIGN.md？",
    english: "What is DESIGN.md?",
    title: "什么是 DESIGN.md？",
    lede: "一份供 AI 智能体读取的设计系统文档，用来在整个项目中生成一致的 UI。",
    toc: [
      {
        links: [
          { id: "concept", label: "概念" },
          { id: "benefits", label: "它带来什么" },
          { id: "philosophy", label: "理念" },
          { id: "creation", label: "如何创建" },
          { id: "example", label: "示例" },
        ],
      },
    ],
  },
  {
    id: "import",
    path: "/docs/import/",
    label: "从代码库导入",
    english: "Import from your codebase",
    title: "从代码库导入",
    lede: "用一段提示词、一个 skill，或两者结合，从现有项目里提取 DESIGN.md。",
    toc: [
      {
        links: [
          { id: "prompt", label: "快速提示词" },
          { id: "what-it-does", label: "提示词做了什么" },
          { id: "tips", label: "更好的结果" },
          { id: "skills", label: "Design Skills 自动化提取" },
          { id: "pipeline", label: "完整 code-to-design 流程" },
          { id: "which-method", label: "该用哪种方式" },
        ],
      },
    ],
  },
  {
    id: "specification",
    path: "/docs/specification/",
    label: "规范",
    english: "The specification",
    title: "规范",
    lede: "DESIGN.md 格式的正式规范——令牌模式、章节结构与类型系统。",
    toc: [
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
    ],
  },
  {
    id: "usage",
    path: "/docs/usage/",
    label: "查看、编辑与导出",
    english: "View, edit, and export",
    title: "查看、编辑与导出",
    lede: "在 Stitch 界面中使用设计系统：查看令牌、调整取值，并随项目一起导出。",
    toc: [
      {
        links: [
          { id: "view", label: "查看设计系统" },
          { id: "default", label: "设置默认设计系统" },
          { id: "edit", label: "通过面板编辑" },
          { id: "export", label: "随项目导出" },
          { id: "outside", label: "在 Stitch 之外工作" },
        ],
      },
    ],
  },
  {
    id: "cli",
    path: "/docs/cli/",
    label: "使用 CLI 校验",
    english: "Validate with the CLI",
    title: "使用 CLI 校验",
    lede: "用 @google/design.md 命令行工具 lint、diff 并导出 DESIGN.md 文件。",
    toc: [
      {
        links: [
          { id: "install", label: "安装" },
          { id: "lint", label: "Lint" },
          { id: "diff", label: "比较版本" },
          { id: "export", label: "导出令牌" },
          { id: "spec", label: "查看规范" },
          { id: "api", label: "程序化 API" },
        ],
      },
    ],
  },
  {
    id: "linting",
    path: "/docs/linting-rules/",
    label: "Lint 规则",
    english: "Linting rules",
    title: "Lint 规则",
    lede: "DESIGN.md linter 执行的 8 条规则、触发条件与修复方式。",
    toc: [
      {
        links: [
          { id: "broken-ref", label: "broken-ref" },
          { id: "missing-primary", label: "missing-primary" },
          { id: "contrast-ratio", label: "contrast-ratio" },
          { id: "orphaned-tokens", label: "orphaned-tokens" },
          { id: "missing-typography", label: "missing-typography" },
          { id: "section-order", label: "section-order" },
          { id: "missing-sections", label: "missing-sections" },
          { id: "token-summary", label: "token-summary" },
          { id: "summary", label: "汇总" },
        ],
      },
    ],
  },
];

export function getDocPage(id: string): DocPageMeta {
  const page = docPages.find((candidate) => candidate.id === id);
  if (!page) {
    throw new Error(`Unknown docs page: ${id}`);
  }
  return page;
}

export function getPageIds(page: DocPageMeta): string[] {
  return page.toc.flatMap((group) => group.links.map((link) => link.id));
}
