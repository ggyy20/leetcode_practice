import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container max-w-3xl mx-auto py-32 text-center">
      <p className="text-[11px] font-mono tracking-[0.3em] uppercase text-ink-500">404</p>
      <h1 className="h-display text-7xl text-ink-100 mt-4">迷路了。</h1>
      <p className="mt-4 text-ink-400">这里没有题目，只有一片空白。</p>
      <Link to="/" className="btn mt-10 inline-flex">回到首页</Link>
    </div>
  );
}
