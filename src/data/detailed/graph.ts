import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 200,
    title: "岛屿数量",
    titleEn: "Number of Islands",
    slug: "number-of-islands",
    difficulty: "medium",
    category: "graph",
    leetcodeUrl: "https://leetcode.cn/problems/number-of-islands/",
    description: `给你一个由 \`'1'\`（陆地）和 \`'0'\`（水）组成的二维网格，请计算岛屿数量。岛屿由相邻的陆地连接，且四周被水包围。`,
    approachOneLiner: "遍历网格，遇到陆地就 DFS 把整片陆地标为已访问，岛屿数 +1。",
    approach: `双重循环扫描每个格子：
- 遇到 \`'1'\` 时答案 +1，并用 DFS（或 BFS）把与其连通的陆地全部置为 \`'0'\`，避免重复计数；
- DFS 在四个方向上扩展，越界或遇到水即返回。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int numIslands(char[][] g) {\n        int ans = 0;\n        for (int i = 0; i < g.length; i++)\n            for (int j = 0; j < g[0].length; j++)\n                if (g[i][j] == '1') { dfs(g, i, j); ans++; }\n        return ans;\n    }\n    private void dfs(char[][] g, int i, int j) {\n        if (i < 0 || j < 0 || i >= g.length || j >= g[0].length || g[i][j] != '1') return;\n        g[i][j] = '0';\n        dfs(g, i+1, j); dfs(g, i-1, j); dfs(g, i, j+1); dfs(g, i, j-1);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def numIslands(self, g):\n        R, C = len(g), len(g[0])\n        def dfs(i, j):\n            if i < 0 or j < 0 or i >= R or j >= C or g[i][j] != '1': return\n            g[i][j] = '0'\n            dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1)\n        ans = 0\n        for i in range(R):\n            for j in range(C):\n                if g[i][j] == '1':\n                    dfs(i, j); ans += 1\n        return ans` },
      { language: "cpp", code: `class Solution {\n    void dfs(vector<vector<char>>& g, int i, int j) {\n        if (i < 0 || j < 0 || i >= (int)g.size() || j >= (int)g[0].size() || g[i][j] != '1') return;\n        g[i][j] = '0';\n        dfs(g, i+1, j); dfs(g, i-1, j); dfs(g, i, j+1); dfs(g, i, j-1);\n    }\npublic:\n    int numIslands(vector<vector<char>>& g) {\n        int ans = 0;\n        for (int i = 0; i < (int)g.size(); ++i)\n            for (int j = 0; j < (int)g[0].size(); ++j)\n                if (g[i][j] == '1') { dfs(g, i, j); ++ans; }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const numIslands = function(g) {\n    const R = g.length, C = g[0].length;\n    const dfs = (i, j) => {\n        if (i < 0 || j < 0 || i >= R || j >= C || g[i][j] !== '1') return;\n        g[i][j] = '0';\n        dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1);\n    };\n    let ans = 0;\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++)\n            if (g[i][j] === '1') { dfs(i, j); ans++; }\n    return ans;\n};` },
      { language: "go", code: `func numIslands(g [][]byte) int {\n    R, C := len(g), len(g[0])\n    var dfs func(i, j int)\n    dfs = func(i, j int) {\n        if i < 0 || j < 0 || i >= R || j >= C || g[i][j] != '1' { return }\n        g[i][j] = '0'\n        dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1)\n    }\n    ans := 0\n    for i := 0; i < R; i++ {\n        for j := 0; j < C; j++ {\n            if g[i][j] == '1' { dfs(i, j); ans++ }\n        }\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 994,
    title: "腐烂的橘子",
    titleEn: "Rotting Oranges",
    slug: "rotting-oranges",
    difficulty: "medium",
    category: "graph",
    leetcodeUrl: "https://leetcode.cn/problems/rotting-oranges/",
    description: `网格中每个单元格有三种状态：\`0\`（空）、\`1\`（新鲜橘子）、\`2\`（腐烂橘子）。每分钟，腐烂橘子四向感染相邻新鲜橘子。求所有橘子腐烂的最少分钟数；若不可能则返回 -1。`,
    approachOneLiner: "多源 BFS，从所有腐烂橘子同时出发计算扩散层数。",
    approach: `把所有腐烂橘子的位置先放入队列，并统计新鲜橘子数。
- 进行 BFS，每一层代表一分钟；
- 从队列里取出当前层所有腐烂橘子，向四方向扩散，把可感染的新鲜橘子置为 2 入队，并减少新鲜计数；
- 整个 BFS 结束后若仍有新鲜橘子，返回 -1，否则返回扩散层数 - 1（首层是初始状态）。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, t = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int i = 0; i < R; i++)\n            for (int j = 0; j < C; j++) {\n                if (g[i][j] == 2) q.offer(new int[]{i, j});\n                else if (g[i][j] == 1) fresh++;\n            }\n        int[][] D = {{1,0},{-1,0},{0,1},{0,-1}};\n        while (!q.isEmpty() && fresh > 0) {\n            int sz = q.size();\n            for (int k = 0; k < sz; k++) {\n                int[] p = q.poll();\n                for (int[] d : D) {\n                    int ni = p[0]+d[0], nj = p[1]+d[1];\n                    if (ni>=0&&nj>=0&&ni<R&&nj<C&&g[ni][nj]==1) { g[ni][nj]=2; fresh--; q.offer(new int[]{ni,nj}); }\n                }\n            }\n            t++;\n        }\n        return fresh == 0 ? t : -1;\n    }\n}` },
      { language: "python", code: `from collections import deque\nclass Solution:\n    def orangesRotting(self, g):\n        R, C = len(g), len(g[0])\n        q = deque(); fresh = 0\n        for i in range(R):\n            for j in range(C):\n                if g[i][j] == 2: q.append((i, j))\n                elif g[i][j] == 1: fresh += 1\n        t = 0\n        while q and fresh:\n            for _ in range(len(q)):\n                i, j = q.popleft()\n                for di, dj in ((1,0),(-1,0),(0,1),(0,-1)):\n                    ni, nj = i+di, j+dj\n                    if 0 <= ni < R and 0 <= nj < C and g[ni][nj] == 1:\n                        g[ni][nj] = 2; fresh -= 1; q.append((ni, nj))\n            t += 1\n        return t if fresh == 0 else -1` },
      { language: "cpp", code: `class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& g) {\n        int R = g.size(), C = g[0].size(), fresh = 0, t = 0;\n        queue<pair<int,int>> q;\n        for (int i = 0; i < R; ++i)\n            for (int j = 0; j < C; ++j) {\n                if (g[i][j] == 2) q.emplace(i, j);\n                else if (g[i][j] == 1) ++fresh;\n            }\n        int D[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};\n        while (!q.empty() && fresh) {\n            int sz = q.size();\n            while (sz--) {\n                auto [i, j] = q.front(); q.pop();\n                for (auto& d : D) {\n                    int ni = i+d[0], nj = j+d[1];\n                    if (ni>=0&&nj>=0&&ni<R&&nj<C&&g[ni][nj]==1) { g[ni][nj]=2; --fresh; q.emplace(ni,nj); }\n                }\n            }\n            ++t;\n        }\n        return fresh == 0 ? t : -1;\n    }\n};` },
      { language: "javascript", code: `const orangesRotting = function(g) {\n    const R = g.length, C = g[0].length;\n    const q = []; let fresh = 0;\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++) {\n            if (g[i][j] === 2) q.push([i, j]);\n            else if (g[i][j] === 1) fresh++;\n        }\n    let t = 0;\n    const D = [[1,0],[-1,0],[0,1],[0,-1]];\n    while (q.length && fresh) {\n        const sz = q.length;\n        for (let k = 0; k < sz; k++) {\n            const [i, j] = q.shift();\n            for (const [di, dj] of D) {\n                const ni = i+di, nj = j+dj;\n                if (ni>=0&&nj>=0&&ni<R&&nj<C&&g[ni][nj]===1) { g[ni][nj]=2; fresh--; q.push([ni,nj]); }\n            }\n        }\n        t++;\n    }\n    return fresh === 0 ? t : -1;\n};` },
      { language: "go", code: `func orangesRotting(g [][]int) int {\n    R, C := len(g), len(g[0])\n    type pt struct{ i, j int }\n    q := []pt{}; fresh := 0\n    for i := 0; i < R; i++ {\n        for j := 0; j < C; j++ {\n            if g[i][j] == 2 { q = append(q, pt{i, j}) }\n            if g[i][j] == 1 { fresh++ }\n        }\n    }\n    D := [4][2]int{{1,0},{-1,0},{0,1},{0,-1}}\n    t := 0\n    for len(q) > 0 && fresh > 0 {\n        sz := len(q)\n        for k := 0; k < sz; k++ {\n            p := q[0]; q = q[1:]\n            for _, d := range D {\n                ni, nj := p.i+d[0], p.j+d[1]\n                if ni >= 0 && nj >= 0 && ni < R && nj < C && g[ni][nj] == 1 {\n                    g[ni][nj] = 2; fresh--; q = append(q, pt{ni, nj})\n                }\n            }\n        }\n        t++\n    }\n    if fresh == 0 { return t }\n    return -1\n}` },
    ],
  },
  {
    id: 207,
    title: "课程表",
    titleEn: "Course Schedule",
    slug: "course-schedule",
    difficulty: "medium",
    category: "graph",
    leetcodeUrl: "https://leetcode.cn/problems/course-schedule/",
    description: `共有 \`numCourses\` 门课程，给出选修依赖列表 \`prerequisites[i] = [a, b]\` 表示选 a 必须先选 b。判断是否可以完成所有课程。`,
    approachOneLiner: "拓扑排序：维护入度并 BFS，能依次清空入度即可。",
    approach: `**Kahn 算法**：
- 建图：邻接表 + 每个节点入度数组；
- 把所有入度为 0 的节点入队；
- 出队 \`u\`，遍历后继 \`v\`，把 \`v\` 入度减 1；若变为 0 入队；
- 统计出队的总节点数；如果等于课程数则无环可完成，否则存在循环依赖返回 false。`,
    complexity: { time: "O(V+E)", space: "O(V+E)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean canFinish(int n, int[][] pre) {\n        List<List<Integer>> g = new ArrayList<>();\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        int[] in = new int[n];\n        for (int[] p : pre) { g.get(p[1]).add(p[0]); in[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (in[i] == 0) q.offer(i);\n        int cnt = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); cnt++;\n            for (int v : g.get(u)) if (--in[v] == 0) q.offer(v);\n        }\n        return cnt == n;\n    }\n}` },
      { language: "python", code: `from collections import deque\nclass Solution:\n    def canFinish(self, n, pre):\n        g = [[] for _ in range(n)]\n        ind = [0] * n\n        for a, b in pre:\n            g[b].append(a); ind[a] += 1\n        q = deque(i for i in range(n) if ind[i] == 0)\n        cnt = 0\n        while q:\n            u = q.popleft(); cnt += 1\n            for v in g[u]:\n                ind[v] -= 1\n                if ind[v] == 0: q.append(v)\n        return cnt == n` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool canFinish(int n, vector<vector<int>>& pre) {\n        vector<vector<int>> g(n);\n        vector<int> in(n, 0);\n        for (auto& p : pre) { g[p[1]].push_back(p[0]); ++in[p[0]]; }\n        queue<int> q;\n        for (int i = 0; i < n; ++i) if (in[i] == 0) q.push(i);\n        int cnt = 0;\n        while (!q.empty()) {\n            int u = q.front(); q.pop(); ++cnt;\n            for (int v : g[u]) if (--in[v] == 0) q.push(v);\n        }\n        return cnt == n;\n    }\n};` },
      { language: "javascript", code: `const canFinish = function(n, pre) {\n    const g = Array.from({length: n}, () => []);\n    const ind = new Array(n).fill(0);\n    for (const [a, b] of pre) { g[b].push(a); ind[a]++; }\n    const q = [];\n    for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);\n    let cnt = 0;\n    while (q.length) {\n        const u = q.shift(); cnt++;\n        for (const v of g[u]) if (--ind[v] === 0) q.push(v);\n    }\n    return cnt === n;\n};` },
      { language: "go", code: `func canFinish(n int, pre [][]int) bool {\n    g := make([][]int, n)\n    in := make([]int, n)\n    for _, p := range pre { g[p[1]] = append(g[p[1]], p[0]); in[p[0]]++ }\n    q := []int{}\n    for i := 0; i < n; i++ { if in[i] == 0 { q = append(q, i) } }\n    cnt := 0\n    for len(q) > 0 {\n        u := q[0]; q = q[1:]; cnt++\n        for _, v := range g[u] {\n            in[v]--\n            if in[v] == 0 { q = append(q, v) }\n        }\n    }\n    return cnt == n\n}` },
    ],
  },
  {
    id: 208,
    title: "实现 Trie (前缀树)",
    titleEn: "Implement Trie (Prefix Tree)",
    slug: "implement-trie-prefix-tree",
    difficulty: "medium",
    category: "graph",
    leetcodeUrl: "https://leetcode.cn/problems/implement-trie-prefix-tree/",
    description: `请你实现 Trie（前缀树），支持以下操作：\n- \`insert(word)\` 插入字符串；\n- \`search(word)\` 判断字符串是否存在；\n- \`startsWith(prefix)\` 判断是否存在以 prefix 开头的字符串。`,
    approachOneLiner: "每个节点维护 26 个子节点指针与 isEnd 标记。",
    approach: `节点结构：
- \`children[26]\` 子节点数组；
- \`isEnd\` 表示从根到此是否构成完整单词。
\`insert\`：沿字符走，若子节点不存在则新建，最后置 \`isEnd = true\`。
\`search/startsWith\`：沿字符走，遇到空指针返回 false；search 还需 \`isEnd\` 为 true。`,
    complexity: { time: "O(L)", space: "O(Σ·N)" },
    code: [
      { language: "java", code: `class Trie {\n    private Trie[] ch = new Trie[26];\n    private boolean isEnd = false;\n    public void insert(String word) {\n        Trie cur = this;\n        for (char c : word.toCharArray()) {\n            int i = c - 'a';\n            if (cur.ch[i] == null) cur.ch[i] = new Trie();\n            cur = cur.ch[i];\n        }\n        cur.isEnd = true;\n    }\n    public boolean search(String word) {\n        Trie n = find(word);\n        return n != null && n.isEnd;\n    }\n    public boolean startsWith(String prefix) { return find(prefix) != null; }\n    private Trie find(String s) {\n        Trie cur = this;\n        for (char c : s.toCharArray()) {\n            int i = c - 'a';\n            if (cur.ch[i] == null) return null;\n            cur = cur.ch[i];\n        }\n        return cur;\n    }\n}` },
      { language: "python", code: `class Trie:\n    def __init__(self):\n        self.ch = {}\n        self.end = False\n    def insert(self, word):\n        cur = self\n        for c in word:\n            if c not in cur.ch: cur.ch[c] = Trie()\n            cur = cur.ch[c]\n        cur.end = True\n    def _find(self, s):\n        cur = self\n        for c in s:\n            if c not in cur.ch: return None\n            cur = cur.ch[c]\n        return cur\n    def search(self, word):\n        n = self._find(word)\n        return n is not None and n.end\n    def startsWith(self, prefix):\n        return self._find(prefix) is not None` },
      { language: "cpp", code: `class Trie {\n    Trie* ch[26] = {};\n    bool end = false;\n    Trie* find(const string& s) {\n        auto cur = this;\n        for (char c : s) {\n            int i = c - 'a';\n            if (!cur->ch[i]) return nullptr;\n            cur = cur->ch[i];\n        }\n        return cur;\n    }\npublic:\n    void insert(string word) {\n        auto cur = this;\n        for (char c : word) {\n            int i = c - 'a';\n            if (!cur->ch[i]) cur->ch[i] = new Trie();\n            cur = cur->ch[i];\n        }\n        cur->end = true;\n    }\n    bool search(string word) { auto n = find(word); return n && n->end; }\n    bool startsWith(string prefix) { return find(prefix) != nullptr; }\n};` },
      { language: "javascript", code: `const Trie = function() {\n    this.ch = {};\n    this.end = false;\n};\nTrie.prototype.insert = function(word) {\n    let cur = this;\n    for (const c of word) {\n        if (!cur.ch[c]) cur.ch[c] = new Trie();\n        cur = cur.ch[c];\n    }\n    cur.end = true;\n};\nTrie.prototype._find = function(s) {\n    let cur = this;\n    for (const c of s) {\n        if (!cur.ch[c]) return null;\n        cur = cur.ch[c];\n    }\n    return cur;\n};\nTrie.prototype.search = function(word) { const n = this._find(word); return !!n && n.end; };\nTrie.prototype.startsWith = function(prefix) { return this._find(prefix) !== null; };` },
      { language: "go", code: `type Trie struct {\n    ch [26]*Trie\n    end bool\n}\nfunc Constructor() Trie { return Trie{} }\nfunc (t *Trie) Insert(word string) {\n    cur := t\n    for _, c := range word {\n        i := c - 'a'\n        if cur.ch[i] == nil { cur.ch[i] = &Trie{} }\n        cur = cur.ch[i]\n    }\n    cur.end = true\n}\nfunc (t *Trie) find(s string) *Trie {\n    cur := t\n    for _, c := range s {\n        i := c - 'a'\n        if cur.ch[i] == nil { return nil }\n        cur = cur.ch[i]\n    }\n    return cur\n}\nfunc (t *Trie) Search(word string) bool { n := t.find(word); return n != nil && n.end }\nfunc (t *Trie) StartsWith(prefix string) bool { return t.find(prefix) != nil }` },
    ],
  },

];

