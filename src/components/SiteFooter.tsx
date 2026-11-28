const specLinks = [
  { href: "/docs/", label: "什么是 DESIGN.md" },
  { href: "/docs/specification/", label: "规范" },
  { href: "/docs/cli/", label: "使用 CLI 校验" },
  { href: "/docs/linting-rules/", label: "Lint 规则" },
];

const resourceLinks = [
  { href: "https://stitch.google.com/docs/design-md/specification", label: "Stitch 原始规范" },
  { href: "https://github.com/google-labs-code/design.md", label: "design.md 仓库" },
  { href: "https://www.designtokens.org/", label: "W3C Design Tokens" },
  { href: "https://github.com/bbylw/design-md-cn", label: "本站源码" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <a className="brand" href="/" style={{ marginBottom: "1.1rem" }}>
              <span className="brand__mark">D</span>
              <span>DESIGN.md</span>
              <span className="brand__cn">中文</span>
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
