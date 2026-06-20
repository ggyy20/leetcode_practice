import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 121,
    title: "买卖股票的最佳时机",
    titleEn: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "easy",
    category: "greedy",
    leetcodeUrl: "https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/",
    description: `给定一个数组 \`prices\`，它的第 i 个元素是某支股票第 i 天的价格。你只能选择 某一天 买入这只股票，并在 未来的某个一天 卖出。设计算法计算你所能获取的最大利润。`,
    approachOneLiner: "维护历史最低价，更新当前能获得的最大利润。",
    approach: `一次遍历：
- 维护到当前为止的最低价 \`minPrice\`；
- 每天用 \`prices[i] - minPrice\` 更新最大利润；
- 更新 \`minPrice = min(minPrice, prices[i])\`。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, ans = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            ans = Math.max(ans, p - min);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxProfit(self, prices):\n        mn, ans = float('inf'), 0\n        for p in prices:\n            mn = min(mn, p)\n            ans = max(ans, p - mn)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int mn = INT_MAX, ans = 0;\n        for (int p : prices) {\n            mn = min(mn, p);\n            ans = max(ans, p - mn);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const maxProfit = function(prices) {\n    let mn = Infinity, ans = 0;\n    for (const p of prices) {\n        mn = Math.min(mn, p);\n        ans = Math.max(ans, p - mn);\n    }\n    return ans;\n};` },
      { language: "go", code: `func maxProfit(prices []int) int {\n    mn := 1 << 30\n    ans := 0\n    for _, p := range prices {\n        if p < mn { mn = p }\n        if p-mn > ans { ans = p - mn }\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 55,
    title: "跳跃游戏",
    titleEn: "Jump Game",
    slug: "jump-game",
    difficulty: "medium",
    category: "greedy",
    leetcodeUrl: "https://leetcode.cn/problems/jump-game/",
    description: `给定一个非负整数数组 \`nums\`，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。判断你是否能够到达最后一个下标。`,
    approachOneLiner: "维护可达的最远下标，遍历时若当前超出最远则失败。",
    approach: `从左到右遍历：
- 若 \`i > maxReach\`，说明无法到达，返回 false；
- 否则更新 \`maxReach = max(maxReach, i + nums[i])\`；
- 若 \`maxReach >= n - 1\` 则可以提前返回 true。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean canJump(int[] nums) {\n        int reach = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > reach) return false;\n            reach = Math.max(reach, i + nums[i]);\n        }\n        return true;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def canJump(self, nums):\n        reach = 0\n        for i, x in enumerate(nums):\n            if i > reach: return False\n            reach = max(reach, i + x)\n        return True` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        int reach = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (i > reach) return false;\n            reach = max(reach, i + nums[i]);\n        }\n        return true;\n    }\n};` },
      { language: "javascript", code: `const canJump = function(nums) {\n    let reach = 0;\n    for (let i = 0; i < nums.length; i++) {\n        if (i > reach) return false;\n        reach = Math.max(reach, i + nums[i]);\n    }\n    return true;\n};` },
      { language: "go", code: `func canJump(nums []int) bool {\n    reach := 0\n    for i, x := range nums {\n        if i > reach { return false }\n        if i+x > reach { reach = i + x }\n    }\n    return true\n}` },
    ],
  },
  {
    id: 45,
    title: "跳跃游戏 II",
    titleEn: "Jump Game II",
    slug: "jump-game-ii",
    difficulty: "medium",
    category: "greedy",
    leetcodeUrl: "https://leetcode.cn/problems/jump-game-ii/",
    description: `给定一个长度为 n 的非负整数数组，初始位置为下标 0。每个元素表示你可以从该位置跳跃的最大长度。返回到达 n - 1 的最小跳跃次数（题目保证一定可达）。`,
    approachOneLiner: "贪心维护当前跳跃能到的边界，越界时跳跃次数加一。",
    approach: `维护：
- \`end\`：当前这一跳能到的最远下标；
- \`farthest\`：在当前可达范围内能到的最远下标；
- 当 \`i == end\` 时进行下一跳：\`end = farthest\`，\`steps++\`。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int jump(int[] nums) {\n        int end = 0, farthest = 0, steps = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            farthest = Math.max(farthest, i + nums[i]);\n            if (i == end) { steps++; end = farthest; }\n        }\n        return steps;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def jump(self, nums):\n        end = farthest = steps = 0\n        for i in range(len(nums) - 1):\n            farthest = max(farthest, i + nums[i])\n            if i == end:\n                steps += 1\n                end = farthest\n        return steps` },
      { language: "cpp", code: `class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        int end = 0, farthest = 0, steps = 0;\n        for (int i = 0; i < (int)nums.size() - 1; i++) {\n            farthest = max(farthest, i + nums[i]);\n            if (i == end) { steps++; end = farthest; }\n        }\n        return steps;\n    }\n};` },
      { language: "javascript", code: `const jump = function(nums) {\n    let end = 0, farthest = 0, steps = 0;\n    for (let i = 0; i < nums.length - 1; i++) {\n        farthest = Math.max(farthest, i + nums[i]);\n        if (i === end) { steps++; end = farthest; }\n    }\n    return steps;\n};` },
      { language: "go", code: `func jump(nums []int) int {\n    end, farthest, steps := 0, 0, 0\n    for i := 0; i < len(nums)-1; i++ {\n        if i+nums[i] > farthest { farthest = i + nums[i] }\n        if i == end { steps++; end = farthest }\n    }\n    return steps\n}` },
    ],
  },
  {
    id: 763,
    title: "划分字母区间",
    titleEn: "Partition Labels",
    slug: "partition-labels",
    difficulty: "medium",
    category: "greedy",
    leetcodeUrl: "https://leetcode.cn/problems/partition-labels/",
    description: `给定一个字符串 \`s\`，我们要把这个字符串划分为尽可能多的片段，同一字母最多出现在一个片段中。返回一个表示每个片段长度的列表。`,
    approachOneLiner: "记录每个字母最后出现位置，扩展窗口直到覆盖所有出现。",
    approach: `两步：
1. 记录每个字符最后出现下标 \`last[c]\`；
2. 维护当前段右端 \`end\`：遍历到 \`i\` 时 \`end = max(end, last[s[i]])\`，当 \`i == end\` 时切分。`,
    complexity: { time: "O(n)", space: "O(26)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> ans = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { ans.add(end - start + 1); start = i + 1; }\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def partitionLabels(self, s):\n        last = {c: i for i, c in enumerate(s)}\n        ans = []\n        start = end = 0\n        for i, c in enumerate(s):\n            end = max(end, last[c])\n            if i == end:\n                ans.append(end - start + 1)\n                start = i + 1\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        int last[26] = {0};\n        for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;\n        vector<int> ans;\n        int start = 0, end = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            end = max(end, last[s[i] - 'a']);\n            if (i == end) { ans.push_back(end - start + 1); start = i + 1; }\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const partitionLabels = function(s) {\n    const last = {};\n    for (let i = 0; i < s.length; i++) last[s[i]] = i;\n    const ans = [];\n    let start = 0, end = 0;\n    for (let i = 0; i < s.length; i++) {\n        end = Math.max(end, last[s[i]]);\n        if (i === end) { ans.push(end - start + 1); start = i + 1; }\n    }\n    return ans;\n};` },
      { language: "go", code: `func partitionLabels(s string) []int {\n    last := [26]int{}\n    for i := 0; i < len(s); i++ { last[s[i]-'a'] = i }\n    ans := []int{}\n    start, end := 0, 0\n    for i := 0; i < len(s); i++ {\n        if last[s[i]-'a'] > end { end = last[s[i]-'a'] }\n        if i == end { ans = append(ans, end-start+1); start = i + 1 }\n    }\n    return ans\n}` },
    ],
  },
];

