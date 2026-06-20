import { Link, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { Check, Circle, ArrowUpRight, X } from "lucide-react";
import { categories, categoryMap, type CategoryKey } from "@/data/categories";
import type { Difficulty } from "@/data/types";
import { allProblems } from "@/data/problems";
import { useLearningStore } from "@/store/useLearningStore";
import DifficultyBadge from "@/components/DifficultyBadge";

const DIFFICULTIES: { key: Difficulty; label: string }[] = [
  { key: "easy", label: "简单" },
  { key: "medium", label: "中等" },
  { key: "hard", label: "困难" },
];

export default function ProblemList() {
  const [params, setParams] = useSearchParams();
  const learned = useLearningStore((s) => s.learned);
  const learnedSet = useMemo(() => new Set(learned), [learned]);

  const category = (params.get("category") as CategoryKey | null) ?? null;
  const difficulty = (params.get("difficulty") as Difficulty | null) ?? null;
  const status = params.get("status"); // "learned" | "todo" | null
  const q = params.get("q")?.trim() ?? "";

  const filtered = useMemo(() => {
    return allProblems.filter((p) => {
      if (category && p.category !== category) return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      if (status === "learned" && !learnedSet.has(p.id)) return false;
      if (status === "todo" && learnedSet.has(p.id)) return false;
      if (q) {
        const lower = q.toLowerCase();
        if (
          !p.title.toLowerCase().includes(lower) &&
          !p.titleEn.toLowerCase().includes(lower) &&
          !String(p.id).includes(lower)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [category, difficulty, status, q, learnedSet]);

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value == null || value === "") next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  const clearAll = () => setParams(new URLSearchParams());

  const hasFilter = !!(category || difficulty || status || q);

  return (
    <div className="container max-w-[1400px] mx-auto py-12">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-ink-400 mb-3">
            §00 · Index
          </p>
          <h1 className="h-display text-5xl text-ink-100">
            题库 <span className="italic text-ink-300 text-3xl">Library</span>
          </h1>
          <p className="mt-3 text-ink-400">
            共 <span className="text-ink-100">{allProblems.length}</span> 题，当前筛选展示{" "}
            <span className="text-accent-gold">{filtered.length}</span> 题。
          </p>
        </div>
        {hasFilter && (
          <button onClick={clearAll} className="btn-ghost border-ink-700">
            <X className="h-3.5 w-3.5" strokeWidth={1.5} /> 清除筛选
          </button>
        )}
      </div>

      {/* 筛选区 */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <FilterGroup label="搜索">
            <input
              value={q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="题号 / 标题..."
              className="w-full bg-ink-900 border border-ink-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-accent-gold placeholder:text-ink-500"
            />
          </FilterGroup>

          <FilterGroup label="难度">
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((d) => (
                <Pill
                  key={d.key}
                  active={difficulty === d.key}
                  onClick={() => update("difficulty", difficulty === d.key ? null : d.key)}
                >
                  {d.label}
                </Pill>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label="学习状态">
            <div className="flex flex-wrap gap-2">
              <Pill active={status === "learned"} onClick={() => update("status", status === "learned" ? null : "learned")}>已学</Pill>
              <Pill active={status === "todo"} onClick={() => update("status", status === "todo" ? null : "todo")}>未学</Pill>
            </div>
          </FilterGroup>

          <FilterGroup label="分类">
            <div className="flex flex-col gap-1">
              {categories.map((c) => (
                <button
                  key={c.key}
                  onClick={() => update("category", category === c.key ? null : c.key)}
                  className={`text-left text-sm flex items-center justify-between px-2 py-1.5 rounded transition-colors ${
                    category === c.key
                      ? "bg-ink-800 text-accent-gold"
                      : "text-ink-300 hover:bg-ink-900 hover:text-ink-100"
                  }`}
                >
                  <span>{c.title}</span>
                  <span className="text-[10px] font-mono text-ink-500">
                    {String(c.order).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </FilterGroup>
        </aside>

        <div className="border-t border-ink-700">
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="h-display text-2xl text-ink-200">没有匹配的题目</p>
              <p className="text-sm text-ink-400 mt-2">试试清除一些筛选条件。</p>
            </div>
          ) : (
            filtered.map((p) => {
              const learned = learnedSet.has(p.id);
              const cat = categoryMap[p.category];
              return (
                <Link
                  key={p.id}
                  to={`/problems/${p.id}`}
                  className="group flex items-center gap-6 py-5 border-b border-ink-700 hover:bg-ink-900 px-2 -mx-2 transition-colors relative"
                >
                  <span className="absolute left-0 top-0 h-full w-[2px] bg-accent-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="font-mono text-sm text-ink-500 w-12 tabular-nums">
                    {String(p.id).padStart(3, "0")}
                  </span>
                  <span className="flex-shrink-0">
                    {learned ? (
                      <Check className="h-4 w-4 text-accent-gold" strokeWidth={1.8} />
                    ) : (
                      <Circle className="h-4 w-4 text-ink-600" strokeWidth={1.5} />
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span className="text-ink-100 group-hover:text-accent-gold transition-colors text-base">
                        {p.title}
                      </span>
                      <span className="text-xs font-mono text-ink-500 truncate">
                        {p.titleEn}
                      </span>
                    </div>
                  </div>
                  <span className="hidden sm:inline tag">{cat.title}</span>
                  <DifficultyBadge difficulty={p.difficulty} />
                  <ArrowUpRight className="h-4 w-4 text-ink-500 group-hover:text-accent-gold transition-colors" strokeWidth={1.5} />
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-mono tracking-[0.3em] uppercase text-ink-500 mb-3">
        {label}
      </p>
      {children}
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-xs border rounded-md transition-colors ${
        active
          ? "bg-accent-gold text-ink-950 border-accent-gold"
          : "border-ink-700 text-ink-300 hover:border-ink-500 hover:text-ink-100"
      }`}
    >
      {children}
    </button>
  );
}
