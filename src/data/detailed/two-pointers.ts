import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 283,
    title: "移动零",
    titleEn: "Move Zeroes",
    slug: "move-zeroes",
    difficulty: "easy",
    category: "two-pointers",
    leetcodeUrl: "https://leetcode.cn/problems/move-zeroes/",
    description: `给定一个数组 \`nums\`，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。

请注意，必须在不复制数组的情况下原地对数组进行操作。`,
    approachOneLiner: "快慢指针：慢指针填非零元素，遍历完后剩余位置补零。",
    approach: `双指针 \`slow\` 和 \`fast\`：
- \`fast\` 扫描整个数组；
- 遇到非零元素，写到 \`slow\` 位置并 \`slow++\`；
- 最后将 \`[slow, n)\` 区间填 0。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void moveZeroes(int[] nums) {\n        int slow = 0;\n        for (int x : nums) if (x != 0) nums[slow++] = x;\n        while (slow < nums.length) nums[slow++] = 0;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def moveZeroes(self, nums: list[int]) -> None:\n        slow = 0\n        for x in nums:\n            if x != 0:\n                nums[slow] = x; slow += 1\n        for i in range(slow, len(nums)):\n            nums[i] = 0` },
      { language: "cpp", code: `class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int slow = 0;\n        for (int x : nums) if (x) nums[slow++] = x;\n        while (slow < (int)nums.size()) nums[slow++] = 0;\n    }\n};` },
      { language: "javascript", code: `const moveZeroes = function(nums) {\n    let slow = 0;\n    for (const x of nums) if (x !== 0) nums[slow++] = x;\n    while (slow < nums.length) nums[slow++] = 0;\n};` },
      { language: "go", code: `func moveZeroes(nums []int) {\n    slow := 0\n    for _, x := range nums { if x != 0 { nums[slow] = x; slow++ } }\n    for i := slow; i < len(nums); i++ { nums[i] = 0 }\n}` },
    ],
  },
  {
    id: 11,
    title: "盛最多水的容器",
    titleEn: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "medium",
    category: "two-pointers",
    leetcodeUrl: "https://leetcode.cn/problems/container-with-most-water/",
    description: `给定 n 个非负整数 \`a1, a2, ..., an\`，每个数代表坐标中的一个点 \`(i, ai)\`。在坐标内画 n 条垂直线，使得垂直线 i 的两个端点分别为 \`(i, ai)\` 和 \`(i, 0)\`。

找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。`,
    approachOneLiner: "首尾双指针，每次移动较短一侧以期换得更高的高度。",
    approach: `面积 = \`min(h[l], h[r]) * (r - l)\`。初始 \`l=0, r=n-1\`：
- 计算面积，更新答案；
- 由于宽度只会变小，**只能提升较短一侧的高度**才有可能扩大面积；
- 因此每次移动较矮的指针。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, Math.min(h[l], h[r]) * (r - l));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxArea(self, h: list[int]) -> int:\n        l, r, best = 0, len(h) - 1, 0\n        while l < r:\n            best = max(best, min(h[l], h[r]) * (r - l))\n            if h[l] < h[r]: l += 1\n            else: r -= 1\n        return best` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxArea(vector<int>& h) {\n        int l = 0, r = h.size() - 1, best = 0;\n        while (l < r) {\n            best = max(best, min(h[l], h[r]) * (r - l));\n            (h[l] < h[r]) ? l++ : r--;\n        }\n        return best;\n    }\n};` },
      { language: "javascript", code: `const maxArea = function(h) {\n    let l = 0, r = h.length - 1, best = 0;\n    while (l < r) {\n        best = Math.max(best, Math.min(h[l], h[r]) * (r - l));\n        h[l] < h[r] ? l++ : r--;\n    }\n    return best;\n};` },
      { language: "go", code: `func maxArea(h []int) int {\n    l, r, best := 0, len(h)-1, 0\n    for l < r {\n        a := min(h[l], h[r]) * (r - l)\n        if a > best { best = a }\n        if h[l] < h[r] { l++ } else { r-- }\n    }\n    return best\n}\nfunc min(a, b int) int { if a < b { return a }; return b }` },
    ],
  },
  {
    id: 15,
    title: "三数之和",
    titleEn: "3Sum",
    slug: "3sum",
    difficulty: "medium",
    category: "two-pointers",
    leetcodeUrl: "https://leetcode.cn/problems/3sum/",
    description: `给你一个整数数组 \`nums\`，判断是否存在三元组 \`[nums[i], nums[j], nums[k]]\` 满足 \`i != j、i != k 且 j != k\`，同时还满足 \`nums[i] + nums[j] + nums[k] == 0\`。

请你返回所有和为 0 且不重复的三元组。`,
    approachOneLiner: "排序后固定一个数，剩下两数用双指针，并跳过重复以去重。",
    approach: `1. 数组排序；
2. 枚举第一个数 \`nums[i]\`，若 > 0 提前结束；
3. 在 \`(i, n-1)\` 区间内用左右双指针寻找 \`-nums[i]\`；
4. 命中后**同时跳过左右两侧重复值**避免重复三元组；
5. 第一层枚举遇到与上次相同的 \`nums[i]\` 也要跳过。`,
    complexity: { time: "O(n^2)", space: "O(log n)", note: "排序栈空间。" },
    related: [1, 18],
    code: [
      { language: "java", code: `class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> ans = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (nums[i] > 0) break;\n            if (i > 0 && nums[i] == nums[i-1]) continue;\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (s == 0) {\n                    ans.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    while (l < r && nums[l] == nums[l+1]) l++;\n                    while (l < r && nums[r] == nums[r-1]) r--;\n                    l++; r--;\n                } else if (s < 0) l++; else r--;\n            }\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        nums.sort(); n = len(nums); ans = []\n        for i in range(n - 2):\n            if nums[i] > 0: break\n            if i > 0 and nums[i] == nums[i-1]: continue\n            l, r = i + 1, n - 1\n            while l < r:\n                s = nums[i] + nums[l] + nums[r]\n                if s == 0:\n                    ans.append([nums[i], nums[l], nums[r]])\n                    while l < r and nums[l] == nums[l+1]: l += 1\n                    while l < r and nums[r] == nums[r-1]: r -= 1\n                    l += 1; r -= 1\n                elif s < 0: l += 1\n                else: r -= 1\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> ans;\n        int n = nums.size();\n        for (int i = 0; i < n - 2; ++i) {\n            if (nums[i] > 0) break;\n            if (i && nums[i] == nums[i-1]) continue;\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (!s) {\n                    ans.push_back({nums[i], nums[l], nums[r]});\n                    while (l < r && nums[l] == nums[l+1]) l++;\n                    while (l < r && nums[r] == nums[r-1]) r--;\n                    l++; r--;\n                } else if (s < 0) l++; else r--;\n            }\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const threeSum = function(nums) {\n    nums.sort((a, b) => a - b);\n    const ans = [], n = nums.length;\n    for (let i = 0; i < n - 2; i++) {\n        if (nums[i] > 0) break;\n        if (i > 0 && nums[i] === nums[i-1]) continue;\n        let l = i + 1, r = n - 1;\n        while (l < r) {\n            const s = nums[i] + nums[l] + nums[r];\n            if (s === 0) {\n                ans.push([nums[i], nums[l], nums[r]]);\n                while (l < r && nums[l] === nums[l+1]) l++;\n                while (l < r && nums[r] === nums[r-1]) r--;\n                l++; r--;\n            } else if (s < 0) l++; else r--;\n        }\n    }\n    return ans;\n};` },
      { language: "go", code: `func threeSum(nums []int) [][]int {\n    sort.Ints(nums)\n    var ans [][]int\n    n := len(nums)\n    for i := 0; i < n-2; i++ {\n        if nums[i] > 0 { break }\n        if i > 0 && nums[i] == nums[i-1] { continue }\n        l, r := i+1, n-1\n        for l < r {\n            s := nums[i] + nums[l] + nums[r]\n            switch {\n            case s == 0:\n                ans = append(ans, []int{nums[i], nums[l], nums[r]})\n                for l < r && nums[l] == nums[l+1] { l++ }\n                for l < r && nums[r] == nums[r-1] { r-- }\n                l++; r--\n            case s < 0: l++\n            default: r--\n            }\n        }\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 42,
    title: "接雨水",
    titleEn: "Trapping Rain Water",
    slug: "trapping-rain-water",
    difficulty: "hard",
    category: "two-pointers",
    leetcodeUrl: "https://leetcode.cn/problems/trapping-rain-water/",
    description: `给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。`,
    approachOneLiner: "双指针 + 维护左右最大值，矮的一侧决定当前列能接的水量。",
    approach: `每根柱子上能接的水 = \`min(leftMax, rightMax) - height[i]\`。

双指针 \`l, r\` 从两端向中间逼近：
- 若 \`h[l] < h[r]\`：\`leftMax\` 决定 \`l\` 的接水量；
- 否则 \`rightMax\` 决定 \`r\` 的接水量；
- 这样始终能用"较矮的一侧"准确计算。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int trap(int[] h) {\n        int l = 0, r = h.length - 1, lm = 0, rm = 0, ans = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                lm = Math.max(lm, h[l]);\n                ans += lm - h[l]; l++;\n            } else {\n                rm = Math.max(rm, h[r]);\n                ans += rm - h[r]; r--;\n            }\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def trap(self, h: list[int]) -> int:\n        l, r = 0, len(h) - 1\n        lm = rm = ans = 0\n        while l < r:\n            if h[l] < h[r]:\n                lm = max(lm, h[l]); ans += lm - h[l]; l += 1\n            else:\n                rm = max(rm, h[r]); ans += rm - h[r]; r -= 1\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int trap(vector<int>& h) {\n        int l = 0, r = h.size() - 1, lm = 0, rm = 0, ans = 0;\n        while (l < r) {\n            if (h[l] < h[r]) { lm = max(lm, h[l]); ans += lm - h[l]; l++; }\n            else { rm = max(rm, h[r]); ans += rm - h[r]; r--; }\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `const trap = function(h) {\n    let l = 0, r = h.length - 1, lm = 0, rm = 0, ans = 0;\n    while (l < r) {\n        if (h[l] < h[r]) { lm = Math.max(lm, h[l]); ans += lm - h[l]; l++; }\n        else { rm = Math.max(rm, h[r]); ans += rm - h[r]; r--; }\n    }\n    return ans;\n};` },
      { language: "go", code: `func trap(h []int) int {\n    l, r, lm, rm, ans := 0, len(h)-1, 0, 0, 0\n    for l < r {\n        if h[l] < h[r] {\n            if h[l] > lm { lm = h[l] }\n            ans += lm - h[l]; l++\n        } else {\n            if h[r] > rm { rm = h[r] }\n            ans += rm - h[r]; r--\n        }\n    }\n    return ans\n}` },
    ],
  },

];

