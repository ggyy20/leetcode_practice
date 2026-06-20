import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Circle,
  ExternalLink,
  Hash,
  Clock,
  HardDrive,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  allProblems,
  problemById,
  loadProblemDetail,
  isDetailed,
  makePlaceholder,
} from "@/data/problems";
import { categoryMap } from "@/data/categories";
import type { Language, ProblemDetail as ProblemDetailData } from "@/data/types";
import DifficultyBadge from "@/components/DifficultyBadge";
import CodeTabs from "@/components/CodeTabs";
import CollapsiblePanel from "@/components/CollapsiblePanel";
import CodeEditor from "@/components/CodeEditor";
import { useLearningStore } from "@/store/useLearningStore";
import { useShallow } from "zustand/react/shallow";

const defaultPanelVisibility = { approach: true, code: true } as const;

export default function ProblemDetail() {
  const { id } = useParams();
  const numericId = Number(id);
  const meta = problemById.get(numericId);
  const navigate = useNavigate();

  const {
    learned,
    toggleLearned,
    togglePanel,
    panelVisibility: panelVisibilityMap,
    setDraft,
    drafts,
  } = useLearningStore(
    useShallow((s) => ({
      learned: s.learned,
      toggleLearned: s.toggleLearned,
      togglePanel: s.togglePanel,
      panelVisibility: s.panelVisibility,
      setDraft: s.setDraft,
      drafts: s.drafts,
    })),
  );

  const learnedSet = useMemo(() => new Set(learned), [learned]);
  const panelVisibility = panelVisibilityMap[numericId] ?? defaultPanelVisibility;

  const [detail, setDetail] = useState<ProblemDetailData | null>(null);
  const [loading, setLoading] = useState(false);

  const [activeLang, setActiveLang] = useState<Language>("java");
  const [editorLang, setEditorLang] = useState<Language>("java");
  const [editorValue, setEditorValue] = useState<string>("");

  // 跳题时同步状态
  useEffect(() => {
    setActiveLang("java");
    setEditorLang("java");
  }, [numericId]);

  // 异步加载题目详情
  useEffect(() => {
    if (!meta) return;
    setLoading(true);
    setDetail(null);
    let cancelled = false;
    loadProblemDetail(numericId, meta.category).then((d) => {
      if (!cancelled) {
        setDetail(d);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [numericId, meta]);

  // 加载草稿或默认占位模板
  useEffect(() => {
    if (!meta) return;
    const draft = drafts[numericId]?.[editorLang];
    if (draft != null) {
      setEditorValue(draft);
    } else {
      setEditorValue(starterFor(editorLang, meta.title));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorLang, numericId, meta?.title]);

  const onEditorChange = (v: string) => {
    setEditorValue(v);
    setDraft(numericId, editorLang, v);
  };

  const idx = allProblems.findIndex((p) => p.id === numericId);
  const prev = idx > 0 ? allProblems[idx - 1] : null;
  const next =
    idx >= 0 && idx < allProblems.length - 1 ? allProblems[idx + 1] : null;

  if (!meta) {
    return (
      <div className="container max-w-3xl mx-auto py-24 text-center">
        <p className="h-display text-3xl text-ink-100">找不到这道题</p>
        <p className="mt-3 text-ink-400">题号 {id} 不在 Hot 100 题库中。</p>
        <Link to="/problems" className="btn mt-8">返回题库</Link>
      </div>
    );
  }

  const cat = categoryMap[meta.category];
  const isLearned = learnedSet.has(meta.id);
  const showEditor = !panelVisibility.approach || !panelVisibility.code;

  if (loading && isDetailed(numericId)) {
    return (
      <div className="container max-w-3xl mx-auto py-24 text-center">
        <p className="h-display text-3xl text-ink-100">加载中…</p>
        <p className="mt-3 text-ink-400">正在读取第 {id} 题讲解。</p>
      </div>
    );
  }

  const problem = detail ?? makePlaceholder(meta);

  const related = (problem.related ?? [])
    .map((rid) => problemById.get(rid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container max-w-[1500px] mx-auto py-10">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between mb-6 text-sm">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-ink-400 hover:text-ink-100"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} /> 返回
        </button>
        <div className="flex items-center gap-2">
          {prev && (
            <Link
              to={`/problems/${prev.id}`}
              className="btn-ghost border-ink-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline truncate max-w-[160px]">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link
              to={`/problems/${next.id}`}
              className="btn-ghost border-ink-700"
            >
              <span className="hidden sm:inline truncate max-w-[160px]">{next.title}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_minmax(0,1fr)] gap-10">
        {/* 左栏：题目详情 */}
        <article>
          <header className="border-b border-ink-700 pb-6 mb-6">
            <div className="flex items-center gap-3 text-sm text-ink-400 mb-3">
              <span className="inline-flex items-center gap-1 font-mono">
                <Hash className="h-3.5 w-3.5" strokeWidth={1.5} />
                {String(meta.id).padStart(3, "0")}
              </span>
              <span className="text-ink-600">/</span>
              <Link
                to={`/problems?category=${meta.category}`}
                className="hover:text-accent-gold"
              >
                {cat.title} · {cat.subtitle}
              </Link>
              <DifficultyBadge difficulty={meta.difficulty} />
              <a
                href={problem.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1 text-ink-300 hover:text-accent-gold"
              >
                LeetCode 原题{" "}
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
            <h1 className="h-display text-4xl lg:text-5xl text-ink-100 leading-tight">
              {meta.title}
            </h1>
            <p className="mt-2 text-ink-400 italic font-serif text-lg">{meta.titleEn}</p>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => toggleLearned(meta.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md border transition-colors ${
                  isLearned
                    ? "bg-accent-gold text-ink-950 border-accent-gold"
                    : "border-ink-600 text-ink-300 hover:border-ink-100 hover:text-ink-100"
                }`}
              >
                {isLearned ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2} /> 已掌握
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4" strokeWidth={1.5} /> 标记为已学
                  </>
                )}
              </button>
            </div>
          </header>

          <section className="mb-10">
            <SectionHeading no="01" title="题目描述" />
            <div className="prose-editorial">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{problem.description}</ReactMarkdown>
            </div>
          </section>

          <section className="mb-10">
            <SectionHeading no="02" title="复杂度分析" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose">
              <ComplexityBox
                icon={<Clock className="h-4 w-4" strokeWidth={1.5} />}
                label="时间复杂度"
                value={problem.complexity.time}
              />
              <ComplexityBox
                icon={<HardDrive className="h-4 w-4" strokeWidth={1.5} />}
                label="空间复杂度"
                value={problem.complexity.space}
              />
            </div>
            {problem.complexity.note && (
              <p className="mt-3 text-sm text-ink-400 italic">{problem.complexity.note}</p>
            )}
          </section>

          <section className="mb-10">
            <SectionHeading no="03" title="详细思路" />
            <div className="prose-editorial">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{problem.approach}</ReactMarkdown>
            </div>
          </section>

          {related.length > 0 && (
            <section>
              <SectionHeading no="04" title="相关题目" />
              <div className="flex flex-col gap-2">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/problems/${r.id}`}
                    className="flex items-center justify-between border border-ink-700 hover:border-accent-gold/50 hover:bg-ink-900 rounded-md px-4 py-3 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-ink-500">
                        {String(r.id).padStart(3, "0")}
                      </span>
                      <span className="text-ink-100">{r.title}</span>
                    </div>
                    <DifficultyBadge difficulty={r.difficulty} />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* 右栏：思路 + 代码 + 编辑器 */}
        <aside className="space-y-6 xl:sticky xl:top-20 xl:self-start xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto xl:pr-2">
          <CollapsiblePanel
            title="最优思路"
            subtitle="One-liner Insight"
            visible={panelVisibility.approach}
            onToggle={() => togglePanel(meta.id, "approach")}
            hiddenPlaceholder={
              <p className="text-sm text-ink-500 italic">
                思路已隐藏。请独立思考一下，再回来对照。
              </p>
            }
          >
            <p className="h-display text-2xl leading-snug text-ink-100">
              <span className="text-accent-gold">"</span>
              {problem.approachOneLiner}
              <span className="text-accent-gold">"</span>
            </p>
          </CollapsiblePanel>

          <CollapsiblePanel
            title="代码实现"
            subtitle={`Multi-language · ${problem.code.length} variants`}
            visible={panelVisibility.code}
            onToggle={() => togglePanel(meta.id, "code")}
            hiddenPlaceholder={
              <p className="text-sm text-ink-500 italic">
                代码已隐藏。请试着自己实现一下，下方有空白编辑器。
              </p>
            }
          >
            <CodeTabs
              snippets={problem.code}
              active={activeLang}
              onChange={setActiveLang}
            />
          </CollapsiblePanel>

          {showEditor && (
            <div className="animate-fade-up">
              <CodeEditor
                language={editorLang}
                onLanguageChange={(l) => setEditorLang(l)}
                value={editorValue}
                onChange={onEditorChange}
                starterTemplate={starterFor(editorLang, meta.title)}
              />
              <p className="mt-2 text-[11px] font-mono text-ink-500 text-right">
                草稿自动保存到本地浏览器
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function SectionHeading({ no, title }: { no: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 mb-4">
      <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-ink-500">
        §{no}
      </span>
      <h2 className="h-display text-2xl text-ink-100">{title}</h2>
      <div className="flex-1 h-px bg-ink-700" />
    </div>
  );
}

function ComplexityBox({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-ink-700 rounded-lg px-4 py-3 bg-ink-900/40 flex items-center gap-3">
      <span className="text-accent-gold">{icon}</span>
      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-ink-500">{label}</p>
        <p className="font-mono text-ink-100 text-base">{value}</p>
      </div>
    </div>
  );
}

function starterFor(lang: Language, title: string): string {
  const header = `// ${title}\n// 在此独立编码 — 编辑器仅作书写，不会运行或评测\n`;
  switch (lang) {
    case "java":
      return `${header}class Solution {\n    \n}\n`;
    case "python":
      return `# ${title}\n# 在此独立编码 — 编辑器仅作书写，不会运行或评测\nclass Solution:\n    pass\n`;
    case "cpp":
      return `${header}class Solution {\npublic:\n    \n};\n`;
    case "javascript":
      return `${header}var solution = function() {\n    \n};\n`;
    case "go":
      return `${header}package main\n\nfunc solution() {\n    \n}\n`;
  }
}
