import { useState } from "react";

type CodeBlockProps = {
  code: string;
  file?: string;
  language?: "yaml" | "markdown";
  compact?: boolean;
};

function renderYamlLine(line: string, index: number) {
  if (line.trim() === "") {
    return <span key={index}>{"\n"}</span>;
  }

  // Comment-only line
  if (line.trimStart().startsWith("#")) {
    return (
      <span key={index} className="tok-comment">
        {line}
        {"\n"}
      </span>
    );
  }

  const commentIndex = line.indexOf(" #");
  const body = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const comment = commentIndex >= 0 ? line.slice(commentIndex) : "";

  const colonIndex = body.indexOf(":");
  if (colonIndex < 0) {
    return (
      <span key={index} className="tok-val">
        {line}
        {"\n"}
      </span>
    );
  }

  const key = body.slice(0, colonIndex);
  const rest = body.slice(colonIndex + 1);
  const hasValue = rest.trim().length > 0;
  const isReference = /^\s*"?\{[^}]+\}"?\s*$/.test(rest);

  return (
    <span key={index}>
      <span className="tok-key">{key}</span>
      <span className="tok-punct">:</span>
      {hasValue ? <span className={isReference ? "tok-heading" : "tok-str"}>{rest}</span> : null}
      {comment ? <span className="tok-comment">{comment}</span> : null}
      {"\n"}
    </span>
  );
}

function renderMarkdownLine(line: string, index: number) {
  if (line.trimStart().startsWith("## ")) {
    return (
      <span key={index} className="tok-heading">
        {line}
        {"\n"}
      </span>
    );
  }
  if (line.trimStart().startsWith("- ")) {
    const markerEnd = line.indexOf("- ") + 2;
    return (
      <span key={index}>
        <span className="tok-punct">{line.slice(0, markerEnd)}</span>
        <span className="tok-val">{line.slice(markerEnd)}</span>
        {"\n"}
      </span>
    );
  }
  return (
    <span key={index} className="tok-val">
      {line}
      {"\n"}
    </span>
  );
}

export function CodeBlock({
  code,
  file = "DESIGN.md",
  language = "yaml",
  compact,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.replace(/\n$/, ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code">
      <div className="code__head">
        <span className="code__dot" />
        <span className="code__dot" />
        <span className="code__dot" />
        <span className="code__file">{file}</span>
        <button type="button" className="code__copy" onClick={copy} aria-label="复制代码">
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <pre style={compact ? { paddingTop: "0.85rem", paddingBottom: "0.95rem" } : undefined}>
        <code>
          {lines.map((line, index) =>
            language === "yaml" ? renderYamlLine(line, index) : renderMarkdownLine(line, index),
          )}
        </code>
      </pre>
    </div>
  );
}
