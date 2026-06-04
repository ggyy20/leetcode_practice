export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-700">
      <div className="container max-w-[1400px] mx-auto py-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="h-display text-xl text-ink-100">100 Problems. One Path.</p>
          <p className="mt-2 text-sm text-ink-400 max-w-md">
            一个为算法学习者打造的精读站点。讲解持续更新，部分题目以"占位"形式提供，欢迎从最优思路开始自学。
          </p>
        </div>
        <div className="text-xs text-ink-500 font-mono uppercase tracking-widest">
          © {new Date().getFullYear()} · Hot 100 Reader
        </div>
      </div>
    </footer>
  );
}
