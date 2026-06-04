import Editor from "@monaco-editor/react";
import { useState } from "react";
import { RotateCcw, Code2 } from "lucide-react";
import { languageLabels, languageMonacoMap, type Language } from "@/data/types";

interface Props {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  value: string;
  onChange: (v: string) => void;
  starterTemplate?: string;
  height?: number | string;
}

export default function CodeEditor({
  language,
  onLanguageChange,
  value,
  onChange,
  starterTemplate,
  height = 420,
}: Props) {
  const [ready, setReady] = useState(false);

  const reset = () => {
    if (confirm("确定要清空当前编辑器内容吗？此操作不可撤销。")) {
      onChange(starterTemplate ?? "");
    }
  };

  return (
    <div className="border border-ink-700 rounded-lg overflow-hidden bg-ink-950">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-ink-700 bg-ink-900/40">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
          <span className="text-sm text-ink-100">编码模式</span>
          <span className="text-[11px] font-mono text-ink-500 ml-2">仅编辑 · 不运行</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="bg-ink-800 border border-ink-700 rounded px-2 py-1 text-xs text-ink-100 font-mono focus:outline-none focus:border-accent-gold"
          >
            {(Object.keys(languageLabels) as Language[]).map((l) => (
              <option key={l} value={l}>
                {languageLabels[l]}
              </option>
            ))}
          </select>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs text-ink-400 hover:text-accent-hard"
            title="清空 / 重置"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} /> 重置
          </button>
        </div>
      </div>
      <div style={{ height }}>
        <Editor
          height="100%"
          language={languageMonacoMap[language]}
          theme="vs-dark"
          value={value}
          onChange={(v) => onChange(v ?? "")}
          onMount={() => setReady(true)}
          options={{
            fontFamily: "JetBrains Mono, ui-monospace, monospace",
            fontSize: 13.5,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 4,
            padding: { top: 16, bottom: 16 },
            renderLineHighlight: "gutter",
            cursorSmoothCaretAnimation: "on",
            fontLigatures: true,
            smoothScrolling: true,
          }}
        />
        {!ready && (
          <p className="text-xs text-ink-500 px-4 py-2">编辑器加载中…</p>
        )}
      </div>
    </div>
  );
}
