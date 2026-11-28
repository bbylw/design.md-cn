const specLinks = [
  { href: "/docs/", label: "什么是 DESIGN.md" },
  { href: "/docs/specification/", label: "规范" },
  { href: "/docs/cli/", label: "使用 CLI 校验" },
  { href: "/docs/linting-rules/", label: "Lint 规则" },
];

const resourceLinks = [
  {
    href: "https://stitch.google.com/docs/design-md/specification",
    label: "Stitch 原始规范",
    github: false,
  },
  { href: "https://github.com/google-labs-code/design.md", label: "design.md", github: true },
  { href: "https://www.designtokens.org/", label: "W3C Design Tokens", github: false },
];

function GithubIcon() {
  return (
    <svg className="link-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <a className="brand" href="/" style={{ marginBottom: "1.1rem" }}>
              <span className="brand__mark">D</span>
              <span>DESIGN.md</span>
            </a>
            <p>
              面向编码智能体的视觉识别格式规范。YAML 令牌给出精确值，Markdown
              正文解释它们为什么存在。
            </p>
          </div>
          <div>
            <h4>文档</h4>
            <ul>
              {specLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>资源</h4>
            <ul>
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.github ? <GithubIcon /> : null}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>DESIGN.md 规范由 Google Stitch 开放 · 本站为中文翻译与整理</span>
          <span>Version alpha · Built with Vite+ &amp; Bun</span>
        </div>
      </div>
    </footer>
  );
}
