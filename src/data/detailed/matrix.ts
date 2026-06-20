import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 73,
    title: "矩阵置零",
    titleEn: "Set Matrix Zeroes",
    slug: "set-matrix-zeroes",
    difficulty: "medium",
    category: "matrix",
    leetcodeUrl: "https://leetcode.cn/problems/set-matrix-zeroes/",
    description: `给定一个 m×n 的矩阵，如果某个元素为 0，则将它所在的整行整列都置为 0。请使用**原地**算法。

**示例：**
\`\`\`
输入: [[1,1,1],[1,0,1],[1,1,1]]
输出: [[1,0,1],[0,0,0],[1,0,1]]
\`\`\``,
    approachOneLiner: "用首行首列做标记数组，先记录再回填。",
    approach: `先单独判断首行、首列是否本身含 0（用两个布尔量记录）。
然后扫描其余元素：若 \`mat[i][j] == 0\`，则把 \`mat[i][0]\` 与 \`mat[0][j]\` 置为 0 作为标记。
再次遍历内部，根据首行首列的标记把对应元素置零。
最后根据初始记录决定是否清零首行/首列。`,
    complexity: { time: "O(mn)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void setZeroes(int[][] m) {\n        int R = m.length, C = m[0].length;\n        boolean fr = false, fc = false;\n        for (int j = 0; j < C; j++) if (m[0][j] == 0) fr = true;\n        for (int i = 0; i < R; i++) if (m[i][0] == 0) fc = true;\n        for (int i = 1; i < R; i++)\n            for (int j = 1; j < C; j++)\n                if (m[i][j] == 0) { m[i][0] = 0; m[0][j] = 0; }\n        for (int i = 1; i < R; i++)\n            for (int j = 1; j < C; j++)\n                if (m[i][0] == 0 || m[0][j] == 0) m[i][j] = 0;\n        if (fr) for (int j = 0; j < C; j++) m[0][j] = 0;\n        if (fc) for (int i = 0; i < R; i++) m[i][0] = 0;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def setZeroes(self, m):\n        R, C = len(m), len(m[0])\n        fr = any(m[0][j] == 0 for j in range(C))\n        fc = any(m[i][0] == 0 for i in range(R))\n        for i in range(1, R):\n            for j in range(1, C):\n                if m[i][j] == 0:\n                    m[i][0] = m[0][j] = 0\n        for i in range(1, R):\n            for j in range(1, C):\n                if m[i][0] == 0 or m[0][j] == 0:\n                    m[i][j] = 0\n        if fr:\n            for j in range(C): m[0][j] = 0\n        if fc:\n            for i in range(R): m[i][0] = 0` },
      { language: "cpp", code: `class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& m) {\n        int R = m.size(), C = m[0].size();\n        bool fr = false, fc = false;\n        for (int j = 0; j < C; ++j) if (!m[0][j]) fr = true;\n        for (int i = 0; i < R; ++i) if (!m[i][0]) fc = true;\n        for (int i = 1; i < R; ++i)\n            for (int j = 1; j < C; ++j)\n                if (!m[i][j]) { m[i][0] = 0; m[0][j] = 0; }\n        for (int i = 1; i < R; ++i)\n            for (int j = 1; j < C; ++j)\n                if (!m[i][0] || !m[0][j]) m[i][j] = 0;\n        if (fr) for (int j = 0; j < C; ++j) m[0][j] = 0;\n        if (fc) for (int i = 0; i < R; ++i) m[i][0] = 0;\n    }\n};` },
      { language: "javascript", code: `const setZeroes = function(m) {\n    const R = m.length, C = m[0].length;\n    let fr = false, fc = false;\n    for (let j = 0; j < C; j++) if (m[0][j] === 0) fr = true;\n    for (let i = 0; i < R; i++) if (m[i][0] === 0) fc = true;\n    for (let i = 1; i < R; i++)\n        for (let j = 1; j < C; j++)\n            if (m[i][j] === 0) { m[i][0] = 0; m[0][j] = 0; }\n    for (let i = 1; i < R; i++)\n        for (let j = 1; j < C; j++)\n            if (m[i][0] === 0 || m[0][j] === 0) m[i][j] = 0;\n    if (fr) for (let j = 0; j < C; j++) m[0][j] = 0;\n    if (fc) for (let i = 0; i < R; i++) m[i][0] = 0;\n};` },
      { language: "go", code: `func setZeroes(m [][]int) {\n    R, C := len(m), len(m[0])\n    fr, fc := false, false\n    for j := 0; j < C; j++ { if m[0][j] == 0 { fr = true } }\n    for i := 0; i < R; i++ { if m[i][0] == 0 { fc = true } }\n    for i := 1; i < R; i++ {\n        for j := 1; j < C; j++ {\n            if m[i][j] == 0 { m[i][0] = 0; m[0][j] = 0 }\n        }\n    }\n    for i := 1; i < R; i++ {\n        for j := 1; j < C; j++ {\n            if m[i][0] == 0 || m[0][j] == 0 { m[i][j] = 0 }\n        }\n    }\n    if fr { for j := 0; j < C; j++ { m[0][j] = 0 } }\n    if fc { for i := 0; i < R; i++ { m[i][0] = 0 } }\n}` },
    ],
  },
  {
    id: 54,
    title: "螺旋矩阵",
    titleEn: "Spiral Matrix",
    slug: "spiral-matrix",
    difficulty: "medium",
    category: "matrix",
    leetcodeUrl: "https://leetcode.cn/problems/spiral-matrix/",
    description: `给你一个 m×n 的矩阵，请按**顺时针螺旋顺序**返回矩阵中的所有元素。

**示例：**
\`\`\`
输入: [[1,2,3],[4,5,6],[7,8,9]]
输出: [1,2,3,6,9,8,7,4,5]
\`\`\``,
    approachOneLiner: "维护四个边界 top/bottom/left/right，按层向内推进。",
    approach: `用四个变量 \`top, bottom, left, right\` 圈出当前未访问的矩形。
- 沿上边从左到右，\`top++\`；
- 沿右边从上到下，\`right--\`；
- 若仍合法，沿下边从右到左，\`bottom--\`；
- 若仍合法，沿左边从下到上，\`left++\`；
直到收缩到边界交错为止。`,
    complexity: { time: "O(mn)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<Integer> spiralOrder(int[][] m) {\n        List<Integer> ans = new ArrayList<>();\n        int t = 0, b = m.length - 1, l = 0, r = m[0].length - 1;\n        while (t <= b && l <= r) {\n            for (int j = l; j <= r; j++) ans.add(m[t][j]); t++;\n            for (int i = t; i <= b; i++) ans.add(m[i][r]); r--;\n            if (t <= b) for (int j = r; j >= l; j--) ans.add(m[b][j]);\n            b--;\n            if (l <= r) for (int i = b; i >= t; i--) ans.add(m[i][l]);\n            l++;\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def spiralOrder(self, m):\n        ans = []\n        t, b, l, r = 0, len(m) - 1, 0, len(m[0]) - 1\n        while t <= b and l <= r:\n            for j in range(l, r + 1): ans.append(m[t][j])\n            t += 1\n            for i in range(t, b + 1): ans.append(m[i][r])\n            r -= 1\n            if t <= b:\n                for j in range(r, l - 1, -1): ans.append(m[b][j])\n            b -= 1\n            if l <= r:\n                for i in range(b, t - 1, -1): ans.append(m[i][l])\n            l += 1\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& m) {\n        vector<int> ans;\n        int t = 0, b = m.size() - 1, l = 0, r = m[0].size() - 1;\n        while (t <= b && l <= r) {\n            for (int j = l; j <= r; ++j) ans.push_back(m[t][j]); ++t;\n            for (int i = t; i <= b; ++i) ans.push_back(m[i][r]); --r;\n            if (t <= b) for (int j = r; j >= l; --j) ans.push_back(m[b][j]);\n            --b;\n            if (l <= r) for (int i = b; i >= t; --i) ans.push_back(m[i][l]);\n            ++l;\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const spiralOrder = function(m) {\n    const ans = [];\n    let t = 0, b = m.length - 1, l = 0, r = m[0].length - 1;\n    while (t <= b && l <= r) {\n        for (let j = l; j <= r; j++) ans.push(m[t][j]); t++;\n        for (let i = t; i <= b; i++) ans.push(m[i][r]); r--;\n        if (t <= b) for (let j = r; j >= l; j--) ans.push(m[b][j]);\n        b--;\n        if (l <= r) for (let i = b; i >= t; i--) ans.push(m[i][l]);\n        l++;\n    }\n    return ans;\n};` },
      { language: "go", code: `func spiralOrder(m [][]int) []int {\n    ans := []int{}\n    t, b, l, r := 0, len(m)-1, 0, len(m[0])-1\n    for t <= b && l <= r {\n        for j := l; j <= r; j++ { ans = append(ans, m[t][j]) }\n        t++\n        for i := t; i <= b; i++ { ans = append(ans, m[i][r]) }\n        r--\n        if t <= b { for j := r; j >= l; j-- { ans = append(ans, m[b][j]) } }\n        b--\n        if l <= r { for i := b; i >= t; i-- { ans = append(ans, m[i][l]) } }\n        l++\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 48,
    title: "旋转图像",
    titleEn: "Rotate Image",
    slug: "rotate-image",
    difficulty: "medium",
    category: "matrix",
    leetcodeUrl: "https://leetcode.cn/problems/rotate-image/",
    description: `给定一个 n×n 的二维矩阵 \`matrix\` 表示图像，请将该图像顺时针旋转 90 度。要求**原地**完成。

**示例：**
\`\`\`
输入: [[1,2,3],[4,5,6],[7,8,9]]
输出: [[7,4,1],[8,5,2],[9,6,3]]
\`\`\``,
    approachOneLiner: "先沿主对角线转置，再水平翻转每行。",
    approach: `顺时针 90° 等价于：
1. **转置**：交换 \`mat[i][j]\` 与 \`mat[j][i]\`（仅遍历上三角即可）；
2. **水平翻转**：对每一行，将其元素左右对调。
两步均为原地操作，空间 O(1)。`,
    complexity: { time: "O(n²)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) {\n                int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t;\n            }\n        for (int i = 0; i < n; i++)\n            for (int l = 0, r = n - 1; l < r; l++, r--) {\n                int t = m[i][l]; m[i][l] = m[i][r]; m[i][r] = t;\n            }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def rotate(self, m):\n        n = len(m)\n        for i in range(n):\n            for j in range(i + 1, n):\n                m[i][j], m[j][i] = m[j][i], m[i][j]\n        for row in m:\n            row.reverse()` },
      { language: "cpp", code: `class Solution {\npublic:\n    void rotate(vector<vector<int>>& m) {\n        int n = m.size();\n        for (int i = 0; i < n; ++i)\n            for (int j = i + 1; j < n; ++j) swap(m[i][j], m[j][i]);\n        for (auto& row : m) reverse(row.begin(), row.end());\n    }\n};` },
      { language: "javascript", code: `const rotate = function(m) {\n    const n = m.length;\n    for (let i = 0; i < n; i++)\n        for (let j = i + 1; j < n; j++)\n            [m[i][j], m[j][i]] = [m[j][i], m[i][j]];\n    for (const row of m) row.reverse();\n};` },
      { language: "go", code: `func rotate(m [][]int) {\n    n := len(m)\n    for i := 0; i < n; i++ {\n        for j := i + 1; j < n; j++ { m[i][j], m[j][i] = m[j][i], m[i][j] }\n    }\n    for i := 0; i < n; i++ {\n        for l, r := 0, n-1; l < r; l, r = l+1, r-1 { m[i][l], m[i][r] = m[i][r], m[i][l] }\n    }\n}` },
    ],
  },
  {
    id: 240,
    title: "搜索二维矩阵 II",
    titleEn: "Search a 2D Matrix II",
    slug: "search-a-2d-matrix-ii",
    difficulty: "medium",
    category: "matrix",
    leetcodeUrl: "https://leetcode.cn/problems/search-a-2d-matrix-ii/",
    description: `编写一个高效的算法来搜索 m×n 矩阵 \`matrix\` 中的一个目标值 \`target\`。该矩阵的每行从左到右递增，每列从上到下递增。

**示例：**
\`\`\`
输入: target = 5, matrix 如题
输出: true
\`\`\``,
    approachOneLiner: "从右上角出发，大就左移、小就下移。",
    approach: `**Z 字形搜索**：从右上角 \`(0, n-1)\` 起步：
- 当前值 \`> target\`：向左走 \`j--\`，因为该列下面更大；
- 当前值 \`< target\`：向下走 \`i++\`，因为该行左边更小；
- 相等返回 \`true\`，越界返回 \`false\`。
每一步至少缩小一行或一列，所以 O(m+n)。`,
    complexity: { time: "O(m+n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean searchMatrix(int[][] m, int target) {\n        int i = 0, j = m[0].length - 1;\n        while (i < m.length && j >= 0) {\n            if (m[i][j] == target) return true;\n            if (m[i][j] > target) j--; else i++;\n        }\n        return false;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def searchMatrix(self, m, target):\n        i, j = 0, len(m[0]) - 1\n        while i < len(m) and j >= 0:\n            if m[i][j] == target: return True\n            if m[i][j] > target: j -= 1\n            else: i += 1\n        return False` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool searchMatrix(vector<vector<int>>& m, int target) {\n        int i = 0, j = (int)m[0].size() - 1;\n        while (i < (int)m.size() && j >= 0) {\n            if (m[i][j] == target) return true;\n            if (m[i][j] > target) --j; else ++i;\n        }\n        return false;\n    }\n};` },
      { language: "javascript", code: `const searchMatrix = function(m, target) {\n    let i = 0, j = m[0].length - 1;\n    while (i < m.length && j >= 0) {\n        if (m[i][j] === target) return true;\n        if (m[i][j] > target) j--; else i++;\n    }\n    return false;\n};` },
      { language: "go", code: `func searchMatrix(m [][]int, target int) bool {\n    i, j := 0, len(m[0])-1\n    for i < len(m) && j >= 0 {\n        if m[i][j] == target { return true }\n        if m[i][j] > target { j-- } else { i++ }\n    }\n    return false\n}` },
    ],
  },

];

