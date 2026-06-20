import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 20,
    title: "有效的括号",
    titleEn: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "easy",
    category: "stack",
    leetcodeUrl: "https://leetcode.cn/problems/valid-parentheses/",
    description: `给定一个只包括 \`(\`、\`)\`、\`{\`、\`}\`、\`[\`、\`]\` 的字符串，判断其是否有效。有效要求：左右括号类型匹配且顺序正确。`,
    approachOneLiner: "用栈维护待匹配的左括号，遇右括号时栈顶必须配对。",
    approach: `遍历字符串：
- 左括号入栈；
- 右括号检查栈顶是否为对应的左括号，不是则失败；
- 最终栈空则有效。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[' || c == '{') st.push(c);\n            else {\n                if (st.isEmpty()) return false;\n                char t = st.pop();\n                if (c == ')' && t != '(') return false;\n                if (c == ']' && t != '[') return false;\n                if (c == '}' && t != '{') return false;\n            }\n        }\n        return st.isEmpty();\n    }\n}` },
      { language: "python", code: `class Solution:\n    def isValid(self, s):\n        st = []\n        pair = {')': '(', ']': '[', '}': '{'}\n        for c in s:\n            if c in '([{': st.append(c)\n            else:\n                if not st or st[-1] != pair[c]: return False\n                st.pop()\n        return not st` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '[' || c == '{') st.push(c);\n            else {\n                if (st.empty()) return false;\n                char t = st.top(); st.pop();\n                if (c == ')' && t != '(') return false;\n                if (c == ']' && t != '[') return false;\n                if (c == '}' && t != '{') return false;\n            }\n        }\n        return st.empty();\n    }\n};` },
      { language: "javascript", code: `const isValid = function(s) {\n    const st = [];\n    const pair = { ')': '(', ']': '[', '}': '{' };\n    for (const c of s) {\n        if ('([{'.includes(c)) st.push(c);\n        else {\n            if (st.pop() !== pair[c]) return false;\n        }\n    }\n    return st.length === 0;\n};` },
      { language: "go", code: `func isValid(s string) bool {\n    st := []byte{}\n    pair := map[byte]byte{')': '(', ']': '[', '}': '{'}\n    for i := 0; i < len(s); i++ {\n        c := s[i]\n        if c == '(' || c == '[' || c == '{' {\n            st = append(st, c)\n        } else {\n            if len(st) == 0 || st[len(st)-1] != pair[c] { return false }\n            st = st[:len(st)-1]\n        }\n    }\n    return len(st) == 0\n}` },
    ],
  },
  {
    id: 155,
    title: "最小栈",
    titleEn: "Min Stack",
    slug: "min-stack",
    difficulty: "medium",
    category: "stack",
    leetcodeUrl: "https://leetcode.cn/problems/min-stack/",
    description: `设计一个支持 \`push\`、\`pop\`、\`top\` 操作，并能在常数时间内检索到最小元素的栈。`,
    approachOneLiner: "辅助栈同步记录到当前位置为止的最小值。",
    approach: `两个栈：
- \`stack\` 正常入出；
- \`minStack\` 入栈时压入 \`min(top, x)\`；
- pop 时同步弹出，getMin 返回 \`minStack\` 顶。`,
    complexity: { time: "O(1) 每操作", space: "O(n)" },
    code: [
      { language: "java", code: `class MinStack {\n    Deque<Integer> st = new ArrayDeque<>();\n    Deque<Integer> mn = new ArrayDeque<>();\n    public void push(int x) {\n        st.push(x);\n        mn.push(mn.isEmpty() ? x : Math.min(mn.peek(), x));\n    }\n    public void pop() { st.pop(); mn.pop(); }\n    public int top() { return st.peek(); }\n    public int getMin() { return mn.peek(); }\n}` },
      { language: "python", code: `class MinStack:\n    def __init__(self):\n        self.st = []\n        self.mn = []\n    def push(self, x):\n        self.st.append(x)\n        self.mn.append(x if not self.mn else min(self.mn[-1], x))\n    def pop(self):\n        self.st.pop(); self.mn.pop()\n    def top(self):\n        return self.st[-1]\n    def getMin(self):\n        return self.mn[-1]` },
      { language: "cpp", code: `class MinStack {\n    stack<int> st, mn;\npublic:\n    void push(int x) {\n        st.push(x);\n        mn.push(mn.empty() ? x : min(mn.top(), x));\n    }\n    void pop() { st.pop(); mn.pop(); }\n    int top() { return st.top(); }\n    int getMin() { return mn.top(); }\n};` },
      { language: "javascript", code: `const MinStack = function() {\n    this.st = [];\n    this.mn = [];\n};\nMinStack.prototype.push = function(x) {\n    this.st.push(x);\n    this.mn.push(this.mn.length === 0 ? x : Math.min(this.mn[this.mn.length - 1], x));\n};\nMinStack.prototype.pop = function() { this.st.pop(); this.mn.pop(); };\nMinStack.prototype.top = function() { return this.st[this.st.length - 1]; };\nMinStack.prototype.getMin = function() { return this.mn[this.mn.length - 1]; };` },
      { language: "go", code: `type MinStack struct {\n    st, mn []int\n}\nfunc Constructor() MinStack { return MinStack{} }\nfunc (s *MinStack) Push(x int) {\n    s.st = append(s.st, x)\n    if len(s.mn) == 0 || x < s.mn[len(s.mn)-1] {\n        s.mn = append(s.mn, x)\n    } else {\n        s.mn = append(s.mn, s.mn[len(s.mn)-1])\n    }\n}\nfunc (s *MinStack) Pop() {\n    s.st = s.st[:len(s.st)-1]\n    s.mn = s.mn[:len(s.mn)-1]\n}\nfunc (s *MinStack) Top() int { return s.st[len(s.st)-1] }\nfunc (s *MinStack) GetMin() int { return s.mn[len(s.mn)-1] }` },
    ],
  },
  {
    id: 394,
    title: "字符串解码",
    titleEn: "Decode String",
    slug: "decode-string",
    difficulty: "medium",
    category: "stack",
    leetcodeUrl: "https://leetcode.cn/problems/decode-string/",
    description: `给定一个经过编码的字符串，返回它解码后的字符串。编码规则为 \`k[encoded_string]\`，表示其中方括号内部的 encoded_string 重复 k 次。`,
    approachOneLiner: "用两个栈分别保存外层重复次数与外层已构造串。",
    approach: `遍历字符：
- 数字累积成 \`k\`；
- \`[\` 时把当前 \`k\` 与已构造串入栈，重置；
- \`]\` 时弹出 \`k\` 与外层串，拼接 \`prev + cur * k\`；
- 字母直接追加。`,
    complexity: { time: "O(N)", space: "O(N)" },
    code: [
      { language: "java", code: `class Solution {\n    public String decodeString(String s) {\n        Deque<Integer> ks = new ArrayDeque<>();\n        Deque<StringBuilder> ss = new ArrayDeque<>();\n        StringBuilder cur = new StringBuilder();\n        int k = 0;\n        for (char c : s.toCharArray()) {\n            if (Character.isDigit(c)) k = k * 10 + (c - '0');\n            else if (c == '[') {\n                ks.push(k); ss.push(cur);\n                k = 0; cur = new StringBuilder();\n            } else if (c == ']') {\n                int t = ks.pop();\n                StringBuilder prev = ss.pop();\n                for (int i = 0; i < t; i++) prev.append(cur);\n                cur = prev;\n            } else cur.append(c);\n        }\n        return cur.toString();\n    }\n}` },
      { language: "python", code: `class Solution:\n    def decodeString(self, s):\n        stack, cur, k = [], '', 0\n        for c in s:\n            if c.isdigit(): k = k * 10 + int(c)\n            elif c == '[':\n                stack.append((cur, k))\n                cur, k = '', 0\n            elif c == ']':\n                prev, t = stack.pop()\n                cur = prev + cur * t\n            else:\n                cur += c\n        return cur` },
      { language: "cpp", code: `class Solution {\npublic:\n    string decodeString(string s) {\n        stack<int> ks; stack<string> ss;\n        string cur; int k = 0;\n        for (char c : s) {\n            if (isdigit(c)) k = k * 10 + (c - '0');\n            else if (c == '[') { ks.push(k); ss.push(cur); k = 0; cur.clear(); }\n            else if (c == ']') {\n                int t = ks.top(); ks.pop();\n                string prev = ss.top(); ss.pop();\n                while (t--) prev += cur;\n                cur = prev;\n            } else cur += c;\n        }\n        return cur;\n    }\n};` },
      { language: "javascript", code: `const decodeString = function(s) {\n    const ks = [], ss = [];\n    let cur = '', k = 0;\n    for (const c of s) {\n        if (c >= '0' && c <= '9') k = k * 10 + (+c);\n        else if (c === '[') { ks.push(k); ss.push(cur); k = 0; cur = ''; }\n        else if (c === ']') {\n            const t = ks.pop(), prev = ss.pop();\n            cur = prev + cur.repeat(t);\n        } else cur += c;\n    }\n    return cur;\n};` },
      { language: "go", code: `func decodeString(s string) string {\n    ks := []int{}\n    ss := []string{}\n    cur := \"\"\n    k := 0\n    for i := 0; i < len(s); i++ {\n        c := s[i]\n        if c >= '0' && c <= '9' {\n            k = k*10 + int(c-'0')\n        } else if c == '[' {\n            ks = append(ks, k); ss = append(ss, cur)\n            k = 0; cur = \"\"\n        } else if c == ']' {\n            t := ks[len(ks)-1]; ks = ks[:len(ks)-1]\n            prev := ss[len(ss)-1]; ss = ss[:len(ss)-1]\n            rep := \"\"\n            for j := 0; j < t; j++ { rep += cur }\n            cur = prev + rep\n        } else {\n            cur += string(c)\n        }\n    }\n    return cur\n}` },
    ],
  },
  {
    id: 739,
    title: "每日温度",
    titleEn: "Daily Temperatures",
    slug: "daily-temperatures",
    difficulty: "medium",
    category: "stack",
    leetcodeUrl: "https://leetcode.cn/problems/daily-temperatures/",
    description: `给定每日温度数组 \`temperatures\`，返回数组 \`answer\`，其中 \`answer[i]\` 是指对于第 i 天，下一个更高温度出现在几天后。如果不存在则为 0。`,
    approachOneLiner: "单调递减栈记录待更新的下标。",
    approach: `从左到右遍历：
- 当前温度大于栈顶下标对应温度时，弹出并把答案记为 \`i - top\`；
- 当前下标入栈；
- 末尾仍在栈中的位置答案保持 0。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[] dailyTemperatures(int[] t) {\n        int n = t.length;\n        int[] ans = new int[n];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            while (!st.isEmpty() && t[i] > t[st.peek()]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def dailyTemperatures(self, t):\n        n = len(t)\n        ans = [0] * n\n        st = []\n        for i, x in enumerate(t):\n            while st and x > t[st[-1]]:\n                j = st.pop()\n                ans[j] = i - j\n            st.append(i)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& t) {\n        int n = t.size();\n        vector<int> ans(n, 0);\n        stack<int> st;\n        for (int i = 0; i < n; i++) {\n            while (!st.empty() && t[i] > t[st.top()]) {\n                int j = st.top(); st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const dailyTemperatures = function(t) {\n    const n = t.length;\n    const ans = new Array(n).fill(0);\n    const st = [];\n    for (let i = 0; i < n; i++) {\n        while (st.length && t[i] > t[st[st.length - 1]]) {\n            const j = st.pop();\n            ans[j] = i - j;\n        }\n        st.push(i);\n    }\n    return ans;\n};` },
      { language: "go", code: `func dailyTemperatures(t []int) []int {\n    n := len(t)\n    ans := make([]int, n)\n    st := []int{}\n    for i := 0; i < n; i++ {\n        for len(st) > 0 && t[i] > t[st[len(st)-1]] {\n            j := st[len(st)-1]; st = st[:len(st)-1]\n            ans[j] = i - j\n        }\n        st = append(st, i)\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 84,
    title: "柱状图中最大的矩形",
    titleEn: "Largest Rectangle in Histogram",
    slug: "largest-rectangle-in-histogram",
    difficulty: "hard",
    category: "stack",
    leetcodeUrl: "https://leetcode.cn/problems/largest-rectangle-in-histogram/",
    description: `给定 n 个非负整数表示柱状图中各个柱子的高度，每个柱子相邻且宽为 1。求在该柱状图中能够勾勒出来的矩形的最大面积。`,
    approachOneLiner: "单调递增栈，弹出时计算以该柱为高的最大矩形。",
    approach: `在末尾加哨兵 0：
- 栈中保持高度递增；
- 当前柱比栈顶矮时弹出 h，宽度 = i - 新栈顶 - 1；
- 用 \`h * width\` 更新答案。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int largestRectangleArea(int[] heights) {\n        int n = heights.length, ans = 0;\n        int[] h = Arrays.copyOf(heights, n + 1);\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i <= n; i++) {\n            while (!st.isEmpty() && h[i] < h[st.peek()]) {\n                int top = st.pop();\n                int w = st.isEmpty() ? i : i - st.peek() - 1;\n                ans = Math.max(ans, h[top] * w);\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def largestRectangleArea(self, heights):\n        h = heights + [0]\n        st = []\n        ans = 0\n        for i, x in enumerate(h):\n            while st and x < h[st[-1]]:\n                top = st.pop()\n                w = i if not st else i - st[-1] - 1\n                ans = max(ans, h[top] * w)\n            st.append(i)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        heights.push_back(0);\n        int n = heights.size(), ans = 0;\n        stack<int> st;\n        for (int i = 0; i < n; i++) {\n            while (!st.empty() && heights[i] < heights[st.top()]) {\n                int top = st.top(); st.pop();\n                int w = st.empty() ? i : i - st.top() - 1;\n                ans = max(ans, heights[top] * w);\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const largestRectangleArea = function(heights) {\n    const h = heights.concat(0);\n    const st = [];\n    let ans = 0;\n    for (let i = 0; i < h.length; i++) {\n        while (st.length && h[i] < h[st[st.length - 1]]) {\n            const top = st.pop();\n            const w = st.length === 0 ? i : i - st[st.length - 1] - 1;\n            ans = Math.max(ans, h[top] * w);\n        }\n        st.push(i);\n    }\n    return ans;\n};` },
      { language: "go", code: `func largestRectangleArea(heights []int) int {\n    h := append([]int{}, heights...)\n    h = append(h, 0)\n    st := []int{}\n    ans := 0\n    for i := 0; i < len(h); i++ {\n        for len(st) > 0 && h[i] < h[st[len(st)-1]] {\n            top := st[len(st)-1]; st = st[:len(st)-1]\n            w := i\n            if len(st) > 0 { w = i - st[len(st)-1] - 1 }\n            if h[top]*w > ans { ans = h[top] * w }\n        }\n        st = append(st, i)\n    }\n    return ans\n}` },
    ],
  },
];

