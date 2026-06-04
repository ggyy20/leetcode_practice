import { Eye, EyeOff } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  visible: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  hiddenPlaceholder?: React.ReactNode;
}

export default function CollapsiblePanel({
  title,
  subtitle,
  visible,
  onToggle,
  children,
  hiddenPlaceholder,
}: Props) {
  return (
    <section className="border border-ink-700 rounded-lg bg-ink-950 overflow-hidden">
      <header className="flex items-center justify-between px-5 py-3 border-b border-ink-700 bg-ink-900/40">
        <div>
          <h3 className="text-sm font-medium text-ink-100">{title}</h3>
          {subtitle && <p className="text-[11px] font-mono text-ink-500 mt-0.5">{subtitle}</p>}
        </div>
        <button
          onClick={onToggle}
          className="inline-flex items-center gap-1.5 text-xs text-ink-300 hover:text-accent-gold transition-colors"
          aria-label={visible ? "隐藏" : "显示"}
        >
          {visible ? (
            <>
              <EyeOff className="h-3.5 w-3.5" strokeWidth={1.5} /> 隐藏
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" strokeWidth={1.5} /> 显示
            </>
          )}
        </button>
      </header>
      <div className="p-5">
        {visible ? children : (hiddenPlaceholder ?? <DefaultHidden />)}
      </div>
    </section>
  );
}

function DefaultHidden() {
  return (
    <p className="text-sm text-ink-500 italic">
      已隐藏，进入纯净阅读 / 编码模式。点击右上角"显示"重新展开。
    </p>
  );
}
