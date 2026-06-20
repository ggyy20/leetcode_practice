import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 46,
    title: "全排列",
    titleEn: "Permutations",
    slug: "permutations",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/permutations/",
    description: `给定一个不含重复数字的数组 \`nums\`，返回其所有可能的全排列。

**示例：**
\`\`\`
输入: [1,2,3]
输出: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
\`\`\``,
    approachOneLiner: "回溯：用 used 标记每次选一个未使用的元素。",
    approach: `维护当前路径 \`path\` 与布尔数组 \`used\`：
- 当 \`path.size() == n\` 时把副本加入答案；
- 否则枚举所有 \`used[i] == false\` 的下标 \`i\`，把 \`nums[i]\` 加入 \`path\`，置 \`used[i] = true\`，递归后撤销。`,
    complexity: { time: "O(n·n!)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    List<List<Integer>> ans = new ArrayList<>();\n    public List<List<Integer>> permute(int[] nums) {\n        boolean[] used = new boolean[nums.length];\n        dfs(nums, used, new ArrayList<>());\n        return ans;\n    }\n    private void dfs(int[] a, boolean[] used, List<Integer> path) {\n        if (path.size() == a.length) { ans.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < a.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(a[i]);\n            dfs(a, used, path);\n            path.remove(path.size() - 1); used[i] = false;\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def permute(self, nums):\n        ans, n = [], len(nums)\n        used = [False] * n\n        path = []\n        def dfs():\n            if len(path) == n:\n                ans.append(path[:]); return\n            for i in range(n):\n                if used[i]: continue\n                used[i] = True; path.append(nums[i])\n                dfs()\n                path.pop(); used[i] = False\n        dfs()\n        return ans` },
      { language: "cpp", code: `class Solution {\n    vector<vector<int>> ans;\n    void dfs(vector<int>& a, vector<int>& path, vector<bool>& used) {\n        if (path.size() == a.size()) { ans.push_back(path); return; }\n        for (int i = 0; i < (int)a.size(); ++i) {\n            if (used[i]) continue;\n            used[i] = true; path.push_back(a[i]);\n            dfs(a, path, used);\n            path.pop_back(); used[i] = false;\n        }\n    }\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        vector<int> path; vector<bool> used(nums.size(), false);\n        dfs(nums, path, used);\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const permute = function(nums) {\n    const ans = [], used = new Array(nums.length).fill(false), path = [];\n    const dfs = () => {\n        if (path.length === nums.length) { ans.push([...path]); return; }\n        for (let i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.push(nums[i]);\n            dfs();\n            path.pop(); used[i] = false;\n        }\n    };\n    dfs();\n    return ans;\n};` },
      { language: "go", code: `func permute(nums []int) [][]int {\n    n := len(nums)\n    ans := [][]int{}\n    used := make([]bool, n)\n    path := []int{}\n    var dfs func()\n    dfs = func() {\n        if len(path) == n {\n            tmp := make([]int, n); copy(tmp, path)\n            ans = append(ans, tmp); return\n        }\n        for i := 0; i < n; i++ {\n            if used[i] { continue }\n            used[i] = true; path = append(path, nums[i])\n            dfs()\n            path = path[:len(path)-1]; used[i] = false\n        }\n    }\n    dfs()\n    return ans\n}` },
    ],
  },
  {
    id: 78,
    title: "子集",
    titleEn: "Subsets",
    slug: "subsets",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/subsets/",
    description: `给你一个整数数组 \`nums\`（元素互不相同），返回该数组所有可能的子集（幂集）。`,
    approachOneLiner: "回溯：按下标决定选或不选当前元素。",
    approach: `定义 \`dfs(i)\`：处理下标 \`i\` 之后的所有选择。
- 进入函数时把当前 \`path\` 加入答案；
- 枚举 \`j\` 从 \`i\` 到 \`n-1\`：把 \`nums[j]\` 加入 \`path\`，递归 \`dfs(j+1)\`，再撤销。`,
    complexity: { time: "O(n·2^n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    List<List<Integer>> ans = new ArrayList<>();\n    public List<List<Integer>> subsets(int[] nums) {\n        dfs(nums, 0, new ArrayList<>());\n        return ans;\n    }\n    private void dfs(int[] a, int i, List<Integer> path) {\n        ans.add(new ArrayList<>(path));\n        for (int j = i; j < a.length; j++) {\n            path.add(a[j]); dfs(a, j + 1, path); path.remove(path.size() - 1);\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def subsets(self, nums):\n        ans, path = [], []\n        def dfs(i):\n            ans.append(path[:])\n            for j in range(i, len(nums)):\n                path.append(nums[j]); dfs(j + 1); path.pop()\n        dfs(0)\n        return ans` },
      { language: "cpp", code: `class Solution {\n    vector<vector<int>> ans;\n    void dfs(vector<int>& a, int i, vector<int>& path) {\n        ans.push_back(path);\n        for (int j = i; j < (int)a.size(); ++j) {\n            path.push_back(a[j]); dfs(a, j + 1, path); path.pop_back();\n        }\n    }\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        vector<int> path; dfs(nums, 0, path); return ans;\n    }\n};` },
      { language: "javascript", code: `const subsets = function(nums) {\n    const ans = [], path = [];\n    const dfs = i => {\n        ans.push([...path]);\n        for (let j = i; j < nums.length; j++) {\n            path.push(nums[j]); dfs(j + 1); path.pop();\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
      { language: "go", code: `func subsets(nums []int) [][]int {\n    ans := [][]int{}\n    path := []int{}\n    var dfs func(i int)\n    dfs = func(i int) {\n        tmp := make([]int, len(path)); copy(tmp, path)\n        ans = append(ans, tmp)\n        for j := i; j < len(nums); j++ {\n            path = append(path, nums[j]); dfs(j + 1); path = path[:len(path)-1]\n        }\n    }\n    dfs(0)\n    return ans\n}` },
    ],
  },
  {
    id: 17,
    title: "电话号码的字母组合",
    titleEn: "Letter Combinations of a Phone Number",
    slug: "letter-combinations-of-a-phone-number",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/letter-combinations-of-a-phone-number/",
    description: `给定一个仅包含 2-9 数字的字符串 \`digits\`，返回所有它能表示的字母组合。\n\n字典：2→abc, 3→def, 4→ghi, 5→jkl, 6→mno, 7→pqrs, 8→tuv, 9→wxyz。`,
    approachOneLiner: "DFS 按数字位逐层枚举对应字母。",
    approach: `预存映射表。
\`dfs(i, path)\`：
- 若 \`i == digits.length\`：把 \`path\` 加入答案；
- 否则枚举 \`digits[i]\` 对应的所有字母 c：递归 \`dfs(i+1, path + c)\`。`,
    complexity: { time: "O(3^m·4^n)", space: "O(m+n)" },
    code: [
      { language: "java", code: `class Solution {\n    private static final String[] M = {\"\",\"\",\"abc\",\"def\",\"ghi\",\"jkl\",\"mno\",\"pqrs\",\"tuv\",\"wxyz\"};\n    public List<String> letterCombinations(String d) {\n        List<String> ans = new ArrayList<>();\n        if (d.isEmpty()) return ans;\n        dfs(d, 0, new StringBuilder(), ans);\n        return ans;\n    }\n    private void dfs(String d, int i, StringBuilder sb, List<String> ans) {\n        if (i == d.length()) { ans.add(sb.toString()); return; }\n        for (char c : M[d.charAt(i) - '0'].toCharArray()) {\n            sb.append(c); dfs(d, i + 1, sb, ans); sb.deleteCharAt(sb.length() - 1);\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def letterCombinations(self, digits):\n        if not digits: return []\n        m = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz']\n        ans, path = [], []\n        def dfs(i):\n            if i == len(digits):\n                ans.append(''.join(path)); return\n            for c in m[int(digits[i])]:\n                path.append(c); dfs(i + 1); path.pop()\n        dfs(0)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<string> letterCombinations(string d) {\n        vector<string> ans; if (d.empty()) return ans;\n        vector<string> M = {\"\",\"\",\"abc\",\"def\",\"ghi\",\"jkl\",\"mno\",\"pqrs\",\"tuv\",\"wxyz\"};\n        string path;\n        function<void(int)> dfs = [&](int i) {\n            if (i == (int)d.size()) { ans.push_back(path); return; }\n            for (char c : M[d[i] - '0']) { path.push_back(c); dfs(i + 1); path.pop_back(); }\n        };\n        dfs(0);\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const letterCombinations = function(d) {\n    if (!d) return [];\n    const M = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];\n    const ans = [], path = [];\n    const dfs = i => {\n        if (i === d.length) { ans.push(path.join('')); return; }\n        for (const c of M[d[i]]) { path.push(c); dfs(i + 1); path.pop(); }\n    };\n    dfs(0);\n    return ans;\n};` },
      { language: "go", code: `func letterCombinations(d string) []string {\n    if d == \"\" { return []string{} }\n    M := []string{\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"}\n    ans := []string{}\n    path := []byte{}\n    var dfs func(i int)\n    dfs = func(i int) {\n        if i == len(d) { ans = append(ans, string(path)); return }\n        for _, c := range M[d[i]-'0'] {\n            path = append(path, byte(c)); dfs(i + 1); path = path[:len(path)-1]\n        }\n    }\n    dfs(0)\n    return ans\n}` },
    ],
  },
  {
    id: 39,
    title: "组合总和",
    titleEn: "Combination Sum",
    slug: "combination-sum",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/combination-sum/",
    description: `给你一个无重复元素的整数数组 \`candidates\` 和一个目标值 \`target\`，找出 \`candidates\` 中可以使数字和为 \`target\` 的所有不同组合。每个数字可被无限次选取。`,
    approachOneLiner: "回溯并允许重复选择当前下标。",
    approach: `先（可选）把 candidates 排序便于剪枝。
\`dfs(start, remain)\`：
- 若 \`remain == 0\`：加入答案；
- 否则从 \`i = start\` 开始枚举，若 \`candidates[i] > remain\` 直接 break；
- 选 \`candidates[i]\`，递归 \`dfs(i, remain - candidates[i])\`（注意是 i 不是 i+1，允许重复使用）。`,
    complexity: { time: "指数级", space: "O(target)" },
    code: [
      { language: "java", code: `class Solution {\n    List<List<Integer>> ans = new ArrayList<>();\n    public List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        dfs(c, 0, target, new ArrayList<>());\n        return ans;\n    }\n    private void dfs(int[] c, int i, int rem, List<Integer> path) {\n        if (rem == 0) { ans.add(new ArrayList<>(path)); return; }\n        for (int j = i; j < c.length && c[j] <= rem; j++) {\n            path.add(c[j]);\n            dfs(c, j, rem - c[j], path);\n            path.remove(path.size() - 1);\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def combinationSum(self, c, target):\n        c.sort()\n        ans, path = [], []\n        def dfs(i, rem):\n            if rem == 0:\n                ans.append(path[:]); return\n            for j in range(i, len(c)):\n                if c[j] > rem: break\n                path.append(c[j]); dfs(j, rem - c[j]); path.pop()\n        dfs(0, target)\n        return ans` },
      { language: "cpp", code: `class Solution {\n    vector<vector<int>> ans;\n    void dfs(vector<int>& c, int i, int rem, vector<int>& path) {\n        if (rem == 0) { ans.push_back(path); return; }\n        for (int j = i; j < (int)c.size() && c[j] <= rem; ++j) {\n            path.push_back(c[j]); dfs(c, j, rem - c[j], path); path.pop_back();\n        }\n    }\npublic:\n    vector<vector<int>> combinationSum(vector<int>& c, int target) {\n        sort(c.begin(), c.end());\n        vector<int> path; dfs(c, 0, target, path); return ans;\n    }\n};` },
      { language: "javascript", code: `const combinationSum = function(c, target) {\n    c.sort((a, b) => a - b);\n    const ans = [], path = [];\n    const dfs = (i, rem) => {\n        if (rem === 0) { ans.push([...path]); return; }\n        for (let j = i; j < c.length && c[j] <= rem; j++) {\n            path.push(c[j]); dfs(j, rem - c[j]); path.pop();\n        }\n    };\n    dfs(0, target);\n    return ans;\n};` },
      { language: "go", code: `import \"sort\"\nfunc combinationSum(c []int, target int) [][]int {\n    sort.Ints(c)\n    ans := [][]int{}\n    path := []int{}\n    var dfs func(i, rem int)\n    dfs = func(i, rem int) {\n        if rem == 0 {\n            tmp := make([]int, len(path)); copy(tmp, path)\n            ans = append(ans, tmp); return\n        }\n        for j := i; j < len(c) && c[j] <= rem; j++ {\n            path = append(path, c[j]); dfs(j, rem - c[j]); path = path[:len(path)-1]\n        }\n    }\n    dfs(0, target)\n    return ans\n}` },
    ],
  },
  {
    id: 22,
    title: "括号生成",
    titleEn: "Generate Parentheses",
    slug: "generate-parentheses",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/generate-parentheses/",
    description: `数字 \`n\` 代表生成括号的对数，请你设计一个函数，用于生成所有可能的并且**有效**的括号组合。`,
    approachOneLiner: "DFS 记录已用左右括号数，左<n 可放左、右<左 可放右。",
    approach: `参数 \`open\`（已放左括号数）、\`close\`（已放右括号数）：
- \`open == n && close == n\`：加入答案；
- 若 \`open < n\`：放一个 \`(\`，递归；
- 若 \`close < open\`：放一个 \`)\`，递归。`,
    complexity: { time: "卡塔兰数", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<String> generateParenthesis(int n) {\n        List<String> ans = new ArrayList<>();\n        dfs(ans, new StringBuilder(), 0, 0, n);\n        return ans;\n    }\n    private void dfs(List<String> ans, StringBuilder sb, int open, int close, int n) {\n        if (sb.length() == n * 2) { ans.add(sb.toString()); return; }\n        if (open < n) { sb.append('('); dfs(ans, sb, open + 1, close, n); sb.deleteCharAt(sb.length() - 1); }\n        if (close < open) { sb.append(')'); dfs(ans, sb, open, close + 1, n); sb.deleteCharAt(sb.length() - 1); }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def generateParenthesis(self, n):\n        ans, path = [], []\n        def dfs(open_, close):\n            if len(path) == 2 * n:\n                ans.append(''.join(path)); return\n            if open_ < n:\n                path.append('('); dfs(open_ + 1, close); path.pop()\n            if close < open_:\n                path.append(')'); dfs(open_, close + 1); path.pop()\n        dfs(0, 0)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<string> generateParenthesis(int n) {\n        vector<string> ans; string path;\n        function<void(int,int)> dfs = [&](int o, int c) {\n            if ((int)path.size() == n * 2) { ans.push_back(path); return; }\n            if (o < n) { path.push_back('('); dfs(o + 1, c); path.pop_back(); }\n            if (c < o) { path.push_back(')'); dfs(o, c + 1); path.pop_back(); }\n        };\n        dfs(0, 0);\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const generateParenthesis = function(n) {\n    const ans = [], path = [];\n    const dfs = (o, c) => {\n        if (path.length === n * 2) { ans.push(path.join('')); return; }\n        if (o < n) { path.push('('); dfs(o + 1, c); path.pop(); }\n        if (c < o) { path.push(')'); dfs(o, c + 1); path.pop(); }\n    };\n    dfs(0, 0);\n    return ans;\n};` },
      { language: "go", code: `func generateParenthesis(n int) []string {\n    ans := []string{}\n    path := []byte{}\n    var dfs func(o, c int)\n    dfs = func(o, c int) {\n        if len(path) == n*2 { ans = append(ans, string(path)); return }\n        if o < n { path = append(path, '('); dfs(o+1, c); path = path[:len(path)-1] }\n        if c < o { path = append(path, ')'); dfs(o, c+1); path = path[:len(path)-1] }\n    }\n    dfs(0, 0)\n    return ans\n}` },
    ],
  },
  {
    id: 79,
    title: "单词搜索",
    titleEn: "Word Search",
    slug: "word-search",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/word-search/",
    description: `给定一个 m×n 字符网格 \`board\` 和一个单词 \`word\`，如果单词存在于网格中（按上下左右相邻方式连接，每个格子只能用一次），返回 true。`,
    approachOneLiner: "DFS 沿四方向回溯，访问后用临时字符标记防重入。",
    approach: `\`dfs(i, j, k)\`：
- 若 \`board[i][j] != word[k]\` 返回 false；
- 若 \`k == word.length-1\` 返回 true；
- 暂存 \`board[i][j]\`，置为特殊字符（如 \`#\`）；
- 在四方向递归 \`dfs(ni, nj, k+1)\`，任意一个为真即返回 true；
- 还原字符。`,
    complexity: { time: "O(mn·4^L)", space: "O(L)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean exist(char[][] b, String word) {\n        for (int i = 0; i < b.length; i++)\n            for (int j = 0; j < b[0].length; j++)\n                if (dfs(b, i, j, word, 0)) return true;\n        return false;\n    }\n    private boolean dfs(char[][] b, int i, int j, String w, int k) {\n        if (i < 0 || j < 0 || i >= b.length || j >= b[0].length || b[i][j] != w.charAt(k)) return false;\n        if (k == w.length() - 1) return true;\n        char t = b[i][j]; b[i][j] = '#';\n        boolean ok = dfs(b, i+1, j, w, k+1) || dfs(b, i-1, j, w, k+1) || dfs(b, i, j+1, w, k+1) || dfs(b, i, j-1, w, k+1);\n        b[i][j] = t;\n        return ok;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def exist(self, b, word):\n        R, C = len(b), len(b[0])\n        def dfs(i, j, k):\n            if i < 0 or j < 0 or i >= R or j >= C or b[i][j] != word[k]: return False\n            if k == len(word) - 1: return True\n            t = b[i][j]; b[i][j] = '#'\n            ok = dfs(i+1, j, k+1) or dfs(i-1, j, k+1) or dfs(i, j+1, k+1) or dfs(i, j-1, k+1)\n            b[i][j] = t\n            return ok\n        for i in range(R):\n            for j in range(C):\n                if dfs(i, j, 0): return True\n        return False` },
      { language: "cpp", code: `class Solution {\n    bool dfs(vector<vector<char>>& b, int i, int j, const string& w, int k) {\n        if (i < 0 || j < 0 || i >= (int)b.size() || j >= (int)b[0].size() || b[i][j] != w[k]) return false;\n        if (k == (int)w.size() - 1) return true;\n        char t = b[i][j]; b[i][j] = '#';\n        bool ok = dfs(b, i+1, j, w, k+1) || dfs(b, i-1, j, w, k+1) || dfs(b, i, j+1, w, k+1) || dfs(b, i, j-1, w, k+1);\n        b[i][j] = t;\n        return ok;\n    }\npublic:\n    bool exist(vector<vector<char>>& b, string word) {\n        for (int i = 0; i < (int)b.size(); ++i)\n            for (int j = 0; j < (int)b[0].size(); ++j)\n                if (dfs(b, i, j, word, 0)) return true;\n        return false;\n    }\n};` },
      { language: "javascript", code: `const exist = function(b, word) {\n    const R = b.length, C = b[0].length;\n    const dfs = (i, j, k) => {\n        if (i < 0 || j < 0 || i >= R || j >= C || b[i][j] !== word[k]) return false;\n        if (k === word.length - 1) return true;\n        const t = b[i][j]; b[i][j] = '#';\n        const ok = dfs(i+1, j, k+1) || dfs(i-1, j, k+1) || dfs(i, j+1, k+1) || dfs(i, j-1, k+1);\n        b[i][j] = t;\n        return ok;\n    };\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++)\n            if (dfs(i, j, 0)) return true;\n    return false;\n};` },
      { language: "go", code: `func exist(b [][]byte, word string) bool {\n    R, C := len(b), len(b[0])\n    var dfs func(i, j, k int) bool\n    dfs = func(i, j, k int) bool {\n        if i < 0 || j < 0 || i >= R || j >= C || b[i][j] != word[k] { return false }\n        if k == len(word)-1 { return true }\n        t := b[i][j]; b[i][j] = '#'\n        ok := dfs(i+1, j, k+1) || dfs(i-1, j, k+1) || dfs(i, j+1, k+1) || dfs(i, j-1, k+1)\n        b[i][j] = t\n        return ok\n    }\n    for i := 0; i < R; i++ {\n        for j := 0; j < C; j++ {\n            if dfs(i, j, 0) { return true }\n        }\n    }\n    return false\n}` },
    ],
  },
  {
    id: 131,
    title: "分割回文串",
    titleEn: "Palindrome Partitioning",
    slug: "palindrome-partitioning",
    difficulty: "medium",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/palindrome-partitioning/",
    description: `给你一个字符串 \`s\`，请你将 \`s\` 分割成一些子串，使每个子串都是回文串。返回 \`s\` 所有可能的分割方案。`,
    approachOneLiner: "回溯枚举切点，先校验每段是否回文。",
    approach: `\`dfs(i)\`：从下标 i 开始切分。
- 若 \`i == n\`：把 \`path\` 加入答案；
- 否则枚举 \`j\` 从 i 到 n-1：若 \`s[i..j]\` 是回文，则把该子串加入 \`path\`，递归 \`dfs(j+1)\`，再撤销。
判断回文可写成 \`l < r\` 双指针。`,
    complexity: { time: "O(n·2^n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    List<List<String>> ans = new ArrayList<>();\n    public List<List<String>> partition(String s) {\n        dfs(s, 0, new ArrayList<>());\n        return ans;\n    }\n    private void dfs(String s, int i, List<String> path) {\n        if (i == s.length()) { ans.add(new ArrayList<>(path)); return; }\n        for (int j = i; j < s.length(); j++) {\n            if (isPal(s, i, j)) {\n                path.add(s.substring(i, j + 1));\n                dfs(s, j + 1, path);\n                path.remove(path.size() - 1);\n            }\n        }\n    }\n    private boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def partition(self, s):\n        ans, path = [], []\n        def dfs(i):\n            if i == len(s):\n                ans.append(path[:]); return\n            for j in range(i, len(s)):\n                t = s[i:j+1]\n                if t == t[::-1]:\n                    path.append(t); dfs(j + 1); path.pop()\n        dfs(0)\n        return ans` },
      { language: "cpp", code: `class Solution {\n    bool isPal(const string& s, int l, int r) { while (l < r) if (s[l++] != s[r--]) return false; return true; }\n    vector<vector<string>> ans;\n    void dfs(const string& s, int i, vector<string>& path) {\n        if (i == (int)s.size()) { ans.push_back(path); return; }\n        for (int j = i; j < (int)s.size(); ++j) {\n            if (isPal(s, i, j)) {\n                path.push_back(s.substr(i, j - i + 1));\n                dfs(s, j + 1, path);\n                path.pop_back();\n            }\n        }\n    }\npublic:\n    vector<vector<string>> partition(string s) {\n        vector<string> path; dfs(s, 0, path); return ans;\n    }\n};` },
      { language: "javascript", code: `const partition = function(s) {\n    const ans = [], path = [];\n    const isPal = (l, r) => { while (l < r) if (s[l++] !== s[r--]) return false; return true; };\n    const dfs = i => {\n        if (i === s.length) { ans.push([...path]); return; }\n        for (let j = i; j < s.length; j++) {\n            if (isPal(i, j)) {\n                path.push(s.substring(i, j + 1));\n                dfs(j + 1);\n                path.pop();\n            }\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
      { language: "go", code: `func partition(s string) [][]string {\n    ans := [][]string{}\n    path := []string{}\n    isPal := func(l, r int) bool {\n        for l < r {\n            if s[l] != s[r] { return false }\n            l++; r--\n        }\n        return true\n    }\n    var dfs func(i int)\n    dfs = func(i int) {\n        if i == len(s) {\n            tmp := make([]string, len(path)); copy(tmp, path)\n            ans = append(ans, tmp); return\n        }\n        for j := i; j < len(s); j++ {\n            if isPal(i, j) {\n                path = append(path, s[i:j+1]); dfs(j + 1); path = path[:len(path)-1]\n            }\n        }\n    }\n    dfs(0)\n    return ans\n}` },
    ],
  },
  {
    id: 51,
    title: "N 皇后",
    titleEn: "N-Queens",
    slug: "n-queens",
    difficulty: "hard",
    category: "backtracking",
    leetcodeUrl: "https://leetcode.cn/problems/n-queens/",
    description: `按照国际象棋规则，皇后可以攻击同一行、同一列或同一斜线上的任何棋子。给你一个整数 \`n\`，返回所有不同的 N 皇后摆放方案。`,
    approachOneLiner: "按行回溯，用三个集合记录被攻击的列与两条对角线。",
    approach: `逐行 \`row\` 摆放皇后：
- 维护 \`cols\`、\`diag1\`（行+列）、\`diag2\`（行-列）三个集合；
- 枚举 \`col = 0..n-1\`，若三个集合都不命中则放置，递归到下一行；
- 行号到达 n 时构造棋盘字符串加入答案。`,
    complexity: { time: "O(n!)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    List<List<String>> ans = new ArrayList<>();\n    int n;\n    int[] cols;\n    boolean[] col, d1, d2;\n    public List<List<String>> solveNQueens(int N) {\n        n = N;\n        cols = new int[n];\n        col = new boolean[n];\n        d1 = new boolean[2*n]; d2 = new boolean[2*n];\n        dfs(0);\n        return ans;\n    }\n    private void dfs(int r) {\n        if (r == n) { ans.add(build()); return; }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r+c] || d2[r-c+n]) continue;\n            cols[r] = c;\n            col[c] = d1[r+c] = d2[r-c+n] = true;\n            dfs(r + 1);\n            col[c] = d1[r+c] = d2[r-c+n] = false;\n        }\n    }\n    private List<String> build() {\n        List<String> res = new ArrayList<>();\n        for (int r = 0; r < n; r++) {\n            char[] ch = new char[n]; Arrays.fill(ch, '.');\n            ch[cols[r]] = 'Q';\n            res.add(new String(ch));\n        }\n        return res;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def solveNQueens(self, n):\n        ans = []\n        cols, d1, d2 = set(), set(), set()\n        path = []\n        def dfs(r):\n            if r == n:\n                ans.append(['.'*c + 'Q' + '.'*(n-c-1) for c in path]); return\n            for c in range(n):\n                if c in cols or (r+c) in d1 or (r-c) in d2: continue\n                cols.add(c); d1.add(r+c); d2.add(r-c); path.append(c)\n                dfs(r + 1)\n                cols.remove(c); d1.remove(r+c); d2.remove(r-c); path.pop()\n        dfs(0)\n        return ans` },
      { language: "cpp", code: `class Solution {\n    vector<vector<string>> ans;\n    int n;\n    vector<int> cols;\n    vector<bool> col, d1, d2;\n    void dfs(int r) {\n        if (r == n) {\n            vector<string> board(n, string(n, '.'));\n            for (int i = 0; i < n; ++i) board[i][cols[i]] = 'Q';\n            ans.push_back(board);\n            return;\n        }\n        for (int c = 0; c < n; ++c) {\n            if (col[c] || d1[r+c] || d2[r-c+n]) continue;\n            cols[r] = c; col[c] = d1[r+c] = d2[r-c+n] = true;\n            dfs(r + 1);\n            col[c] = d1[r+c] = d2[r-c+n] = false;\n        }\n    }\npublic:\n    vector<vector<string>> solveNQueens(int N) {\n        n = N;\n        cols.assign(n, 0); col.assign(n, false); d1.assign(2*n, false); d2.assign(2*n, false);\n        dfs(0);\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const solveNQueens = function(n) {\n    const ans = [];\n    const cols = [], col = new Set(), d1 = new Set(), d2 = new Set();\n    const dfs = r => {\n        if (r === n) {\n            ans.push(cols.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));\n            return;\n        }\n        for (let c = 0; c < n; c++) {\n            if (col.has(c) || d1.has(r + c) || d2.has(r - c)) continue;\n            cols.push(c); col.add(c); d1.add(r + c); d2.add(r - c);\n            dfs(r + 1);\n            cols.pop(); col.delete(c); d1.delete(r + c); d2.delete(r - c);\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
      { language: "go", code: `import \"strings\"\nfunc solveNQueens(n int) [][]string {\n    ans := [][]string{}\n    cols := []int{}\n    col := make(map[int]bool); d1 := make(map[int]bool); d2 := make(map[int]bool)\n    var dfs func(r int)\n    dfs = func(r int) {\n        if r == n {\n            board := make([]string, n)\n            for i := 0; i < n; i++ {\n                board[i] = strings.Repeat(\".\", cols[i]) + \"Q\" + strings.Repeat(\".\", n-cols[i]-1)\n            }\n            ans = append(ans, board)\n            return\n        }\n        for c := 0; c < n; c++ {\n            if col[c] || d1[r+c] || d2[r-c] { continue }\n            cols = append(cols, c); col[c] = true; d1[r+c] = true; d2[r-c] = true\n            dfs(r + 1)\n            cols = cols[:len(cols)-1]; delete(col, c); delete(d1, r+c); delete(d2, r-c)\n        }\n    }\n    dfs(0)\n    return ans\n}` },
    ],
  },
];

