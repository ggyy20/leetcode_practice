import type { Difficulty } from "@/data/types";

const map: Record<Difficulty, { label: string; cls: string }> = {
  easy: { label: "简单", cls: "text-accent-easy border-accent-easy/40 bg-accent-easy/10" },
  medium: { label: "中等", cls: "text-accent-medium border-accent-medium/40 bg-accent-medium/10" },
  hard: { label: "困难", cls: "text-accent-hard border-accent-hard/40 bg-accent-hard/10" },
};

export default function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { label, cls } = map[difficulty];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono tracking-wider border rounded ${cls}`}>
      {label}
    </span>
  );
}
