import { Link } from "react-router-dom";
import { useMemo } from "react";
import { ArrowRight, Sparkles, Code2, GitBranch } from "lucide-react";
import { categories } from "@/data/categories";
import { allProblems } from "@/data/problems";
import { useLearningStore } from "@/store/useLearningStore";

export default function Home() {
  const learned = useLearningStore((s) => s.learned);
  const learnedSet = useMemo(() => new Set(learned), [learned]);
  const total = allProblems.length;
  const learnedCount = allProblems.filter((p) => learnedSet.has(p.id)).length;
  const progress = total ? learnedCount / total : 0;

  return (
    <div className="bg-grain">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-ink-700">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="container max-w-[1400px] mx-auto py-24 lg:py-32 relative">
          <div className="flex items-center gap-3 mb-8">
            <span className="tag !text-accent-gold !border-accent-gold/40">
              <Sparkles className="h-3 w-3 mr-1" strokeWidth={1.5} /> Hot 100 Edition
            </span>
            <span className="text-xs font-mono tracking-widest text-ink-400">
              MMXXVI · ALGORITHM READER
            </span>
          </div>

          <h1 className="h-display text-[64px] sm:text-[88px] lg:text-[120px] leading-[0.95] text-ink-100">
            One Hundred
            <br />
            <span className="italic font-light">Problems</span>
            <span className="text-accent-gold">.</span>
            <br />
            One Path
            <span className="inline-block w-3 h-[0.85em] align-baseline ml-3 bg-accent-gold animate-blink" />
          </h1>

          <p className="mt-10 max-w-2xl text-ink-300 text-lg leading-relaxed">
            一份诚实的 LeetCode <span className="text-accent-gold">Hot 100</span> 阅读手册——
            <br className="hidden sm:block" />
            分类索引、最优思路一句话点题、多语言代码对照，以及一个安静的纯净编码模式。
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/problems" className="btn">
              开始刷题
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link to="/about" className="btn-ghost border-ink-700">
              关于本站
            </Link>
            <div className="ml-auto hidden md:flex items-center gap-6 text-sm text-ink-400">
              <Stat label="题目总数" value={`${total}`} />
              <Stat label="已学习" value={`${learnedCount}`} />
              <Stat label="进度" value={`${Math.round(progress * 100)}%`} />
            </div>
          </div>
        </div>
      </section>

      {/* PROGRESS RAIL */}
      <section className="border-b border-ink-700">
        <div className="container max-w-[1400px] mx-auto py-10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-ink-400">
              Learning Progress
            </p>
            <p className="text-xs font-mono text-ink-400">
              {learnedCount} / {total}
            </p>
          </div>
          <div className="h-1.5 w-full bg-ink-800 overflow-hidden">
            <div
              className="h-full bg-accent-gold transition-all duration-700"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container max-w-[1400px] mx-auto py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-ink-400 mb-3">
              §01 · Categories
            </p>
            <h2 className="h-display text-4xl lg:text-5xl text-ink-100">
              十七个分类，<span className="italic">一百道题</span>
            </h2>
            <p className="mt-3 text-ink-400 max-w-xl">
              参照 LeetCode 官方 Hot 100 学习计划的分组顺序，从哈希到技巧，循序渐进。
            </p>
          </div>
          <Link to="/problems" className="hidden sm:inline-flex items-center gap-2 text-sm text-ink-300 hover:text-accent-gold">
            查看全部题库 <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-ink-700">
          {categories.map((c) => {
            const inCat = allProblems.filter((p) => p.category === c.key);
            const learned = inCat.filter((p) => learnedSet.has(p.id)).length;
            const pct = inCat.length ? Math.round((learned / inCat.length) * 100) : 0;
            return (
              <Link
                key={c.key}
                to={`/problems?category=${c.key}`}
                className="group relative bg-ink-950 hover:bg-ink-900 transition-colors p-6 flex flex-col gap-3 min-h-[180px]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-mono tracking-widest text-ink-500">
                    {String(c.order).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-mono text-accent-gold/80">
                    {learned}/{inCat.length}
                  </span>
                </div>
                <div>
                  <h3 className="h-display text-2xl text-ink-100 group-hover:text-accent-gold transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-xs font-mono text-ink-500 mt-1">{c.subtitle}</p>
                </div>
                <p className="text-sm text-ink-300 leading-relaxed">{c.description}</p>
                <div className="mt-auto h-px bg-ink-700">
                  <div
                    className="h-full bg-accent-gold transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container max-w-[1400px] mx-auto py-20 border-t border-ink-700">
        <p className="text-xs font-mono tracking-[0.3em] uppercase text-ink-400 mb-3">
          §02 · How It Reads
        </p>
        <h2 className="h-display text-4xl lg:text-5xl text-ink-100 mb-12">
          阅读的三种 <span className="italic">姿态</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-700">
          <Stage
            no="i"
            icon={<Sparkles className="h-5 w-5" strokeWidth={1.5} />}
            title="一句话点题"
            desc="先用衬线大字读懂这道题真正的「巧」——最优思路写在卡片最上方，永远先于代码。"
          />
          <Stage
            no="ii"
            icon={<Code2 className="h-5 w-5" strokeWidth={1.5} />}
            title="五种语言对照"
            desc="Java / Python / C++ / JavaScript / Go 平行实现，鼠标一切，跟随你的母语。"
          />
          <Stage
            no="iii"
            icon={<GitBranch className="h-5 w-5" strokeWidth={1.5} />}
            title="纯净编码模式"
            desc="点击隐藏，思路与代码退场，一个安静的 Monaco 编辑器留给你——只编码，不运行。"
          />
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-end">
      <span className="h-display text-2xl text-ink-100">{value}</span>
      <span className="text-[11px] font-mono tracking-widest uppercase text-ink-500">
        {label}
      </span>
    </div>
  );
}

function Stage({
  no,
  icon,
  title,
  desc,
}: {
  no: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-ink-950 p-8 min-h-[220px] flex flex-col gap-4">
      <div className="flex items-center justify-between text-ink-400">
        <span className="text-xs font-mono uppercase tracking-widest">stage {no}</span>
        <span className="text-accent-gold">{icon}</span>
      </div>
      <h3 className="h-display text-2xl text-ink-100">{title}</h3>
      <p className="text-sm text-ink-300 leading-relaxed">{desc}</p>
    </div>
  );
}
