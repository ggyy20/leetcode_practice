import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 70,
    title: "爬楼梯",
    titleEn: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "easy",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/climbing-stairs/",
    description: `假设你正在爬楼梯。需要 n 阶你才能到达楼顶。每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶呢？`,
    approachOneLiner: "斐波那契递推：f(n) = f(n-1) + f(n-2)。",
    approach: `到第 n 阶要么从 n-1 阶迈一步，要么从 n-2 阶迈两步。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int climbStairs(int n) {\n        int a = 1, b = 1;\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def climbStairs(self, n: int) -> int:\n        a, b = 1, 1\n        for _ in range(2, n + 1):\n            a, b = b, a + b\n        return b` },
      { language: "cpp", code: `class Solution {\npublic:\n    int climbStairs(int n) { int a=1,b=1; for(int i=2;i<=n;i++){int c=a+b;a=b;b=c;} return b; }\n};` },
      { language: "javascript", code: `const climbStairs = function(n) {\n    let a = 1, b = 1;\n    for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n    return b;\n};` },
      { language: "go", code: `func climbStairs(n int) int {\n    a, b := 1, 1\n    for i := 2; i <= n; i++ { a, b = b, a+b }\n    return b\n}` },
    ],
  },
  {
    id: 198,
    title: "打家劫舍",
    titleEn: "House Robber",
    slug: "house-robber",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/house-robber/",
    description: `你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。`,
    approachOneLiner: "f(i) = max(f(i-1), f(i-2) + nums[i])。",
    approach: `第 i 家偷或不偷的最大值。压缩为两个滚动变量。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int rob(int[] nums) {\n        int prev = 0, cur = 0;\n        for (int x : nums) {\n            int t = Math.max(cur, prev + x);\n            prev = cur; cur = t;\n        }\n        return cur;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def rob(self, nums: list[int]) -> int:\n        prev = cur = 0\n        for x in nums:\n            prev, cur = cur, max(cur, prev + x)\n        return cur` },
      { language: "cpp", code: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int prev = 0, cur = 0;\n        for (int x : nums) { int t = max(cur, prev + x); prev = cur; cur = t; }\n        return cur;\n    }\n};` },
      { language: "javascript", code: `const rob = function(nums) {\n    let prev = 0, cur = 0;\n    for (const x of nums) [prev, cur] = [cur, Math.max(cur, prev + x)];\n    return cur;\n};` },
      { language: "go", code: `func rob(nums []int) int {\n    prev, cur := 0, 0\n    for _, x := range nums {\n        t := cur; if prev+x > cur { t = prev + x }\n        prev = cur; cur = t\n    }\n    return cur\n}` },
    ],
  },

  {
    id: 118,
    title: "杨辉三角",
    titleEn: "Pascal's Triangle",
    slug: "pascals-triangle",
    difficulty: "easy",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/pascals-triangle/",
    description: `给定一个非负整数 \`numRows\`，生成杨辉三角的前 numRows 行。每个数等于它上方两数之和。`,
    approachOneLiner: "逐行生成，新行内部由上一行相邻两数相加得到。",
    approach: `第 i 行有 i+1 个数：
- 首尾置 1；
- 中间元素 \`row[j] = prev[j-1] + prev[j]\`。`,
    complexity: { time: "O(n^2)", space: "O(n^2)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<List<Integer>> generate(int numRows) {\n        List<List<Integer>> ans = new ArrayList<>();\n        for (int i = 0; i < numRows; i++) {\n            List<Integer> row = new ArrayList<>();\n            for (int j = 0; j <= i; j++) {\n                if (j == 0 || j == i) row.add(1);\n                else row.add(ans.get(i-1).get(j-1) + ans.get(i-1).get(j));\n            }\n            ans.add(row);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def generate(self, numRows):\n        ans = []\n        for i in range(numRows):\n            row = [1] * (i + 1)\n            for j in range(1, i):\n                row[j] = ans[i-1][j-1] + ans[i-1][j]\n            ans.append(row)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<vector<int>> generate(int numRows) {\n        vector<vector<int>> ans;\n        for (int i = 0; i < numRows; i++) {\n            vector<int> row(i + 1, 1);\n            for (int j = 1; j < i; j++) row[j] = ans[i-1][j-1] + ans[i-1][j];\n            ans.push_back(row);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const generate = function(numRows) {\n    const ans = [];\n    for (let i = 0; i < numRows; i++) {\n        const row = new Array(i + 1).fill(1);\n        for (let j = 1; j < i; j++) row[j] = ans[i-1][j-1] + ans[i-1][j];\n        ans.push(row);\n    }\n    return ans;\n};` },
      { language: "go", code: `func generate(numRows int) [][]int {\n    ans := make([][]int, numRows)\n    for i := 0; i < numRows; i++ {\n        row := make([]int, i+1)\n        row[0], row[i] = 1, 1\n        for j := 1; j < i; j++ { row[j] = ans[i-1][j-1] + ans[i-1][j] }\n        ans[i] = row\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 279,
    title: "完全平方数",
    titleEn: "Perfect Squares",
    slug: "perfect-squares",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/perfect-squares/",
    description: `给你一个整数 \`n\`，返回和为 n 的完全平方数（如 1、4、9、16、…）的最少数量。`,
    approachOneLiner: "完全背包：dp[i] = 1 + min(dp[i - j*j])。",
    approach: `状态：\`dp[i]\` 表示和为 \`i\` 的最少完全平方数数量；
- 初始 dp[0] = 0；
- 转移：枚举 \`j*j <= i\`，\`dp[i] = min(dp[i], dp[i - j*j] + 1)\`。`,
    complexity: { time: "O(n √n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int numSquares(int n) {\n        int[] dp = new int[n + 1];\n        Arrays.fill(dp, Integer.MAX_VALUE);\n        dp[0] = 0;\n        for (int i = 1; i <= n; i++)\n            for (int j = 1; j * j <= i; j++)\n                dp[i] = Math.min(dp[i], dp[i - j*j] + 1);\n        return dp[n];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def numSquares(self, n):\n        dp = [0] + [float('inf')] * n\n        for i in range(1, n + 1):\n            j = 1\n            while j * j <= i:\n                dp[i] = min(dp[i], dp[i - j*j] + 1)\n                j += 1\n        return dp[n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int numSquares(int n) {\n        vector<int> dp(n + 1, INT_MAX);\n        dp[0] = 0;\n        for (int i = 1; i <= n; i++)\n            for (int j = 1; j*j <= i; j++)\n                dp[i] = min(dp[i], dp[i - j*j] + 1);\n        return dp[n];\n    }\n};` },
      { language: "javascript", code: `const numSquares = function(n) {\n    const dp = new Array(n + 1).fill(Infinity);\n    dp[0] = 0;\n    for (let i = 1; i <= n; i++)\n        for (let j = 1; j*j <= i; j++)\n            dp[i] = Math.min(dp[i], dp[i - j*j] + 1);\n    return dp[n];\n};` },
      { language: "go", code: `func numSquares(n int) int {\n    dp := make([]int, n+1)\n    for i := range dp { dp[i] = 1 << 30 }\n    dp[0] = 0\n    for i := 1; i <= n; i++ {\n        for j := 1; j*j <= i; j++ {\n            if dp[i-j*j]+1 < dp[i] { dp[i] = dp[i-j*j] + 1 }\n        }\n    }\n    return dp[n]\n}` },
    ],
  },
  {
    id: 322,
    title: "零钱兑换",
    titleEn: "Coin Change",
    slug: "coin-change",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/coin-change/",
    description: `给你一个整数数组 \`coins\` 表示不同面额的硬币，以及一个整数 \`amount\` 表示总金额。计算并返回可以凑成总金额所需的最少硬币个数。如果没有任何一种硬币组合能组成总金额，返回 -1。`,
    approachOneLiner: "完全背包，dp[i] = 1 + min(dp[i - coin])。",
    approach: `状态：\`dp[i]\` 为凑出金额 i 所需最少硬币数；
- dp[0] = 0，其余为 INF；
- 对每个 i，遍历每种硬币 c：若 i >= c，\`dp[i] = min(dp[i], dp[i - c] + 1)\`；
- 最终 dp[amount] 为 INF 时返回 -1。`,
    complexity: { time: "O(amount * |coins|)", space: "O(amount)" },
    code: [
      { language: "java", code: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; i++)\n            for (int c : coins)\n                if (i >= c) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def coinChange(self, coins, amount):\n        dp = [0] + [amount + 1] * amount\n        for i in range(1, amount + 1):\n            for c in coins:\n                if i >= c:\n                    dp[i] = min(dp[i], dp[i - c] + 1)\n        return -1 if dp[amount] > amount else dp[amount]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; i++)\n            for (int c : coins)\n                if (i >= c) dp[i] = min(dp[i], dp[i - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};` },
      { language: "javascript", code: `const coinChange = function(coins, amount) {\n    const dp = new Array(amount + 1).fill(amount + 1);\n    dp[0] = 0;\n    for (let i = 1; i <= amount; i++)\n        for (const c of coins)\n            if (i >= c) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n    return dp[amount] > amount ? -1 : dp[amount];\n};` },
      { language: "go", code: `func coinChange(coins []int, amount int) int {\n    dp := make([]int, amount+1)\n    for i := range dp { dp[i] = amount + 1 }\n    dp[0] = 0\n    for i := 1; i <= amount; i++ {\n        for _, c := range coins {\n            if i >= c && dp[i-c]+1 < dp[i] { dp[i] = dp[i-c] + 1 }\n        }\n    }\n    if dp[amount] > amount { return -1 }\n    return dp[amount]\n}` },
    ],
  },
  {
    id: 139,
    title: "单词拆分",
    titleEn: "Word Break",
    slug: "word-break",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/word-break/",
    description: `给定一个字符串 \`s\` 和一个字符串列表 \`wordDict\` 作为字典。请你判断是否可以利用字典中出现的一个或多个单词拼接出 s。注意：字典中的单词可以重复使用。`,
    approachOneLiner: "dp[i] = 是否存在 j 使 dp[j] 为真且 s[j:i] 在词典中。",
    approach: `状态：\`dp[i]\` 表示 \`s[0:i]\` 能否被拆分；
- dp[0] = true；
- 转移：枚举 j ∈ [0, i)，若 dp[j] && s[j:i] 在词典中，则 dp[i] = true。`,
    complexity: { time: "O(n^2)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        Set<String> dict = new HashSet<>(wordDict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i; j++)\n                if (dp[j] && dict.contains(s.substring(j, i))) { dp[i] = true; break; }\n        return dp[s.length()];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def wordBreak(self, s, wordDict):\n        words = set(wordDict)\n        n = len(s)\n        dp = [False] * (n + 1)\n        dp[0] = True\n        for i in range(1, n + 1):\n            for j in range(i):\n                if dp[j] and s[j:i] in words:\n                    dp[i] = True\n                    break\n        return dp[n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> dict(wordDict.begin(), wordDict.end());\n        int n = s.size();\n        vector<bool> dp(n + 1, false);\n        dp[0] = true;\n        for (int i = 1; i <= n; i++)\n            for (int j = 0; j < i; j++)\n                if (dp[j] && dict.count(s.substr(j, i - j))) { dp[i] = true; break; }\n        return dp[n];\n    }\n};` },
      { language: "javascript", code: `const wordBreak = function(s, wordDict) {\n    const dict = new Set(wordDict);\n    const n = s.length;\n    const dp = new Array(n + 1).fill(false);\n    dp[0] = true;\n    for (let i = 1; i <= n; i++)\n        for (let j = 0; j < i; j++)\n            if (dp[j] && dict.has(s.substring(j, i))) { dp[i] = true; break; }\n    return dp[n];\n};` },
      { language: "go", code: `func wordBreak(s string, wordDict []string) bool {\n    dict := map[string]bool{}\n    for _, w := range wordDict { dict[w] = true }\n    n := len(s)\n    dp := make([]bool, n+1)\n    dp[0] = true\n    for i := 1; i <= n; i++ {\n        for j := 0; j < i; j++ {\n            if dp[j] && dict[s[j:i]] { dp[i] = true; break }\n        }\n    }\n    return dp[n]\n}` },
    ],
  },
  {
    id: 300,
    title: "最长递增子序列",
    titleEn: "Longest Increasing Subsequence",
    slug: "longest-increasing-subsequence",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-increasing-subsequence/",
    description: `给你一个整数数组 \`nums\`，找出其中最长严格递增子序列的长度。要求设计 O(n log n) 算法。`,
    approachOneLiner: "维护辅助数组 tails，二分替换得到 LIS 长度。",
    approach: `贪心 + 二分：
- \`tails[i]\` 表示长度为 i+1 的递增子序列的最小末尾值；
- 遍历 nums，对每个 x 用二分找到第一个 \`>= x\` 的位置替换；
- 最终 tails 长度即为答案。`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int l = 0, r = size;\n            while (l < r) {\n                int m = (l + r) >>> 1;\n                if (tails[m] < x) l = m + 1; else r = m;\n            }\n            tails[l] = x;\n            if (l == size) size++;\n        }\n        return size;\n    }\n}` },
      { language: "python", code: `from bisect import bisect_left\nclass Solution:\n    def lengthOfLIS(self, nums):\n        tails = []\n        for x in nums:\n            i = bisect_left(tails, x)\n            if i == len(tails): tails.append(x)\n            else: tails[i] = x\n        return len(tails)` },
      { language: "cpp", code: `class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        vector<int> tails;\n        for (int x : nums) {\n            auto it = lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x);\n            else *it = x;\n        }\n        return tails.size();\n    }\n};` },
      { language: "javascript", code: `const lengthOfLIS = function(nums) {\n    const tails = [];\n    for (const x of nums) {\n        let l = 0, r = tails.length;\n        while (l < r) {\n            const m = (l + r) >> 1;\n            if (tails[m] < x) l = m + 1; else r = m;\n        }\n        tails[l] = x;\n    }\n    return tails.length;\n};` },
      { language: "go", code: `func lengthOfLIS(nums []int) int {\n    tails := []int{}\n    for _, x := range nums {\n        l, r := 0, len(tails)\n        for l < r {\n            m := l + (r - l) / 2\n            if tails[m] < x { l = m + 1 } else { r = m }\n        }\n        if l == len(tails) { tails = append(tails, x) } else { tails[l] = x }\n    }\n    return len(tails)\n}` },
    ],
  },
  {
    id: 152,
    title: "乘积最大子数组",
    titleEn: "Maximum Product Subarray",
    slug: "maximum-product-subarray",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/maximum-product-subarray/",
    description: `给你一个整数数组 \`nums\`，请你找出数组中乘积最大的非空连续子数组（该子数组中至少包含一个数字），并返回该子数组的乘积。`,
    approachOneLiner: "同时维护以当前位置结尾的最大、最小乘积。",
    approach: `负数乘负数会变正数，所以要同时维护最大与最小：
- \`mx = max(x, x * mx_prev, x * mn_prev)\`；
- \`mn = min(x, x * mx_prev, x * mn_prev)\`；
- 答案取所有 mx 的最大值。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int maxProduct(int[] nums) {\n        if (nums.length == 0) return 0;\n        int mx = nums[0], mn = nums[0], ans = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = Math.max(x, Math.max(x * mx, x * mn));\n            int b = Math.min(x, Math.min(x * mx, x * mn));\n            mx = a; mn = b;\n            ans = Math.max(ans, mx);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxProduct(self, nums: list[int]) -> int:\n        if not nums: return 0\n        mx = mn = ans = nums[0]\n        for x in nums[1:]:\n            a = max(x, x * mx, x * mn)\n            b = min(x, x * mx, x * mn)\n            mx, mn = a, b\n            ans = max(ans, mx)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int mx = nums[0], mn = nums[0], ans = nums[0];\n        for (int i = 1; i < (int)nums.size(); i++) {\n            int x = nums[i];\n            int a = max({x, x * mx, x * mn});\n            int b = min({x, x * mx, x * mn});\n            mx = a; mn = b;\n            ans = max(ans, mx);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const maxProduct = function(nums) {\n    if (!nums.length) return 0;\n    let mx = nums[0], mn = nums[0], ans = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        const x = nums[i];\n        const a = Math.max(x, x * mx, x * mn);\n        const b = Math.min(x, x * mx, x * mn);\n        mx = a; mn = b;\n        ans = Math.max(ans, mx);\n    }\n    return ans;\n};` },
      { language: "go", code: `func maxProduct(nums []int) int {\n    if len(nums) == 0 { return 0 }\n    mx, mn, ans := nums[0], nums[0], nums[0]\n    max3 := func(a, b, c int) int { m := a; if b > m { m = b }; if c > m { m = c }; return m }\n    min3 := func(a, b, c int) int { m := a; if b < m { m = b }; if c < m { m = c }; return m }\n    for i := 1; i < len(nums); i++ {\n        x := nums[i]\n        a := max3(x, x*mx, x*mn)\n        b := min3(x, x*mx, x*mn)\n        mx, mn = a, b\n        if mx > ans { ans = mx }\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 416,
    title: "分割等和子集",
    titleEn: "Partition Equal Subset Sum",
    slug: "partition-equal-subset-sum",
    difficulty: "medium",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/partition-equal-subset-sum/",
    description: `给你一个只包含正整数的非空数组 \`nums\`，请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。`,
    approachOneLiner: "0/1 背包：能否选若干元素恰好凑出 sum/2。",
    approach: `若 sum 为奇数直接返回 false；
- 设 \`target = sum / 2\`；
- \`dp[j]\` 表示能否凑出和 j；
- 对每个 num 倒序更新：\`dp[j] = dp[j] || dp[j - num]\`。`,
    complexity: { time: "O(n * sum)", space: "O(sum)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean canPartition(int[] nums) {\n        int sum = 0;\n        for (int x : nums) sum += x;\n        if (sum % 2 != 0) return false;\n        int target = sum / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int j = target; j >= x; j--)\n                dp[j] = dp[j] || dp[j - x];\n        return dp[target];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def canPartition(self, nums):\n        s = sum(nums)\n        if s % 2: return False\n        target = s // 2\n        dp = [False] * (target + 1)\n        dp[0] = True\n        for x in nums:\n            for j in range(target, x - 1, -1):\n                dp[j] = dp[j] or dp[j - x]\n        return dp[target]` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool canPartition(vector<int>& nums) {\n        int sum = accumulate(nums.begin(), nums.end(), 0);\n        if (sum % 2) return false;\n        int target = sum / 2;\n        vector<bool> dp(target + 1, false);\n        dp[0] = true;\n        for (int x : nums)\n            for (int j = target; j >= x; j--)\n                dp[j] = dp[j] || dp[j - x];\n        return dp[target];\n    }\n};` },
      { language: "javascript", code: `const canPartition = function(nums) {\n    const sum = nums.reduce((a, b) => a + b, 0);\n    if (sum % 2) return false;\n    const target = sum / 2;\n    const dp = new Array(target + 1).fill(false);\n    dp[0] = true;\n    for (const x of nums)\n        for (let j = target; j >= x; j--)\n            dp[j] = dp[j] || dp[j - x];\n    return dp[target];\n};` },
      { language: "go", code: `func canPartition(nums []int) bool {\n    sum := 0\n    for _, x := range nums { sum += x }\n    if sum%2 != 0 { return false }\n    target := sum / 2\n    dp := make([]bool, target+1)\n    dp[0] = true\n    for _, x := range nums {\n        for j := target; j >= x; j-- {\n            dp[j] = dp[j] || dp[j-x]\n        }\n    }\n    return dp[target]\n}` },
    ],
  },
  {
    id: 32,
    title: "最长有效括号",
    titleEn: "Longest Valid Parentheses",
    slug: "longest-valid-parentheses",
    difficulty: "hard",
    category: "dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-valid-parentheses/",
    description: `给你一个只包含 \`(\` 和 \`)\` 的字符串，找出最长有效（格式正确且连续）括号子串的长度。`,
    approachOneLiner: "栈记录左括号下标与边界，匹配后用下标差更新答案。",
    approach: `栈底始终保留一个"上次失配位置"作为基准（初始化 -1）：
- 遇 \`(\` 入栈下标；
- 遇 \`)\` 弹栈：若空则压入 i 作为新基准，否则用 \`i - top\` 更新答案。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int longestValidParentheses(String s) {\n        Deque<Integer> st = new ArrayDeque<>();\n        st.push(-1);\n        int ans = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (s.charAt(i) == '(') st.push(i);\n            else {\n                st.pop();\n                if (st.isEmpty()) st.push(i);\n                else ans = Math.max(ans, i - st.peek());\n            }\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def longestValidParentheses(self, s):\n        st = [-1]\n        ans = 0\n        for i, c in enumerate(s):\n            if c == '(': st.append(i)\n            else:\n                st.pop()\n                if not st: st.append(i)\n                else: ans = max(ans, i - st[-1])\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int longestValidParentheses(string s) {\n        stack<int> st;\n        st.push(-1);\n        int ans = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            if (s[i] == '(') st.push(i);\n            else {\n                st.pop();\n                if (st.empty()) st.push(i);\n                else ans = max(ans, i - st.top());\n            }\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const longestValidParentheses = function(s) {\n    const st = [-1];\n    let ans = 0;\n    for (let i = 0; i < s.length; i++) {\n        if (s[i] === '(') st.push(i);\n        else {\n            st.pop();\n            if (st.length === 0) st.push(i);\n            else ans = Math.max(ans, i - st[st.length - 1]);\n        }\n    }\n    return ans;\n};` },
      { language: "go", code: `func longestValidParentheses(s string) int {\n    st := []int{-1}\n    ans := 0\n    for i := 0; i < len(s); i++ {\n        if s[i] == '(' {\n            st = append(st, i)\n        } else {\n            st = st[:len(st)-1]\n            if len(st) == 0 {\n                st = append(st, i)\n            } else if i-st[len(st)-1] > ans {\n                ans = i - st[len(st)-1]\n            }\n        }\n    }\n    return ans\n}` },
    ],
  },
];

