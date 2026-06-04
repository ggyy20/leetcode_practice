import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="container max-w-3xl mx-auto py-20">
      <p className="text-xs font-mono tracking-[0.3em] uppercase text-ink-400 mb-3">
        Colophon
      </p>
      <h1 className="h-display text-5xl text-ink-100">
        关于 <span className="italic">Hot 100</span>
      </h1>

      <div className="prose-editorial mt-10">
        <p>
          这是一份为算法学习者打造的<strong>诚实读物</strong>。它不试图替你刷题，
          而是帮你建立"先看懂题、再读最优思路、最后亲手实现"的良性循环。
        </p>

        <h2>题库来源</h2>
        <p>
          所有 100 道题目参照{" "}
          <a className="link" href="https://leetcode.cn/studyplan/top-100-liked/" target="_blank" rel="noreferrer">
            LeetCode 官方 Hot 100 学习计划
          </a>
          ，按 17 个分类组织，与原计划保持一致。题目讲解陆续整理中——已收录的部分提供完整的"一句话最优思路 + 5 种语言代码 + 复杂度分析"，
          其余题目以占位形式列出，供你跳转到 LeetCode 阅读原题。
        </p>

        <h2>阅读建议</h2>
        <ul>
          <li>看到一道题，先读题面，强迫自己思考 3 分钟；</li>
          <li>无思路时，先看右栏顶部"<strong>最优思路</strong>"那一句话，常常足够；</li>
          <li>仍卡壳，再展开"代码实现"对照阅读；</li>
          <li>都看懂了，<strong>把代码隐藏</strong>，进入纯净编码模式自己复现一遍。</li>
        </ul>

        <h2>关于编码模式</h2>
        <p>
          编辑器使用 Monaco（即 VS Code 同款）。<strong>仅供书写</strong>，不会编译、运行或评测；
          你写的内容会自动保存在浏览器本地，下次访问同一题目可以续写。
        </p>

        <h2>致谢</h2>
        <p>
          感谢 LeetCode 维护这套经典题单。本站讲解为个人整理，若发现错漏，欢迎指出。
        </p>
      </div>

      <div className="mt-12">
        <Link to="/problems" className="btn">
          开始阅读 <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
