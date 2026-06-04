import type { Problem } from "./types";

// 题目讲解数据（参照 LeetCode 官方 Hot 100 学习计划顺序整理）
// 每道题均包含：题面、最优思路一句话、详细思路、复杂度、5 种语言代码
export const problems: Problem[] = [
  // ============ 哈希 ============
  {
    id: 1,
    title: "两数之和",
    titleEn: "Two Sum",
    slug: "two-sum",
    difficulty: "easy",
    category: "hash",
    leetcodeUrl: "https://leetcode.cn/problems/two-sum/",
    description: `给定一个整数数组 \`nums\` 和一个整数目标值 \`target\`，请你在该数组中找出**和为目标值** \`target\` 的那两个整数，并返回它们的数组下标。

你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。

**示例 1：**
\`\`\`
输入: nums = [2,7,11,15], target = 9
输出: [0,1]
\`\`\`

**示例 2：**
\`\`\`
输入: nums = [3,2,4], target = 6
输出: [1,2]
\`\`\``,
    approachOneLiner: "一次遍历配合哈希表，查 target - x 是否已出现。",
    approach: `**核心思路**：用哈希表记录每个已遍历元素的"值 → 下标"映射。

**步骤**：
1. 遍历数组中每个元素 \`x\`；
2. 检查 \`target - x\` 是否在哈希表中；
   - 若存在，则得到一对答案；
   - 若不存在，将当前 \`x\` 与下标存入哈希表；
3. 题目保证有唯一解，必能在某次遍历中命中。`,
    complexity: { time: "O(n)", space: "O(n)", note: "每个元素仅访问一次。" },
    related: [15, 167],
    code: [
      {
        language: "java",
        code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (map.containsKey(need)) {
                return new int[]{map.get(need), i};
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      },
      {
        language: "python",
        code: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, x in enumerate(nums):
            if target - x in seen:
                return [seen[target - x], i]
            seen[x] = i
        return []`,
      },
      {
        language: "cpp",
        code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < (int)nums.size(); ++i) {
            int need = target - nums[i];
            auto it = mp.find(need);
            if (it != mp.end()) return {it->second, i};
            mp[nums[i]] = i;
        }
        return {};
    }
};`,
      },
      {
        language: "javascript",
        code: `var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (map.has(need)) return [map.get(need), i];
        map.set(nums[i], i);
    }
    return [];
};`,
      },
      {
        language: "go",
        code: `func twoSum(nums []int, target int) []int {
    m := make(map[int]int)
    for i, x := range nums {
        if j, ok := m[target-x]; ok {
            return []int{j, i}
        }
        m[x] = i
    }
    return nil
}`,
      },
    ],
  },
  {
    id: 49,
    title: "字母异位词分组",
    titleEn: "Group Anagrams",
    slug: "group-anagrams",
    difficulty: "medium",
    category: "hash",
    leetcodeUrl: "https://leetcode.cn/problems/group-anagrams/",
    description: `给你一个字符串数组，请你将**字母异位词**组合在一起。可以按任意顺序返回结果列表。

字母异位词是由重新排列源单词的所有字母得到的一个新单词。

**示例：**
\`\`\`
输入: strs = ["eat","tea","tan","ate","nat","bat"]
输出: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\``,
    approachOneLiner: "用排序后的字符串或字母频次作为哈希键归组。",
    approach: `**核心思路**：异位词的"特征"是相同的字母组成。
将每个字符串排序后作为 key，相同 key 的字符串收集到同一组。

**关键点**：除了排序，也可以用长度 26 的字母计数数组转字符串作为 key（更快）。`,
    complexity: { time: "O(n·k log k)", space: "O(n·k)", note: "k 为字符串平均长度。" },
    related: [242],
    code: [
      {
        language: "java",
        code: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] arr = s.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
      },
      {
        language: "python",
        code: `class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = {}
        for s in strs:
            key = ''.join(sorted(s))
            groups.setdefault(key, []).append(s)
        return list(groups.values())`,
      },
      {
        language: "cpp",
        code: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> mp;
        for (auto& s : strs) {
            string k = s; sort(k.begin(), k.end());
            mp[k].push_back(s);
        }
        vector<vector<string>> ans;
        for (auto& [_, v] : mp) ans.push_back(v);
        return ans;
    }
};`,
      },
      {
        language: "javascript",
        code: `var groupAnagrams = function(strs) {
    const map = new Map();
    for (const s of strs) {
        const key = [...s].sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(s);
    }
    return [...map.values()];
};`,
      },
      {
        language: "go",
        code: `func groupAnagrams(strs []string) [][]string {
    m := map[string][]string{}
    for _, s := range strs {
        b := []byte(s)
        sort.Slice(b, func(i, j int) bool { return b[i] < b[j] })
        k := string(b)
        m[k] = append(m[k], s)
    }
    ans := make([][]string, 0, len(m))
    for _, v := range m { ans = append(ans, v) }
    return ans
}`,
      },
    ],
  },
  {
    id: 128,
    title: "最长连续序列",
    titleEn: "Longest Consecutive Sequence",
    slug: "longest-consecutive-sequence",
    difficulty: "medium",
    category: "hash",
    leetcodeUrl: "https://leetcode.cn/problems/longest-consecutive-sequence/",
    description: `给定一个未排序的整数数组 \`nums\`，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。

请你设计并实现时间复杂度为 **O(n)** 的算法解决此问题。

**示例：**
\`\`\`
输入: nums = [100,4,200,1,3,2]
输出: 4   // 最长数字连续序列是 [1,2,3,4]
\`\`\``,
    approachOneLiner: "哈希集合 + 仅从“序列起点”向后枚举，单元素摊销 O(1)。",
    approach: `**核心思路**：
1. 把所有数字放入哈希集合；
2. 仅当 \`x - 1\` 不在集合中时，\`x\` 才是某段连续序列的起点；
3. 从 \`x\` 开始往后数 \`x+1, x+2, ...\`，统计长度。

**关键点**：每个数字最多被外层和内层各访问一次，整体 O(n)。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      {
        language: "java",
        code: `class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;
            int cur = x, len = 1;
            while (set.contains(cur + 1)) { cur++; len++; }
            best = Math.max(best, len);
        }
        return best;
    }
}`,
      },
      {
        language: "python",
        code: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        s = set(nums)
        best = 0
        for x in s:
            if x - 1 in s:
                continue
            y = x
            while y + 1 in s:
                y += 1
            best = max(best, y - x + 1)
        return best`,
      },
      {
        language: "cpp",
        code: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end());
        int best = 0;
        for (int x : s) {
            if (s.count(x - 1)) continue;
            int y = x;
            while (s.count(y + 1)) y++;
            best = max(best, y - x + 1);
        }
        return best;
    }
};`,
      },
      {
        language: "javascript",
        code: `var longestConsecutive = function(nums) {
    const s = new Set(nums);
    let best = 0;
    for (const x of s) {
        if (s.has(x - 1)) continue;
        let y = x;
        while (s.has(y + 1)) y++;
        best = Math.max(best, y - x + 1);
    }
    return best;
};`,
      },
      {
        language: "go",
        code: `func longestConsecutive(nums []int) int {
    s := map[int]struct{}{}
    for _, x := range nums { s[x] = struct{}{} }
    best := 0
    for x := range s {
        if _, ok := s[x-1]; ok { continue }
        y := x
        for { if _, ok := s[y+1]; ok { y++ } else { break } }
        if y-x+1 > best { best = y - x + 1 }
    }
    return best
}`,
      },
    ],
  },

  // ============ 双指针 ============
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
      { language: "javascript", code: `var moveZeroes = function(nums) {\n    let slow = 0;\n    for (const x of nums) if (x !== 0) nums[slow++] = x;\n    while (slow < nums.length) nums[slow++] = 0;\n};` },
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
      { language: "javascript", code: `var maxArea = function(h) {\n    let l = 0, r = h.length - 1, best = 0;\n    while (l < r) {\n        best = Math.max(best, Math.min(h[l], h[r]) * (r - l));\n        h[l] < h[r] ? l++ : r--;\n    }\n    return best;\n};` },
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
      { language: "javascript", code: `var threeSum = function(nums) {\n    nums.sort((a, b) => a - b);\n    const ans = [], n = nums.length;\n    for (let i = 0; i < n - 2; i++) {\n        if (nums[i] > 0) break;\n        if (i > 0 && nums[i] === nums[i-1]) continue;\n        let l = i + 1, r = n - 1;\n        while (l < r) {\n            const s = nums[i] + nums[l] + nums[r];\n            if (s === 0) {\n                ans.push([nums[i], nums[l], nums[r]]);\n                while (l < r && nums[l] === nums[l+1]) l++;\n                while (l < r && nums[r] === nums[r-1]) r--;\n                l++; r--;\n            } else if (s < 0) l++; else r--;\n        }\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `var trap = function(h) {\n    let l = 0, r = h.length - 1, lm = 0, rm = 0, ans = 0;\n    while (l < r) {\n        if (h[l] < h[r]) { lm = Math.max(lm, h[l]); ans += lm - h[l]; l++; }\n        else { rm = Math.max(rm, h[r]); ans += rm - h[r]; r--; }\n    }\n    return ans;\n};` },
      { language: "go", code: `func trap(h []int) int {\n    l, r, lm, rm, ans := 0, len(h)-1, 0, 0, 0\n    for l < r {\n        if h[l] < h[r] {\n            if h[l] > lm { lm = h[l] }\n            ans += lm - h[l]; l++\n        } else {\n            if h[r] > rm { rm = h[r] }\n            ans += rm - h[r]; r--\n        }\n    }\n    return ans\n}` },
    ],
  },

  // ============ 滑动窗口 ============
  {
    id: 3,
    title: "无重复字符的最长子串",
    titleEn: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    difficulty: "medium",
    category: "sliding-window",
    leetcodeUrl: "https://leetcode.cn/problems/longest-substring-without-repeating-characters/",
    description: `给定一个字符串 \`s\`，请你找出其中不含有重复字符的**最长子串**的长度。`,
    approachOneLiner: "滑动窗口 + 哈希记录最近位置，遇到重复字符就把左指针跳到上一次出现位置 + 1。",
    approach: `维护窗口 \`[l, r]\`，哈希表记录字符最近一次出现下标：
- 若 \`s[r]\` 在窗口内出现过，将 \`l\` 跳到 \`max(l, prev + 1)\`；
- 更新答案 \`r - l + 1\`。`,
    complexity: { time: "O(n)", space: "O(|Σ|)" },
    code: [
      { language: "java", code: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        last = {}\n        l = best = 0\n        for r, c in enumerate(s):\n            if c in last and last[c] >= l:\n                l = last[c] + 1\n            last[c] = r\n            best = max(best, r - l + 1)\n        return best` },
      { language: "cpp", code: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        unordered_map<char, int> last;\n        int l = 0, best = 0;\n        for (int r = 0; r < (int)s.size(); ++r) {\n            auto it = last.find(s[r]);\n            if (it != last.end()) l = max(l, it->second + 1);\n            last[s[r]] = r;\n            best = max(best, r - l + 1);\n        }\n        return best;\n    }\n};` },
      { language: "javascript", code: `var lengthOfLongestSubstring = function(s) {\n    const last = new Map();\n    let l = 0, best = 0;\n    for (let r = 0; r < s.length; r++) {\n        if (last.has(s[r])) l = Math.max(l, last.get(s[r]) + 1);\n        last.set(s[r], r);\n        best = Math.max(best, r - l + 1);\n    }\n    return best;\n};` },
      { language: "go", code: `func lengthOfLongestSubstring(s string) int {\n    last := map[byte]int{}\n    l, best := 0, 0\n    for r := 0; r < len(s); r++ {\n        if j, ok := last[s[r]]; ok && j >= l { l = j + 1 }\n        last[s[r]] = r\n        if r - l + 1 > best { best = r - l + 1 }\n    }\n    return best\n}` },
    ],
  },
  {
    id: 438,
    title: "找到字符串中所有字母异位词",
    titleEn: "Find All Anagrams in a String",
    slug: "find-all-anagrams-in-a-string",
    difficulty: "medium",
    category: "sliding-window",
    leetcodeUrl: "https://leetcode.cn/problems/find-all-anagrams-in-a-string/",
    description: `给定两个字符串 \`s\` 和 \`p\`，找到 \`s\` 中所有 \`p\` 的字母异位词的子串，返回这些子串的起始索引。`,
    approachOneLiner: "固定长度滑窗 + 字母频次数组对比。",
    approach: `维护长度为 \`p.length\` 的窗口和两个长度为 26 的频次数组：
- 每滑动一步加新字符、删旧字符；
- 频次数组完全相等则记录起始下标。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<Integer> findAnagrams(String s, String p) {\n        List<Integer> ans = new ArrayList<>();\n        if (s.length() < p.length()) return ans;\n        int[] cp = new int[26], cs = new int[26];\n        for (char c : p.toCharArray()) cp[c - 'a']++;\n        int k = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            cs[s.charAt(i) - 'a']++;\n            if (i >= k) cs[s.charAt(i - k) - 'a']--;\n            if (Arrays.equals(cs, cp)) ans.add(i - k + 1);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def findAnagrams(self, s: str, p: str) -> list[int]:\n        from collections import Counter\n        cp, cs = Counter(p), Counter()\n        k, ans = len(p), []\n        for i, c in enumerate(s):\n            cs[c] += 1\n            if i >= k:\n                old = s[i - k]\n                cs[old] -= 1\n                if cs[old] == 0: del cs[old]\n            if cs == cp: ans.append(i - k + 1)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> findAnagrams(string s, string p) {\n        vector<int> ans;\n        if (s.size() < p.size()) return ans;\n        int cp[26]{}, cs[26]{}, k = p.size();\n        for (char c : p) cp[c - 'a']++;\n        for (int i = 0; i < (int)s.size(); ++i) {\n            cs[s[i] - 'a']++;\n            if (i >= k) cs[s[i - k] - 'a']--;\n            if (i >= k - 1 && memcmp(cp, cs, sizeof cp) == 0) ans.push_back(i - k + 1);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var findAnagrams = function(s, p) {\n    const ans = [], k = p.length;\n    if (s.length < k) return ans;\n    const cp = new Array(26).fill(0), cs = new Array(26).fill(0);\n    for (const c of p) cp[c.charCodeAt(0) - 97]++;\n    const eq = () => cp.every((v, i) => v === cs[i]);\n    for (let i = 0; i < s.length; i++) {\n        cs[s.charCodeAt(i) - 97]++;\n        if (i >= k) cs[s.charCodeAt(i - k) - 97]--;\n        if (i >= k - 1 && eq()) ans.push(i - k + 1);\n    }\n    return ans;\n};` },
      { language: "go", code: `func findAnagrams(s string, p string) []int {\n    var ans []int\n    k := len(p)\n    if len(s) < k { return ans }\n    var cp, cs [26]int\n    for i := 0; i < k; i++ { cp[p[i]-'a']++ }\n    for i := 0; i < len(s); i++ {\n        cs[s[i]-'a']++\n        if i >= k { cs[s[i-k]-'a']-- }\n        if i >= k-1 && cs == cp { ans = append(ans, i-k+1) }\n    }\n    return ans\n}` },
    ],
  },

  // ============ 子串 ============
  {
    id: 560,
    title: "和为 K 的子数组",
    titleEn: "Subarray Sum Equals K",
    slug: "subarray-sum-equals-k",
    difficulty: "medium",
    category: "substring",
    leetcodeUrl: "https://leetcode.cn/problems/subarray-sum-equals-k/",
    description: `给你一个整数数组 \`nums\` 和一个整数 \`k\`，请你统计并返回该数组中和为 \`k\` 的连续子数组的个数。`,
    approachOneLiner: "前缀和 + 哈希：累计 prefix - k 出现过的次数即为答案。",
    approach: `令 \`pre[i]\` 为前缀和。子数组 \`(j, i]\` 和为 \`k\` 等价于 \`pre[i] - pre[j] = k\`。
遍历数组维护当前前缀和 \`s\`，用哈希表统计 \`s - k\` 已出现次数累加。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> cnt = new HashMap<>();\n        cnt.put(0, 1);\n        int s = 0, ans = 0;\n        for (int x : nums) {\n            s += x;\n            ans += cnt.getOrDefault(s - k, 0);\n            cnt.merge(s, 1, Integer::sum);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def subarraySum(self, nums: list[int], k: int) -> int:\n        from collections import Counter\n        cnt = Counter({0: 1})\n        s = ans = 0\n        for x in nums:\n            s += x\n            ans += cnt[s - k]\n            cnt[s] += 1\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        unordered_map<int,int> cnt; cnt[0] = 1;\n        int s = 0, ans = 0;\n        for (int x : nums) {\n            s += x;\n            ans += cnt[s - k];\n            cnt[s]++;\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var subarraySum = function(nums, k) {\n    const cnt = new Map([[0, 1]]);\n    let s = 0, ans = 0;\n    for (const x of nums) {\n        s += x;\n        ans += cnt.get(s - k) ?? 0;\n        cnt.set(s, (cnt.get(s) ?? 0) + 1);\n    }\n    return ans;\n};` },
      { language: "go", code: `func subarraySum(nums []int, k int) int {\n    cnt := map[int]int{0: 1}\n    s, ans := 0, 0\n    for _, x := range nums {\n        s += x\n        ans += cnt[s-k]\n        cnt[s]++\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 76,
    title: "最小覆盖子串",
    titleEn: "Minimum Window Substring",
    slug: "minimum-window-substring",
    difficulty: "hard",
    category: "substring",
    leetcodeUrl: "https://leetcode.cn/problems/minimum-window-substring/",
    description: `给你一个字符串 \`s\`、一个字符串 \`t\`。返回 \`s\` 中涵盖 \`t\` 所有字符的最小子串。如果不存在则返回空字符串。`,
    approachOneLiner: "可变滑窗 + need 计数 + valid 字符种类数判断是否可缩。",
    approach: `用 \`need\` 记录 \`t\` 的字符频次，\`valid\` 表示已满足的字符种类数：
- 右指针扩张：每加入一个字符若使其计数刚好满足 \`need\` 则 \`valid++\`；
- 当 \`valid == |need|\` 时尝试收缩左指针，记录最优窗口。`,
    complexity: { time: "O(n + m)", space: "O(|Σ|)" },
    code: [
      { language: "java", code: `class Solution {\n    public String minWindow(String s, String t) {\n        Map<Character, Integer> need = new HashMap<>(), have = new HashMap<>();\n        for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);\n        int valid = 0, l = 0, best = Integer.MAX_VALUE, start = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (need.containsKey(c)) {\n                have.merge(c, 1, Integer::sum);\n                if (have.get(c).equals(need.get(c))) valid++;\n            }\n            while (valid == need.size()) {\n                if (r - l + 1 < best) { best = r - l + 1; start = l; }\n                char d = s.charAt(l++);\n                if (need.containsKey(d)) {\n                    if (have.get(d).equals(need.get(d))) valid--;\n                    have.merge(d, -1, Integer::sum);\n                }\n            }\n        }\n        return best == Integer.MAX_VALUE ? "" : s.substring(start, start + best);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        from collections import Counter\n        need = Counter(t)\n        have = Counter()\n        valid = 0\n        l, best, start = 0, float('inf'), 0\n        for r, c in enumerate(s):\n            if c in need:\n                have[c] += 1\n                if have[c] == need[c]: valid += 1\n            while valid == len(need):\n                if r - l + 1 < best:\n                    best, start = r - l + 1, l\n                d = s[l]; l += 1\n                if d in need:\n                    if have[d] == need[d]: valid -= 1\n                    have[d] -= 1\n        return '' if best == float('inf') else s[start:start + best]` },
      { language: "cpp", code: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        unordered_map<char,int> need, have;\n        for (char c : t) need[c]++;\n        int valid = 0, l = 0, best = INT_MAX, start = 0;\n        for (int r = 0; r < (int)s.size(); ++r) {\n            char c = s[r];\n            if (need.count(c) && ++have[c] == need[c]) valid++;\n            while (valid == (int)need.size()) {\n                if (r - l + 1 < best) { best = r - l + 1; start = l; }\n                char d = s[l++];\n                if (need.count(d)) {\n                    if (have[d] == need[d]) valid--;\n                    have[d]--;\n                }\n            }\n        }\n        return best == INT_MAX ? "" : s.substr(start, best);\n    }\n};` },
      { language: "javascript", code: `var minWindow = function(s, t) {\n    const need = new Map(), have = new Map();\n    for (const c of t) need.set(c, (need.get(c) ?? 0) + 1);\n    let valid = 0, l = 0, best = Infinity, start = 0;\n    for (let r = 0; r < s.length; r++) {\n        const c = s[r];\n        if (need.has(c)) {\n            have.set(c, (have.get(c) ?? 0) + 1);\n            if (have.get(c) === need.get(c)) valid++;\n        }\n        while (valid === need.size) {\n            if (r - l + 1 < best) { best = r - l + 1; start = l; }\n            const d = s[l++];\n            if (need.has(d)) {\n                if (have.get(d) === need.get(d)) valid--;\n                have.set(d, have.get(d) - 1);\n            }\n        }\n    }\n    return best === Infinity ? "" : s.substr(start, best);\n};` },
      { language: "go", code: `func minWindow(s string, t string) string {\n    need := map[byte]int{}\n    have := map[byte]int{}\n    for i := 0; i < len(t); i++ { need[t[i]]++ }\n    valid, l := 0, 0\n    best, start := math.MaxInt32, 0\n    for r := 0; r < len(s); r++ {\n        c := s[r]\n        if _, ok := need[c]; ok {\n            have[c]++\n            if have[c] == need[c] { valid++ }\n        }\n        for valid == len(need) {\n            if r-l+1 < best { best = r-l+1; start = l }\n            d := s[l]; l++\n            if _, ok := need[d]; ok {\n                if have[d] == need[d] { valid-- }\n                have[d]--\n            }\n        }\n    }\n    if best == math.MaxInt32 { return "" }\n    return s[start : start+best]\n}` },
    ],
  },

  // ============ 普通数组 ============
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
      { language: "java", code: `class Solution {\n    public int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        cur = best = nums[0]\n        for x in nums[1:]:\n            cur = max(x, cur + x)\n            best = max(best, cur)\n        return best` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < (int)nums.size(); ++i) {\n            cur = max(nums[i], cur + nums[i]);\n            best = max(best, cur);\n        }\n        return best;\n    }\n};` },
      { language: "javascript", code: `var maxSubArray = function(nums) {\n    let cur = nums[0], best = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        cur = Math.max(nums[i], cur + nums[i]);\n        best = Math.max(best, cur);\n    }\n    return best;\n};` },
      { language: "go", code: `func maxSubArray(nums []int) int {\n    cur, best := nums[0], nums[0]\n    for i := 1; i < len(nums); i++ {\n        if cur+nums[i] > nums[i] { cur += nums[i] } else { cur = nums[i] }\n        if cur > best { best = cur }\n    }\n    return best\n}` },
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
      { language: "javascript", code: `var merge = function(intervals) {\n    intervals.sort((a, b) => a[0] - b[0]);\n    const ans = [];\n    for (const [s, e] of intervals) {\n        if (ans.length && s <= ans[ans.length-1][1]) ans[ans.length-1][1] = Math.max(ans[ans.length-1][1], e);\n        else ans.push([s, e]);\n    }\n    return ans;\n};` },
      { language: "go", code: `func merge(iv [][]int) [][]int {\n    sort.Slice(iv, func(i, j int) bool { return iv[i][0] < iv[j][0] })\n    var ans [][]int\n    for _, v := range iv {\n        if n := len(ans); n > 0 && v[0] <= ans[n-1][1] {\n            if v[1] > ans[n-1][1] { ans[n-1][1] = v[1] }\n        } else {\n            ans = append(ans, v)\n        }\n    }\n    return ans\n}` },
    ],
  },

  // ============ 链表 ============
  {
    id: 206,
    title: "反转链表",
    titleEn: "Reverse Linked List",
    slug: "reverse-linked-list",
    difficulty: "easy",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/reverse-linked-list/",
    description: `给你单链表的头节点 \`head\`，请你反转链表，并返回反转后的链表。`,
    approachOneLiner: "三指针迭代：保存 next，反转 cur.next，向后推进。",
    approach: `维护 \`prev = null, cur = head\`：
- 暂存 \`next = cur.next\`；
- \`cur.next = prev\`；
- \`prev = cur, cur = next\`。
最终 \`prev\` 即为新头。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur; cur = next;\n        }\n        return prev;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def reverseList(self, head):\n        prev, cur = None, head\n        while cur:\n            nxt = cur.next\n            cur.next = prev\n            prev = cur; cur = nxt\n        return prev` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode *prev = nullptr, *cur = head;\n        while (cur) { auto nx = cur->next; cur->next = prev; prev = cur; cur = nx; }\n        return prev;\n    }\n};` },
      { language: "javascript", code: `var reverseList = function(head) {\n    let prev = null, cur = head;\n    while (cur) { const nx = cur.next; cur.next = prev; prev = cur; cur = nx; }\n    return prev;\n};` },
      { language: "go", code: `func reverseList(head *ListNode) *ListNode {\n    var prev *ListNode\n    cur := head\n    for cur != nil { nx := cur.Next; cur.Next = prev; prev = cur; cur = nx }\n    return prev\n}` },
    ],
  },
  {
    id: 21,
    title: "合并两个有序链表",
    titleEn: "Merge Two Sorted Lists",
    slug: "merge-two-sorted-lists",
    difficulty: "easy",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/merge-two-sorted-lists/",
    description: `将两个升序链表合并为一个新的升序链表并返回。`,
    approachOneLiner: "虚头节点 + 双指针逐个比较接到尾部。",
    approach: `引入 \`dummy\` 头节点简化边界，\`tail\` 指向当前合并尾部，每次接较小者，最后接上未完结的一侧。`,
    complexity: { time: "O(n + m)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode mergeTwoLists(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def mergeTwoLists(self, a, b):\n        dummy = tail = ListNode()\n        while a and b:\n            if a.val <= b.val: tail.next, a = a, a.next\n            else: tail.next, b = b, b.next\n            tail = tail.next\n        tail.next = a or b\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* a, ListNode* b) {\n        ListNode dummy(0), *t = &dummy;\n        while (a && b) {\n            if (a->val <= b->val) { t->next = a; a = a->next; }\n            else { t->next = b; b = b->next; }\n            t = t->next;\n        }\n        t->next = a ? a : b;\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var mergeTwoLists = function(a, b) {\n    const dummy = { next: null };\n    let t = dummy;\n    while (a && b) {\n        if (a.val <= b.val) { t.next = a; a = a.next; }\n        else { t.next = b; b = b.next; }\n        t = t.next;\n    }\n    t.next = a || b;\n    return dummy.next;\n};` },
      { language: "go", code: `func mergeTwoLists(a, b *ListNode) *ListNode {\n    dummy := &ListNode{}\n    t := dummy\n    for a != nil && b != nil {\n        if a.Val <= b.Val { t.Next = a; a = a.Next } else { t.Next = b; b = b.Next }\n        t = t.Next\n    }\n    if a != nil { t.Next = a } else { t.Next = b }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 141,
    title: "环形链表",
    titleEn: "Linked List Cycle",
    slug: "linked-list-cycle",
    difficulty: "easy",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/linked-list-cycle/",
    description: `给你一个链表的头节点 \`head\`，判断链表中是否有环。`,
    approachOneLiner: "Floyd 快慢指针，若有环则必相遇。",
    approach: `\`slow\` 每次走 1 步，\`fast\` 每次走 2 步：
- 无环时 \`fast\` 先到末尾返回 false；
- 有环则两者最终在环中相遇。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `public class Solution {\n    public boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next; fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def hasCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow = slow.next; fast = fast.next.next\n            if slow is fast: return True\n        return False` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool hasCycle(ListNode* head) {\n        ListNode *slow = head, *fast = head;\n        while (fast && fast->next) {\n            slow = slow->next; fast = fast->next->next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n};` },
      { language: "javascript", code: `var hasCycle = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n    return false;\n};` },
      { language: "go", code: `func hasCycle(head *ListNode) bool {\n    slow, fast := head, head\n    for fast != nil && fast.Next != nil {\n        slow = slow.Next; fast = fast.Next.Next\n        if slow == fast { return true }\n    }\n    return false\n}` },
    ],
  },

  // ============ 二叉树 ============
  {
    id: 94,
    title: "二叉树的中序遍历",
    titleEn: "Binary Tree Inorder Traversal",
    slug: "binary-tree-inorder-traversal",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/binary-tree-inorder-traversal/",
    description: `给定一个二叉树的根节点 \`root\`，返回它的**中序**遍历。`,
    approachOneLiner: "递归「左—根—右」，或显式栈迭代。",
    approach: `递归极简，迭代版用栈：循环把左子链全部入栈，弹出并访问，再转向右子树。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<Integer> inorderTraversal(TreeNode root) {\n        List<Integer> ans = new ArrayList<>();\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode cur = root;\n        while (cur != null || !st.isEmpty()) {\n            while (cur != null) { st.push(cur); cur = cur.left; }\n            cur = st.pop();\n            ans.add(cur.val);\n            cur = cur.right;\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def inorderTraversal(self, root):\n        ans, st, cur = [], [], root\n        while cur or st:\n            while cur:\n                st.append(cur); cur = cur.left\n            cur = st.pop(); ans.append(cur.val); cur = cur.right\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> inorderTraversal(TreeNode* root) {\n        vector<int> ans; stack<TreeNode*> st; auto cur = root;\n        while (cur || !st.empty()) {\n            while (cur) { st.push(cur); cur = cur->left; }\n            cur = st.top(); st.pop();\n            ans.push_back(cur->val); cur = cur->right;\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var inorderTraversal = function(root) {\n    const ans = [], st = [];\n    let cur = root;\n    while (cur || st.length) {\n        while (cur) { st.push(cur); cur = cur.left; }\n        cur = st.pop(); ans.push(cur.val); cur = cur.right;\n    }\n    return ans;\n};` },
      { language: "go", code: `func inorderTraversal(root *TreeNode) []int {\n    var ans []int\n    var st []*TreeNode\n    cur := root\n    for cur != nil || len(st) > 0 {\n        for cur != nil { st = append(st, cur); cur = cur.Left }\n        cur = st[len(st)-1]; st = st[:len(st)-1]\n        ans = append(ans, cur.Val); cur = cur.Right\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 104,
    title: "二叉树的最大深度",
    titleEn: "Maximum Depth of Binary Tree",
    slug: "maximum-depth-of-binary-tree",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/maximum-depth-of-binary-tree/",
    description: `给定一个二叉树，找出其最大深度。`,
    approachOneLiner: "递归取左右子树最大深度 +1。",
    approach: `\`depth(root) = root == null ? 0 : max(depth(left), depth(right)) + 1\`。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxDepth(self, root):\n        if not root: return 0\n        return max(self.maxDepth(root.left), self.maxDepth(root.right)) + 1` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxDepth(TreeNode* root) { return root ? max(maxDepth(root->left), maxDepth(root->right)) + 1 : 0; }\n};` },
      { language: "javascript", code: `var maxDepth = function(root) {\n    if (!root) return 0;\n    return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;\n};` },
      { language: "go", code: `func maxDepth(root *TreeNode) int {\n    if root == nil { return 0 }\n    l, r := maxDepth(root.Left), maxDepth(root.Right)\n    if l > r { return l + 1 }\n    return r + 1\n}` },
    ],
  },

  // ============ DP ============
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
      { language: "javascript", code: `var climbStairs = function(n) {\n    let a = 1, b = 1;\n    for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n    return b;\n};` },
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
      { language: "javascript", code: `var rob = function(nums) {\n    let prev = 0, cur = 0;\n    for (const x of nums) [prev, cur] = [cur, Math.max(cur, prev + x)];\n    return cur;\n};` },
      { language: "go", code: `func rob(nums []int) int {\n    prev, cur := 0, 0\n    for _, x := range nums {\n        t := cur; if prev+x > cur { t = prev + x }\n        prev = cur; cur = t\n    }\n    return cur\n}` },
    ],
  },
];

export const detailedProblemIds = new Set(problems.map((p) => p.id));
