import { useEffect, useState } from "react";

type SiteHeaderProps = {
  variant?: "landing" | "docs";
};

const landingLinks = [
  { href: "/#format", label: "格式" },
  { href: "/#tokens", label: "令牌" },
  { href: "/#sections", label: "章节" },
  { href: "/#extend", label: "扩展" },
];

const docsLinks = [
  { href: "/docs/", label: "文档" },
  { href: "/docs/specification/", label: "规范" },
  { href: "/docs/cli/", label: "CLI" },
];

export function SiteHeader({ variant = "landing" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = variant === "docs" ? docsLinks : landingLinks;

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label="DESIGN.md 中文站首页">
          <span className="brand__mark">D</span>
          <span>DESIGN.md</span>
          <span className="brand__cn">中文</span>
        </a>
        <nav className="site-nav" aria-label="主导航">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          {variant === "docs" ? (
            <a href="/">首页</a>
          ) : (
            <a
              href="https://github.com/google-labs-code/design.md"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          )}
        </nav>
        <a
          className="btn btn--primary site-header__cta"
          href={variant === "docs" ? "/" : "/docs/specification/"}
        >
          {variant === "docs" ? "返回首页" : "阅读规范"}
        </a>
      </div>
    </header>
  );
}
