import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useState } from "react";

export default function NavBar() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    navigate(trimmed ? `/problems?q=${encodeURIComponent(trimmed)}` : "/problems");
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-ink-950/75 border-b border-ink-700">
      <div className="container max-w-[1400px] mx-auto flex items-center justify-between h-16">
        <Link to="/" className="flex items-baseline gap-2 group">
          <span className="h-display text-2xl text-ink-100 group-hover:text-accent-gold transition-colors">
            H<span className="text-accent-gold">·</span>100
          </span>
          <span className="hidden sm:inline text-[11px] tracking-[0.3em] uppercase text-ink-400">
            Algorithm Reader
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {[
            { to: "/", label: "首页", end: true },
            { to: "/problems", label: "题库" },
            { to: "/about", label: "关于" },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end as boolean | undefined}
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "text-ink-100 border-b border-accent-gold"
                    : "text-ink-300 hover:text-ink-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={onSubmit} className="hidden md:flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" strokeWidth={1.5} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索题号 / 题目名"
              className="pl-8 pr-3 py-1.5 w-60 text-sm bg-ink-900 border border-ink-700 rounded-md focus:outline-none focus:border-accent-gold placeholder:text-ink-500"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
