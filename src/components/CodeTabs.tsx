import { useState } from "react";
import { Check, Copy } from "lucide-react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { CodeSnippet, Language } from "@/data/types";
import { languageLabels } from "@/data/types";

const prismMap: Record<Language, string> = {
  java: "java",
  python: "python",
  cpp: "cpp",
  javascript: "javascript",
  go: "go",
};

interface Props {
  snippets: CodeSnippet[];
  active: Language;
  onChange: (lang: Language) => void;
}

export default function CodeTabs({ snippets, active, onChange }: Props) {
  const [copied, setCopied] = useState(false);
  const current = snippets.find((s) => s.language === active) ?? snippets[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="border border-ink-700 rounded-lg overflow-hidden bg-ink-900">
      <div className="flex items-center justify-between border-b border-ink-700 bg-ink-800/60">
        <div className="flex">
          {snippets.map((s) => (
            <button
              key={s.language}
              onClick={() => onChange(s.language)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border-r border-ink-700 transition-colors ${
                active === s.language
                  ? "text-accent-gold bg-ink-900"
                  : "text-ink-400 hover:text-ink-100"
              }`}
            >
              {languageLabels[s.language]}
            </button>
          ))}
        </div>
        <button
          onClick={copy}
          className="px-3 py-2 text-xs font-mono text-ink-300 hover:text-accent-gold inline-flex items-center gap-1.5"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> 已复制
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={1.5} /> 复制
            </>
          )}
        </button>
      </div>

      <SyntaxHighlighter
        language={prismMap[current.language]}
        style={atomDark}
        customStyle={{
          margin: 0,
          padding: "20px",
          background: "transparent",
          fontSize: 13.5,
          lineHeight: 1.65,
          fontFamily: "JetBrains Mono, ui-monospace, monospace",
        }}
        wrapLongLines={false}
        showLineNumbers
        lineNumberStyle={{ color: "#3a3a44", minWidth: "2.5em" }}
      >
        {current.code}
      </SyntaxHighlighter>
    </div>
  );
}
