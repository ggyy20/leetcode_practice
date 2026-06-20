import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 53,
    title: "最大子数组和",
    titleEn: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "medium",
    category: "array",
    leetcodeUrl: "https://leetcode.cn/problems/maximum-subarray/",
    description: `给你一个整数数组 \`nums\`，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。`,
    approachOneLiner: "Kadane：动态维护「以当前元素结尾的最大子数组和」。",
    approach: `\`f(i) = max(nums[i], f(i-1) + nums[i])\`，全局最大值即为答案。
负贡献时及时丢弃前缀。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int maxSubArray(int[] nums) {\n        if (nums.length == 0) return 0;\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        if not nums: return 0\n        cur = best = nums[0]\n        for x in nums[1:]:\n            cur = max(x, cur + x)\n            best = max(best, cur)\n        return best` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < (int)nums.size(); ++i) {\n            cur = max(nums[i], cur + nums[i]);\n            best = max(best, cur);\n        }\n        return best;\n    }\n};` },
      { language: "javascript", code: `const maxSubArray = function(nums) {\n    if (!nums.length) return 0;\n    let cur = nums[0], best = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        cur = Math.max(nums[i], cur + nums[i]);\n        best = Math.max(best, cur);\n    }\n    return best;\n};` },
      { language: "go", code: `func maxSubArray(nums []int) int {\n    if len(nums) == 0 { return 0 }\n    cur, best := nums[0], nums[0]\n    for i := 1; i < len(nums); i++ {\n        if cur+nums[i] > nums[i] { cur += nums[i] } else { cur = nums[i] }\n        if cur > best { best = cur }\n    }\n    return best\n}` },
    ],
  },
  {
    id: 56,
    title: "合并区间",
    titleEn: "Merge Intervals",
    slug: "merge-intervals",
    difficulty: "medium",
    category: "array",
    leetcodeUrl: "https://leetcode.cn/problems/merge-intervals/",
    description: `以数组 \`intervals\` 表示若干个区间的集合，请合并所有重叠的区间，并返回不重叠区间数组。`,
    approachOneLiner: "按起点排序后线性扫描，能合并就更新右端，否则压栈。",
    approach: `1. 按区间起点升序排序；
2. 维护答案数组的"最后一个区间"\`last\`：
   - 若 \`cur.start <= last.end\`：更新 \`last.end = max(last.end, cur.end)\`；
   - 否则将 \`cur\` 加入答案。`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n        List<int[]> ans = new ArrayList<>();\n        for (int[] cur : intervals) {\n            if (!ans.isEmpty() && cur[0] <= ans.get(ans.size()-1)[1]) {\n                ans.get(ans.size()-1)[1] = Math.max(ans.get(ans.size()-1)[1], cur[1]);\n            } else ans.add(cur);\n        }\n        return ans.toArray(new int[0][]);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def merge(self, intervals: list[list[int]]) -> list[list[int]]:\n        intervals.sort()\n        ans = []\n        for s, e in intervals:\n            if ans and s <= ans[-1][1]:\n                ans[-1][1] = max(ans[-1][1], e)\n            else:\n                ans.append([s, e])\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& iv) {\n        sort(iv.begin(), iv.end());\n        vector<vector<int>> ans;\n        for (auto& v : iv) {\n            if (!ans.empty() && v[0] <= ans.back()[1]) ans.back()[1] = max(ans.back()[1], v[1]);\n            else ans.push_back(v);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const merge = function(intervals) {\n    intervals.sort((a, b) => a[0] - b[0]);\n    const ans = [];\n    for (const [s, e] of intervals) {\n        if (ans.length && s <= ans[ans.length-1][1]) ans[ans.length-1][1] = Math.max(ans[ans.length-1][1], e);\n        else ans.push([s, e]);\n    }\n    return ans;\n};` },
      { language: "go", code: `func merge(iv [][]int) [][]int {\n    sort.Slice(iv, func(i, j int) bool { return iv[i][0] < iv[j][0] })\n    var ans [][]int\n    for _, v := range iv {\n        if n := len(ans); n > 0 && v[0] <= ans[n-1][1] {\n            if v[1] > ans[n-1][1] { ans[n-1][1] = v[1] }\n        } else {\n            ans = append(ans, v)\n        }\n    }\n    return ans\n}` },
    ],
  },

  {
    id: 189,
    title: "轮转数组",
    titleEn: "Rotate Array",
    slug: "rotate-array",
    difficulty: "medium",
    category: "array",
    leetcodeUrl: "https://leetcode.cn/problems/rotate-array/",
    description: `给定一个整数数组 \`nums\`，将数组中的元素向右轮转 \`k\` 个位置，其中 \`k\` 是非负整数。

**示例：**
\`\`\`
输入: nums = [1,2,3,4,5,6,7], k = 3
输出: [5,6,7,1,2,3,4]
\`\`\``,
    approachOneLiner: "三次反转：整体反转、前 k 反转、后 n-k 反转。",
    approach: `先把 \`k\` 对 \`n\` 取模避免越界。
- 反转整个数组；
- 反转前 \`k\` 个元素；
- 反转剩余 \`n - k\` 个元素；
- 即得到右移 \`k\` 步的结果，原地完成、空间 O(1)。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void rotate(int[] nums, int k) {\n        int n = nums.length; k %= n;\n        reverse(nums, 0, n - 1);\n        reverse(nums, 0, k - 1);\n        reverse(nums, k, n - 1);\n    }\n    private void reverse(int[] a, int l, int r) {\n        while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def rotate(self, nums: list[int], k: int) -> None:\n        n = len(nums)\n        k %= n\n        if k == 0:\n            return\n        def reverse(l: int, r: int) -> None:\n            while l < r:\n                nums[l], nums[r] = nums[r], nums[l]\n                l += 1\n                r -= 1\n        reverse(0, n - 1)\n        reverse(0, k - 1)\n        reverse(k, n - 1)` },
      { language: "cpp", code: `class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        int n = nums.size(); k %= n;\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};` },
      { language: "javascript", code: `const rotate = function(nums, k) {\n    const n = nums.length; k %= n;\n    const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };\n    rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);\n};` },
      { language: "go", code: `func rotate(nums []int, k int) {\n    n := len(nums); k %= n\n    rev := func(l, r int) { for l < r { nums[l], nums[r] = nums[r], nums[l]; l++; r-- } }\n    rev(0, n-1); rev(0, k-1); rev(k, n-1)\n}` },
    ],
  },
  {
    id: 238,
    title: "除自身以外数组的乘积",
    titleEn: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    difficulty: "medium",
    category: "array",
    leetcodeUrl: "https://leetcode.cn/problems/product-of-array-except-self/",
    description: `给你一个整数数组 \`nums\`，返回数组 \`answer\`，其中 \`answer[i]\` 等于 \`nums\` 中除 \`nums[i]\` 之外其余各元素的乘积。请**不要使用除法**，并在 O(n) 时间内完成。

**示例：**
\`\`\`
输入: nums = [1,2,3,4]
输出: [24,12,8,6]
\`\`\``,
    approachOneLiner: "两次扫描，分别累乘左右前缀积。",
    approach: `第一遍从左到右扫描，把 \`ans[i]\` 设为左侧元素的累积。
第二遍从右往左扫描，维护右侧累积变量 \`right\`，将 \`ans[i] *= right\`，再 \`right *= nums[i]\`。
最终 \`ans[i]\` = 左积 × 右积，无需除法且空间 O(1)（输出数组不计）。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;\n            right *= nums[i];\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def productExceptSelf(self, nums):\n        n = len(nums)\n        ans = [1] * n\n        for i in range(1, n):\n            ans[i] = ans[i - 1] * nums[i - 1]\n        right = 1\n        for i in range(n - 1, -1, -1):\n            ans[i] *= right\n            right *= nums[i]\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> ans(n, 1);\n        for (int i = 1; i < n; ++i) ans[i] = ans[i - 1] * nums[i - 1];\n        int right = 1;\n        for (int i = n - 1; i >= 0; --i) { ans[i] *= right; right *= nums[i]; }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const productExceptSelf = function(nums) {\n    const n = nums.length, ans = new Array(n).fill(1);\n    for (let i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];\n    let right = 1;\n    for (let i = n - 1; i >= 0; i--) { ans[i] *= right; right *= nums[i]; }\n    return ans;\n};` },
      { language: "go", code: `func productExceptSelf(nums []int) []int {\n    n := len(nums)\n    ans := make([]int, n)\n    ans[0] = 1\n    for i := 1; i < n; i++ { ans[i] = ans[i-1] * nums[i-1] }\n    right := 1\n    for i := n - 1; i >= 0; i-- { ans[i] *= right; right *= nums[i] }\n    return ans\n}` },
    ],
  },
  {
    id: 41,
    title: "缺失的第一个正数",
    titleEn: "First Missing Positive",
    slug: "first-missing-positive",
    difficulty: "hard",
    category: "array",
    leetcodeUrl: "https://leetcode.cn/problems/first-missing-positive/",
    description: `给你一个未排序的整数数组 \`nums\`，请你找出其中没有出现的最小的正整数。要求时间复杂度 O(n)、额外空间 O(1)。

**示例：**
\`\`\`
输入: nums = [3,4,-1,1]
输出: 2
\`\`\``,
    approachOneLiner: "原地哈希：把 x 放到下标 x-1 处，再扫描定位空缺。",
    approach: `结果一定落在 \`[1, n+1]\` 中。
- 遍历数组，将值 \`x\` 满足 \`1 <= x <= n\` 的元素交换到下标 \`x-1\` 处；
- 注意循环 \`while\`，把当前位置一直交换到正确位置或越界为止；
- 第二遍扫描，第一个 \`nums[i] != i + 1\` 的位置即答案 \`i + 1\`；
- 若全部对应，则答案为 \`n + 1\`。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int firstMissingPositive(int[] nums) {\n        int n = nums.length;\n        for (int i = 0; i < n; i++) {\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n                int t = nums[nums[i] - 1];\n                nums[nums[i] - 1] = nums[i];\n                nums[i] = t;\n            }\n        }\n        for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n        return n + 1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def firstMissingPositive(self, nums):\n        n = len(nums)\n        for i in range(n):\n            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n                j = nums[i] - 1\n                nums[i], nums[j] = nums[j], nums[i]\n        for i in range(n):\n            if nums[i] != i + 1: return i + 1\n        return n + 1` },
      { language: "cpp", code: `class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        int n = nums.size();\n        for (int i = 0; i < n; ++i) {\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n                swap(nums[i], nums[nums[i] - 1]);\n            }\n        }\n        for (int i = 0; i < n; ++i) if (nums[i] != i + 1) return i + 1;\n        return n + 1;\n    }\n};` },
      { language: "javascript", code: `const firstMissingPositive = function(nums) {\n    const n = nums.length;\n    for (let i = 0; i < n; i++) {\n        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {\n            const j = nums[i] - 1;\n            [nums[i], nums[j]] = [nums[j], nums[i]];\n        }\n    }\n    for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;\n    return n + 1;\n};` },
      { language: "go", code: `func firstMissingPositive(nums []int) int {\n    n := len(nums)\n    for i := 0; i < n; i++ {\n        for nums[i] >= 1 && nums[i] <= n && nums[nums[i]-1] != nums[i] {\n            j := nums[i] - 1\n            nums[i], nums[j] = nums[j], nums[i]\n        }\n    }\n    for i := 0; i < n; i++ {\n        if nums[i] != i+1 { return i + 1 }\n    }\n    return n + 1\n}` },
    ],
  },

];

