import type { CategoryKey } from "./categories";

export type Difficulty = "easy" | "medium" | "hard";
export type Language = "java" | "python" | "cpp" | "javascript" | "go";

export interface CodeSnippet {
  language: Language;
  code: string;
}

export interface Problem {
  id: number;
  title: string;
  titleEn: string;
  slug: string;
  difficulty: Difficulty;
  category: CategoryKey;
  description: string;
  approachOneLiner: string;
  approach: string;
  complexity: { time: string; space: string; note?: string };
  code: CodeSnippet[];
  related?: number[];
  leetcodeUrl: string;
}

export interface ProblemDetail {
  leetcodeUrl: string;
  description: string;
  approachOneLiner: string;
  approach: string;
  complexity: { time: string; space: string; note?: string };
  code: CodeSnippet[];
  related?: number[];
}

export type ProblemFull = Problem;

export const languageLabels: Record<Language, string> = {
  java: "Java",
  python: "Python",
  cpp: "C++",
  javascript: "JavaScript",
  go: "Go",
};

export const languageMonacoMap: Record<Language, string> = {
  java: "java",
  python: "python",
  cpp: "cpp",
  javascript: "javascript",
  go: "go",
};
