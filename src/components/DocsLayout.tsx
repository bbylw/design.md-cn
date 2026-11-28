import type { ReactNode } from "react";
import { docPages, getPageIds, type DocPageMeta } from "../docs/pages";
import { sourcePaths } from "../docs/sourcePaths";
import { useActiveSection } from "../docs/useActiveSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import "../styles/docs.css";

function DocsSidebar({ page, active }: { page: DocPageMeta; active: string }) {
  const sourceUrl = `https://stitch.google.com/docs/design-md/${sourcePaths[page.id] ?? ""}/`;

  return (
    <div className="docs-sidebar__inner">
      <details className="docs-group" open>
        <summary className="docs-group__summary">
          DESIGN.MD
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </summary>
        <ul className="docs-pages">
          {docPages.map((candidate) => (
            <li key={candidate.id}>
              <a
                href={candidate.path}
                className={candidate.id === page.id ? "is-current" : undefined}
                aria-current={candidate.id === page.id ? "page" : undefined}
              >
                {candidate.label}
              </a>
            </li>
          ))}
        </ul>
      </details>

      <div className="docs-toc">
        <span className="docs-toc__label">本页目录</span>
        <nav className="docs-nav" aria-label="本页目录">
          {page.toc.map((group, index) => (
            <div className="docs-nav__group" key={group.label ?? index}>
              {group.label ? <span className="docs-nav__label">{group.label}</span> : null}
              <ul>
                {group.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={active === link.id ? "is-active" : undefined}
                      aria-current={active === link.id ? "true" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <a className="docs-sidebar__source" href={sourceUrl} target="_blank" rel="noreferrer">
        查看英文原文 ↗
      </a>
    </div>
  );
}

function MobileNav({ page, active }: { page: DocPageMeta; active: string }) {
  return (
    <details className="docs-mobile-nav">
      <summary>文档目录 · {page.label}</summary>
      <ul className="docs-pages">
        {docPages.map((candidate) => (
          <li key={candidate.id}>
            <a
              href={candidate.path}
              className={candidate.id === page.id ? "is-current" : undefined}
              aria-current={candidate.id === page.id ? "page" : undefined}
            >
              {candidate.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="docs-nav">
        {page.toc.map((group, index) => (
          <div className="docs-nav__group" key={group.label ?? index}>
            {group.label ? <span className="docs-nav__label">{group.label}</span> : null}
            <ul>
              {group.links.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={active === link.id ? "is-active" : undefined}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export function DocsLayout({ page, children }: { page: DocPageMeta; children: ReactNode }) {
  const active = useActiveSection(getPageIds(page));
  const index = docPages.findIndex((candidate) => candidate.id === page.id);
  const previous = index > 0 ? docPages[index - 1] : undefined;
  const next = index < docPages.length - 1 ? docPages[index + 1] : undefined;
  const sourceUrl = `https://stitch.google.com/docs/design-md/${sourcePaths[page.id] ?? ""}/`;

  return (
    <div className="page">
      <SiteHeader variant="docs" />
      <div className="docs-hero">
        <div className="container">
          <span className="eyebrow">Design.md Documentation</span>
          <h1 className="display docs-hero__title">{page.title}</h1>
          <p className="lede">{page.lede}</p>
          <div className="docs-hero__meta">
            <span>Version alpha</span>
            <span>Google Stitch 开放</span>
            <span>中文翻译与整理</span>
          </div>
        </div>
      </div>

      <div className="container docs-shell">
        <aside className="docs-sidebar">
          <DocsSidebar page={page} active={active} />
        </aside>

        <main className="docs-content">
          <MobileNav page={page} active={active} />
          {children}

          <nav className="docs-pager" aria-label="文档翻页">
            {previous ? (
              <a className="docs-pager__link docs-pager__link--prev" href={previous.path}>
                <span>上一篇</span>
                {previous.label}
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a className="docs-pager__link docs-pager__link--next" href={next.path}>
                <span>下一篇</span>
                {next.label}
              </a>
            ) : (
              <span />
            )}
          </nav>

          <div className="docs-footer-note">
            <p>本页译自 Google Stitch 的 DESIGN.md 文档。格式版本为 alpha，规范仍在演进。</p>
            <a className="btn btn--ghost" href={sourceUrl} target="_blank" rel="noreferrer">
              阅读英文原文 ↗
            </a>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
