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

  // ============ 子串（续） ============
  {
    id: 239,
    title: "滑动窗口最大值",
    titleEn: "Sliding Window Maximum",
    slug: "sliding-window-maximum",
    difficulty: "hard",
    category: "substring",
    leetcodeUrl: "https://leetcode.cn/problems/sliding-window-maximum/",
    description: `给你一个整数数组 \`nums\`，有一个大小为 \`k\` 的滑动窗口从数组最左侧移动到最右侧，返回每次窗口移动时窗口内的最大值。

**示例：**
\`\`\`
输入: nums = [1,3,-1,-3,5,3,6,7], k = 3
输出: [3,3,5,5,6,7]
\`\`\``,
    approachOneLiner: "单调递减双端队列，维护窗口内候选最大值。",
    approach: `**核心**：维护一个存放下标的双端队列，使下标对应的值**单调递减**。
- 入队时把队尾比当前值小的元素全部弹出，再把当前下标入队尾；
- 队首下标若已超出窗口范围（\`i - k\`）则弹出；
- 当 \`i >= k - 1\` 时，队首即为当前窗口的最大值。`,
    complexity: { time: "O(n)", space: "O(k)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        int n = nums.length;\n        int[] ans = new int[n - k + 1];\n        Deque<Integer> dq = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();\n            dq.offerLast(i);\n            if (dq.peekFirst() <= i - k) dq.pollFirst();\n            if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `from collections import deque\nclass Solution:\n    def maxSlidingWindow(self, nums, k):\n        dq, ans = deque(), []\n        for i, x in enumerate(nums):\n            while dq and nums[dq[-1]] < x:\n                dq.pop()\n            dq.append(i)\n            if dq[0] <= i - k:\n                dq.popleft()\n            if i >= k - 1:\n                ans.append(nums[dq[0]])\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        deque<int> dq; vector<int> ans;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();\n            dq.push_back(i);\n            if (dq.front() <= i - k) dq.pop_front();\n            if (i >= k - 1) ans.push_back(nums[dq.front()]);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var maxSlidingWindow = function(nums, k) {\n    const dq = [], ans = [];\n    for (let i = 0; i < nums.length; i++) {\n        while (dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();\n        dq.push(i);\n        if (dq[0] <= i - k) dq.shift();\n        if (i >= k - 1) ans.push(nums[dq[0]]);\n    }\n    return ans;\n};` },
      { language: "go", code: `func maxSlidingWindow(nums []int, k int) []int {\n    dq, ans := []int{}, []int{}\n    for i, x := range nums {\n        for len(dq) > 0 && nums[dq[len(dq)-1]] < x { dq = dq[:len(dq)-1] }\n        dq = append(dq, i)\n        if dq[0] <= i-k { dq = dq[1:] }\n        if i >= k-1 { ans = append(ans, nums[dq[0]]) }\n    }\n    return ans\n}` },
    ],
  },

  // ============ 普通数组（续） ============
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
      { language: "python", code: `class Solution:\n    def rotate(self, nums, k):\n        n = len(nums); k %= n\n        nums[:] = nums[-k:] + nums[:-k] if k else nums` },
      { language: "cpp", code: `class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        int n = nums.size(); k %= n;\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};` },
      { language: "javascript", code: `var rotate = function(nums, k) {\n    const n = nums.length; k %= n;\n    const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };\n    rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);\n};` },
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
      { language: "javascript", code: `var productExceptSelf = function(nums) {\n    const n = nums.length, ans = new Array(n).fill(1);\n    for (let i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];\n    let right = 1;\n    for (let i = n - 1; i >= 0; i--) { ans[i] *= right; right *= nums[i]; }\n    return ans;\n};` },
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
      { language: "javascript", code: `var firstMissingPositive = function(nums) {\n    const n = nums.length;\n    for (let i = 0; i < n; i++) {\n        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {\n            const j = nums[i] - 1;\n            [nums[i], nums[j]] = [nums[j], nums[i]];\n        }\n    }\n    for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;\n    return n + 1;\n};` },
      { language: "go", code: `func firstMissingPositive(nums []int) int {\n    n := len(nums)\n    for i := 0; i < n; i++ {\n        for nums[i] >= 1 && nums[i] <= n && nums[nums[i]-1] != nums[i] {\n            j := nums[i] - 1\n            nums[i], nums[j] = nums[j], nums[i]\n        }\n    }\n    for i := 0; i < n; i++ {\n        if nums[i] != i+1 { return i + 1 }\n    }\n    return n + 1\n}` },
    ],
  },

  // ============ 矩阵 ============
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
      { language: "javascript", code: `var setZeroes = function(m) {\n    const R = m.length, C = m[0].length;\n    let fr = false, fc = false;\n    for (let j = 0; j < C; j++) if (m[0][j] === 0) fr = true;\n    for (let i = 0; i < R; i++) if (m[i][0] === 0) fc = true;\n    for (let i = 1; i < R; i++)\n        for (let j = 1; j < C; j++)\n            if (m[i][j] === 0) { m[i][0] = 0; m[0][j] = 0; }\n    for (let i = 1; i < R; i++)\n        for (let j = 1; j < C; j++)\n            if (m[i][0] === 0 || m[0][j] === 0) m[i][j] = 0;\n    if (fr) for (let j = 0; j < C; j++) m[0][j] = 0;\n    if (fc) for (let i = 0; i < R; i++) m[i][0] = 0;\n};` },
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
      { language: "javascript", code: `var spiralOrder = function(m) {\n    const ans = [];\n    let t = 0, b = m.length - 1, l = 0, r = m[0].length - 1;\n    while (t <= b && l <= r) {\n        for (let j = l; j <= r; j++) ans.push(m[t][j]); t++;\n        for (let i = t; i <= b; i++) ans.push(m[i][r]); r--;\n        if (t <= b) for (let j = r; j >= l; j--) ans.push(m[b][j]);\n        b--;\n        if (l <= r) for (let i = b; i >= t; i--) ans.push(m[i][l]);\n        l++;\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `var rotate = function(m) {\n    const n = m.length;\n    for (let i = 0; i < n; i++)\n        for (let j = i + 1; j < n; j++)\n            [m[i][j], m[j][i]] = [m[j][i], m[i][j]];\n    for (const row of m) row.reverse();\n};` },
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
      { language: "javascript", code: `var searchMatrix = function(m, target) {\n    let i = 0, j = m[0].length - 1;\n    while (i < m.length && j >= 0) {\n        if (m[i][j] === target) return true;\n        if (m[i][j] > target) j--; else i++;\n    }\n    return false;\n};` },
      { language: "go", code: `func searchMatrix(m [][]int, target int) bool {\n    i, j := 0, len(m[0])-1\n    for i < len(m) && j >= 0 {\n        if m[i][j] == target { return true }\n        if m[i][j] > target { j-- } else { i++ }\n    }\n    return false\n}` },
    ],
  },

  // ============ 链表（续） ============
  {
    id: 160,
    title: "相交链表",
    titleEn: "Intersection of Two Linked Lists",
    slug: "intersection-of-two-linked-lists",
    difficulty: "easy",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/intersection-of-two-linked-lists/",
    description: `给你两个单链表的头节点 \`headA\` 和 \`headB\`，请你找出并返回两个单链表相交的起始节点。如果两个链表不存在相交节点，返回 \`null\`。`,
    approachOneLiner: "双指针交替走，对齐后必相遇于交点。",
    approach: `两条链表长度可能不同。让指针 \`a\` 走完 A 后跳到 B，\`b\` 走完 B 后跳到 A：
- 若有交点，两指针走 \`lenA + lenB\` 步内必同时到达交点；
- 若无交点，二者最终同时为 \`null\` 退出循环。`,
    complexity: { time: "O(m+n)", space: "O(1)" },
    code: [
      { language: "java", code: `public class Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        ListNode a = headA, b = headB;\n        while (a != b) {\n            a = (a == null) ? headB : a.next;\n            b = (b == null) ? headA : b.next;\n        }\n        return a;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def getIntersectionNode(self, headA, headB):\n        a, b = headA, headB\n        while a is not b:\n            a = headB if a is None else a.next\n            b = headA if b is None else b.next\n        return a` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {\n        ListNode *a = headA, *b = headB;\n        while (a != b) {\n            a = a ? a->next : headB;\n            b = b ? b->next : headA;\n        }\n        return a;\n    }\n};` },
      { language: "javascript", code: `var getIntersectionNode = function(headA, headB) {\n    let a = headA, b = headB;\n    while (a !== b) {\n        a = a === null ? headB : a.next;\n        b = b === null ? headA : b.next;\n    }\n    return a;\n};` },
      { language: "go", code: `func getIntersectionNode(headA, headB *ListNode) *ListNode {\n    a, b := headA, headB\n    for a != b {\n        if a == nil { a = headB } else { a = a.Next }\n        if b == nil { b = headA } else { b = b.Next }\n    }\n    return a\n}` },
    ],
  },
  {
    id: 234,
    title: "回文链表",
    titleEn: "Palindrome Linked List",
    slug: "palindrome-linked-list",
    difficulty: "easy",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/palindrome-linked-list/",
    description: `给你一个单链表的头节点 \`head\`，请你判断该链表是否为回文链表。要求 O(n) 时间、O(1) 空间。`,
    approachOneLiner: "快慢指针定位中点，反转后半段再与前半段比较。",
    approach: `分三步：
1. 用快慢指针找到链表中点；
2. 反转后半段链表；
3. 同时从头与中点遍历，逐个比较节点值。
任一对不相等即返回 false。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean isPalindrome(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow;\n        while (cur != null) { ListNode nx = cur.next; cur.next = prev; prev = cur; cur = nx; }\n        ListNode l = head, r = prev;\n        while (r != null) { if (l.val != r.val) return false; l = l.next; r = r.next; }\n        return true;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def isPalindrome(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n        prev, cur = None, slow\n        while cur:\n            nx = cur.next; cur.next = prev; prev = cur; cur = nx\n        l, r = head, prev\n        while r:\n            if l.val != r.val: return False\n            l, r = l.next, r.next\n        return True` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool isPalindrome(ListNode* head) {\n        ListNode *slow = head, *fast = head;\n        while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n        ListNode *prev = nullptr, *cur = slow;\n        while (cur) { auto nx = cur->next; cur->next = prev; prev = cur; cur = nx; }\n        for (auto l = head, r = prev; r; l = l->next, r = r->next)\n            if (l->val != r->val) return false;\n        return true;\n    }\n};` },
      { language: "javascript", code: `var isPalindrome = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n    let prev = null, cur = slow;\n    while (cur) { const nx = cur.next; cur.next = prev; prev = cur; cur = nx; }\n    let l = head, r = prev;\n    while (r) { if (l.val !== r.val) return false; l = l.next; r = r.next; }\n    return true;\n};` },
      { language: "go", code: `func isPalindrome(head *ListNode) bool {\n    slow, fast := head, head\n    for fast != nil && fast.Next != nil { slow = slow.Next; fast = fast.Next.Next }\n    var prev *ListNode\n    cur := slow\n    for cur != nil { nx := cur.Next; cur.Next = prev; prev = cur; cur = nx }\n    for l, r := head, prev; r != nil; l, r = l.Next, r.Next {\n        if l.Val != r.Val { return false }\n    }\n    return true\n}` },
    ],
  },
  {
    id: 142,
    title: "环形链表 II",
    titleEn: "Linked List Cycle II",
    slug: "linked-list-cycle-ii",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/linked-list-cycle-ii/",
    description: `给定一个链表的头节点 \`head\`，返回链表开始入环的第一个节点；若不存在环，返回 \`null\`。要求 O(1) 额外空间。`,
    approachOneLiner: "Floyd 算法：快慢相遇后，从头与相遇点同速前行必交于环入口。",
    approach: `**Floyd 判圈**：
- 慢指针每次 1 步、快指针 2 步，无环则 \`fast\` 提前到 null；
- 有环时两者必在环内相遇，假设相遇点距离环入口为 \`m\`、链表头到入口为 \`a\`、环长为 \`L\`：可推出 \`a = (k-1)L + (L-m)\`；
- 此时一指针留在相遇点，另一指针回到 head，二者**同步走 1 步**，再次相遇即为环入口。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `public class Solution {\n    public ListNode detectCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next; fast = fast.next.next;\n            if (slow == fast) {\n                ListNode p = head;\n                while (p != slow) { p = p.next; slow = slow.next; }\n                return p;\n            }\n        }\n        return null;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def detectCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                p = head\n                while p is not slow:\n                    p, slow = p.next, slow.next\n                return p\n        return None` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* detectCycle(ListNode* head) {\n        ListNode *slow = head, *fast = head;\n        while (fast && fast->next) {\n            slow = slow->next; fast = fast->next->next;\n            if (slow == fast) {\n                auto p = head;\n                while (p != slow) { p = p->next; slow = slow->next; }\n                return p;\n            }\n        }\n        return nullptr;\n    }\n};` },
      { language: "javascript", code: `var detectCycle = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow === fast) {\n            let p = head;\n            while (p !== slow) { p = p.next; slow = slow.next; }\n            return p;\n        }\n    }\n    return null;\n};` },
      { language: "go", code: `func detectCycle(head *ListNode) *ListNode {\n    slow, fast := head, head\n    for fast != nil && fast.Next != nil {\n        slow = slow.Next; fast = fast.Next.Next\n        if slow == fast {\n            p := head\n            for p != slow { p = p.Next; slow = slow.Next }\n            return p\n        }\n    }\n    return nil\n}` },
    ],
  },
  {
    id: 2,
    title: "两数相加",
    titleEn: "Add Two Numbers",
    slug: "add-two-numbers",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/add-two-numbers/",
    description: `给你两个**非空**的链表，表示两个非负整数，每位数字按**逆序**存储。请将两数相加，并以相同形式返回。

**示例：**
\`\`\`
输入: l1 = [2,4,3], l2 = [5,6,4]
输出: [7,0,8]   // 342 + 465 = 807
\`\`\``,
    approachOneLiner: "同步遍历两表，按位加并维护进位。",
    approach: `用一个虚拟头节点串起结果。
循环终止条件：\`l1\`、\`l2\` 都为 null **且**进位为 0。
每轮取两表当前位（缺位记为 0）相加并加上进位 \`carry\`，新建节点存 \`sum % 10\`，更新 \`carry = sum / 10\`。`,
    complexity: { time: "O(max(m,n))", space: "O(max(m,n))" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0), p = dummy;\n        int carry = 0;\n        while (l1 != null || l2 != null || carry > 0) {\n            int s = carry;\n            if (l1 != null) { s += l1.val; l1 = l1.next; }\n            if (l2 != null) { s += l2.val; l2 = l2.next; }\n            carry = s / 10;\n            p.next = new ListNode(s % 10); p = p.next;\n        }\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def addTwoNumbers(self, l1, l2):\n        dummy = ListNode(0); p = dummy; carry = 0\n        while l1 or l2 or carry:\n            s = carry\n            if l1: s += l1.val; l1 = l1.next\n            if l2: s += l2.val; l2 = l2.next\n            carry, v = divmod(s, 10)\n            p.next = ListNode(v); p = p.next\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n        ListNode dummy(0), *p = &dummy; int carry = 0;\n        while (l1 || l2 || carry) {\n            int s = carry;\n            if (l1) { s += l1->val; l1 = l1->next; }\n            if (l2) { s += l2->val; l2 = l2->next; }\n            carry = s / 10;\n            p->next = new ListNode(s % 10); p = p->next;\n        }\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var addTwoNumbers = function(l1, l2) {\n    const dummy = new ListNode(0);\n    let p = dummy, carry = 0;\n    while (l1 || l2 || carry) {\n        let s = carry;\n        if (l1) { s += l1.val; l1 = l1.next; }\n        if (l2) { s += l2.val; l2 = l2.next; }\n        carry = Math.floor(s / 10);\n        p.next = new ListNode(s % 10); p = p.next;\n    }\n    return dummy.next;\n};` },
      { language: "go", code: `func addTwoNumbers(l1, l2 *ListNode) *ListNode {\n    dummy := &ListNode{}\n    p := dummy; carry := 0\n    for l1 != nil || l2 != nil || carry > 0 {\n        s := carry\n        if l1 != nil { s += l1.Val; l1 = l1.Next }\n        if l2 != nil { s += l2.Val; l2 = l2.Next }\n        carry = s / 10\n        p.Next = &ListNode{Val: s % 10}; p = p.Next\n    }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 19,
    title: "删除链表的倒数第 N 个结点",
    titleEn: "Remove Nth Node From End of List",
    slug: "remove-nth-node-from-end-of-list",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/remove-nth-node-from-end-of-list/",
    description: `给你一个链表，删除链表的倒数第 \`n\` 个结点，并且返回链表的头结点。要求一趟扫描完成。`,
    approachOneLiner: "快指针先走 n 步，再与慢指针同速移动到末尾。",
    approach: `使用 dummy 头节点便于处理删除头节点的情况。
- 快指针 \`fast\` 先前进 \`n\` 步；
- 然后 \`fast\` 与 \`slow\` 一起向前移动，直到 \`fast.next == null\`；
- 此时 \`slow.next\` 即为倒数第 n 个节点，跳过它即可。`,
    complexity: { time: "O(L)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0, head);\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i < n; i++) fast = fast.next;\n        while (fast.next != null) { fast = fast.next; slow = slow.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def removeNthFromEnd(self, head, n):\n        dummy = ListNode(0, head)\n        fast = slow = dummy\n        for _ in range(n): fast = fast.next\n        while fast.next:\n            fast, slow = fast.next, slow.next\n        slow.next = slow.next.next\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        ListNode dummy(0, head);\n        ListNode *fast = &dummy, *slow = &dummy;\n        for (int i = 0; i < n; ++i) fast = fast->next;\n        while (fast->next) { fast = fast->next; slow = slow->next; }\n        slow->next = slow->next->next;\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var removeNthFromEnd = function(head, n) {\n    const dummy = new ListNode(0, head);\n    let fast = dummy, slow = dummy;\n    for (let i = 0; i < n; i++) fast = fast.next;\n    while (fast.next) { fast = fast.next; slow = slow.next; }\n    slow.next = slow.next.next;\n    return dummy.next;\n};` },
      { language: "go", code: `func removeNthFromEnd(head *ListNode, n int) *ListNode {\n    dummy := &ListNode{Next: head}\n    fast, slow := dummy, dummy\n    for i := 0; i < n; i++ { fast = fast.Next }\n    for fast.Next != nil { fast = fast.Next; slow = slow.Next }\n    slow.Next = slow.Next.Next\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 24,
    title: "两两交换链表中的节点",
    titleEn: "Swap Nodes in Pairs",
    slug: "swap-nodes-in-pairs",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/swap-nodes-in-pairs/",
    description: `给你一个链表，两两交换其中相邻的节点，并返回交换后链表的头节点。

**示例：**
\`\`\`
输入: 1->2->3->4
输出: 2->1->4->3
\`\`\``,
    approachOneLiner: "用 dummy 头，每次重新链接相邻两节点。",
    approach: `使用 dummy 让前驱处理统一。
循环：以 \`prev\` 为前驱，待交换两节点为 \`a = prev.next\`、\`b = a.next\`：
- \`prev.next = b\`；
- \`a.next = b.next\`；
- \`b.next = a\`；
- 移动 \`prev = a\`。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode swapPairs(ListNode head) {\n        ListNode dummy = new ListNode(0, head), prev = dummy;\n        while (prev.next != null && prev.next.next != null) {\n            ListNode a = prev.next, b = a.next;\n            prev.next = b; a.next = b.next; b.next = a;\n            prev = a;\n        }\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def swapPairs(self, head):\n        dummy = ListNode(0, head); prev = dummy\n        while prev.next and prev.next.next:\n            a, b = prev.next, prev.next.next\n            prev.next, a.next, b.next = b, b.next, a\n            prev = a\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* swapPairs(ListNode* head) {\n        ListNode dummy(0, head), *prev = &dummy;\n        while (prev->next && prev->next->next) {\n            auto a = prev->next, b = a->next;\n            prev->next = b; a->next = b->next; b->next = a;\n            prev = a;\n        }\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var swapPairs = function(head) {\n    const dummy = new ListNode(0, head);\n    let prev = dummy;\n    while (prev.next && prev.next.next) {\n        const a = prev.next, b = a.next;\n        prev.next = b; a.next = b.next; b.next = a;\n        prev = a;\n    }\n    return dummy.next;\n};` },
      { language: "go", code: `func swapPairs(head *ListNode) *ListNode {\n    dummy := &ListNode{Next: head}\n    prev := dummy\n    for prev.Next != nil && prev.Next.Next != nil {\n        a, b := prev.Next, prev.Next.Next\n        prev.Next = b; a.Next = b.Next; b.Next = a\n        prev = a\n    }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 25,
    title: "K 个一组翻转链表",
    titleEn: "Reverse Nodes in k-Group",
    slug: "reverse-nodes-in-k-group",
    difficulty: "hard",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/reverse-nodes-in-k-group/",
    description: `给你链表的头节点 \`head\`，每 \`k\` 个节点一组进行翻转，请你返回修改后的链表。若节点总数不是 \`k\` 的整数倍，剩余节点保持原顺序。`,
    approachOneLiner: "维护组前驱 prev，每次定位组尾再就地翻转一段。",
    approach: `使用 dummy 头节点。
- 每轮检查从 \`prev.next\` 开始是否有连续 \`k\` 个节点；
- 若有：让 \`tail\` 指针走 \`k\` 步定位组尾，记录 \`next = tail.next\`；
- 翻转 \`[prev.next, tail]\` 这段，再把翻转后的尾巴接到 \`next\`；
- 更新 \`prev\` 为本组翻转后的尾节点（即原来的组首）。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0, head), prev = dummy;\n        while (true) {\n            ListNode tail = prev;\n            for (int i = 0; i < k && tail != null; i++) tail = tail.next;\n            if (tail == null) break;\n            ListNode start = prev.next, next = tail.next;\n            tail.next = null;\n            prev.next = reverse(start);\n            start.next = next;\n            prev = start;\n        }\n        return dummy.next;\n    }\n    private ListNode reverse(ListNode h) {\n        ListNode p = null;\n        while (h != null) { ListNode nx = h.next; h.next = p; p = h; h = nx; }\n        return p;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def reverseKGroup(self, head, k):\n        def rev(h):\n            p = None\n            while h:\n                nx = h.next; h.next = p; p = h; h = nx\n            return p\n        dummy = ListNode(0, head); prev = dummy\n        while True:\n            tail = prev\n            for _ in range(k):\n                tail = tail.next\n                if tail is None: return dummy.next\n            start, nxt = prev.next, tail.next\n            tail.next = None\n            prev.next = rev(start)\n            start.next = nxt\n            prev = start` },
      { language: "cpp", code: `class Solution {\n    ListNode* rev(ListNode* h) {\n        ListNode* p = nullptr;\n        while (h) { auto nx = h->next; h->next = p; p = h; h = nx; }\n        return p;\n    }\npublic:\n    ListNode* reverseKGroup(ListNode* head, int k) {\n        ListNode dummy(0, head), *prev = &dummy;\n        while (true) {\n            auto tail = prev;\n            for (int i = 0; i < k && tail; ++i) tail = tail->next;\n            if (!tail) break;\n            auto start = prev->next, nxt = tail->next;\n            tail->next = nullptr;\n            prev->next = rev(start);\n            start->next = nxt;\n            prev = start;\n        }\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var reverseKGroup = function(head, k) {\n    const rev = h => {\n        let p = null;\n        while (h) { const nx = h.next; h.next = p; p = h; h = nx; }\n        return p;\n    };\n    const dummy = new ListNode(0, head);\n    let prev = dummy;\n    while (true) {\n        let tail = prev;\n        for (let i = 0; i < k && tail; i++) tail = tail.next;\n        if (!tail) break;\n        const start = prev.next, next = tail.next;\n        tail.next = null;\n        prev.next = rev(start);\n        start.next = next;\n        prev = start;\n    }\n    return dummy.next;\n};` },
      { language: "go", code: `func reverseKGroup(head *ListNode, k int) *ListNode {\n    rev := func(h *ListNode) *ListNode {\n        var p *ListNode\n        for h != nil { nx := h.Next; h.Next = p; p = h; h = nx }\n        return p\n    }\n    dummy := &ListNode{Next: head}\n    prev := dummy\n    for {\n        tail := prev\n        for i := 0; i < k && tail != nil; i++ { tail = tail.Next }\n        if tail == nil { break }\n        start, next := prev.Next, tail.Next\n        tail.Next = nil\n        prev.Next = rev(start)\n        start.Next = next\n        prev = start\n    }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 138,
    title: "随机链表的复制",
    titleEn: "Copy List with Random Pointer",
    slug: "copy-list-with-random-pointer",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/copy-list-with-random-pointer/",
    description: `给你一个长度为 \`n\` 的链表，每个节点除 \`next\` 外还包含一个 \`random\` 指针，可能指向任意节点或 null。请构造一个**深拷贝**返回新链表的头节点。`,
    approachOneLiner: "哈希表记录原节点到新节点的映射，再两次遍历串接指针。",
    approach: `常规法：
- 第一遍遍历原链表，为每个节点 new 一个克隆节点，并存入 \`map: orig -> clone\`；
- 第二遍遍历，把每个克隆节点的 \`next\` 与 \`random\` 设为 \`map[orig.next]\`、\`map[orig.random]\`；
- 注意 null 处理。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public Node copyRandomList(Node head) {\n        Map<Node, Node> map = new HashMap<>();\n        for (Node p = head; p != null; p = p.next) map.put(p, new Node(p.val));\n        for (Node p = head; p != null; p = p.next) {\n            map.get(p).next = map.get(p.next);\n            map.get(p).random = map.get(p.random);\n        }\n        return map.get(head);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def copyRandomList(self, head):\n        m = {}\n        p = head\n        while p:\n            m[p] = Node(p.val); p = p.next\n        p = head\n        while p:\n            m[p].next = m.get(p.next)\n            m[p].random = m.get(p.random)\n            p = p.next\n        return m.get(head)` },
      { language: "cpp", code: `class Solution {\npublic:\n    Node* copyRandomList(Node* head) {\n        unordered_map<Node*, Node*> mp;\n        for (auto p = head; p; p = p->next) mp[p] = new Node(p->val);\n        for (auto p = head; p; p = p->next) {\n            mp[p]->next = mp[p->next];\n            mp[p]->random = mp[p->random];\n        }\n        return mp[head];\n    }\n};` },
      { language: "javascript", code: `var copyRandomList = function(head) {\n    const map = new Map();\n    for (let p = head; p; p = p.next) map.set(p, new Node(p.val));\n    for (let p = head; p; p = p.next) {\n        map.get(p).next = map.get(p.next) || null;\n        map.get(p).random = map.get(p.random) || null;\n    }\n    return map.get(head) || null;\n};` },
      { language: "go", code: `func copyRandomList(head *Node) *Node {\n    m := map[*Node]*Node{}\n    for p := head; p != nil; p = p.Next { m[p] = &Node{Val: p.Val} }\n    for p := head; p != nil; p = p.Next {\n        m[p].Next = m[p.Next]\n        m[p].Random = m[p.Random]\n    }\n    return m[head]\n}` },
    ],
  },
  {
    id: 148,
    title: "排序链表",
    titleEn: "Sort List",
    slug: "sort-list",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/sort-list/",
    description: `给你链表的头结点 \`head\`，请将其按 **升序** 排列并返回排序后的链表。要求 O(n log n) 时间。`,
    approachOneLiner: "归并排序：快慢指针拆半，递归排序后两两合并。",
    approach: `经典链表归并：
- 用快慢指针把链表从中点拆成两段，注意从 \`slow\` 后断开；
- 递归排序左右两半；
- 合并两个有序链表（同 21 题逻辑）。
平均与最坏均为 O(n log n)，递归栈 O(log n)。`,
    complexity: { time: "O(n log n)", space: "O(log n)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode sortList(ListNode head) {\n        if (head == null || head.next == null) return head;\n        ListNode slow = head, fast = head.next;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode mid = slow.next; slow.next = null;\n        return merge(sortList(head), sortList(mid));\n    }\n    private ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), p = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { p.next = a; a = a.next; } else { p.next = b; b = b.next; }\n            p = p.next;\n        }\n        p.next = (a != null) ? a : b;\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def sortList(self, head):\n        if not head or not head.next: return head\n        slow, fast = head, head.next\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n        mid = slow.next; slow.next = None\n        return self.merge(self.sortList(head), self.sortList(mid))\n    def merge(self, a, b):\n        dummy = ListNode(0); p = dummy\n        while a and b:\n            if a.val <= b.val: p.next = a; a = a.next\n            else: p.next = b; b = b.next\n            p = p.next\n        p.next = a or b\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\n    ListNode* merge(ListNode* a, ListNode* b) {\n        ListNode dummy(0), *p = &dummy;\n        while (a && b) {\n            if (a->val <= b->val) { p->next = a; a = a->next; }\n            else { p->next = b; b = b->next; }\n            p = p->next;\n        }\n        p->next = a ? a : b;\n        return dummy.next;\n    }\npublic:\n    ListNode* sortList(ListNode* head) {\n        if (!head || !head->next) return head;\n        auto slow = head, fast = head->next;\n        while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n        auto mid = slow->next; slow->next = nullptr;\n        return merge(sortList(head), sortList(mid));\n    }\n};` },
      { language: "javascript", code: `var sortList = function(head) {\n    if (!head || !head.next) return head;\n    let slow = head, fast = head.next;\n    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n    const mid = slow.next; slow.next = null;\n    const merge = (a, b) => {\n        const dummy = new ListNode(0);\n        let p = dummy;\n        while (a && b) {\n            if (a.val <= b.val) { p.next = a; a = a.next; }\n            else { p.next = b; b = b.next; }\n            p = p.next;\n        }\n        p.next = a || b;\n        return dummy.next;\n    };\n    return merge(sortList(head), sortList(mid));\n};` },
      { language: "go", code: `func sortList(head *ListNode) *ListNode {\n    if head == nil || head.Next == nil { return head }\n    slow, fast := head, head.Next\n    for fast != nil && fast.Next != nil { slow = slow.Next; fast = fast.Next.Next }\n    mid := slow.Next; slow.Next = nil\n    return mergeTwo(sortList(head), sortList(mid))\n}\nfunc mergeTwo(a, b *ListNode) *ListNode {\n    dummy := &ListNode{}\n    p := dummy\n    for a != nil && b != nil {\n        if a.Val <= b.Val { p.Next = a; a = a.Next } else { p.Next = b; b = b.Next }\n        p = p.Next\n    }\n    if a != nil { p.Next = a } else { p.Next = b }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 23,
    title: "合并 K 个升序链表",
    titleEn: "Merge k Sorted Lists",
    slug: "merge-k-sorted-lists",
    difficulty: "hard",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/merge-k-sorted-lists/",
    description: `给你一个链表数组，每个链表都已经按升序排列。请你将所有链表合并到一个升序链表中，返回合并后的链表。`,
    approachOneLiner: "用最小堆维护每条链表的当前头节点。",
    approach: `**优先队列法**：
- 把每条链表的头节点入堆，按 \`val\` 为键；
- 每次弹出最小值接到结果链表，再把其 \`next\` 入堆（若不为空）；
- 设节点总数 \`N\`、链表数 \`k\`，每次弹/插 O(log k)，总复杂度 O(N log k)。`,
    complexity: { time: "O(N log k)", space: "O(k)" },
    code: [
      { language: "java", code: `class Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.offer(l);\n        ListNode dummy = new ListNode(0), p = dummy;\n        while (!pq.isEmpty()) {\n            ListNode cur = pq.poll();\n            p.next = cur; p = cur;\n            if (cur.next != null) pq.offer(cur.next);\n        }\n        return dummy.next;\n    }\n}` },
      { language: "python", code: `import heapq\nclass Solution:\n    def mergeKLists(self, lists):\n        heap = []\n        for i, l in enumerate(lists):\n            if l: heapq.heappush(heap, (l.val, i, l))\n        dummy = ListNode(0); p = dummy; cnt = len(lists)\n        while heap:\n            _, _, cur = heapq.heappop(heap)\n            p.next = cur; p = cur\n            if cur.next:\n                heapq.heappush(heap, (cur.next.val, cnt, cur.next)); cnt += 1\n        return dummy.next` },
      { language: "cpp", code: `class Solution {\npublic:\n    ListNode* mergeKLists(vector<ListNode*>& lists) {\n        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };\n        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);\n        for (auto l : lists) if (l) pq.push(l);\n        ListNode dummy(0), *p = &dummy;\n        while (!pq.empty()) {\n            auto cur = pq.top(); pq.pop();\n            p->next = cur; p = cur;\n            if (cur->next) pq.push(cur->next);\n        }\n        return dummy.next;\n    }\n};` },
      { language: "javascript", code: `var mergeKLists = function(lists) {\n    // 简单实现：分治两两合并\n    const merge2 = (a, b) => {\n        const dummy = new ListNode(0);\n        let p = dummy;\n        while (a && b) {\n            if (a.val <= b.val) { p.next = a; a = a.next; }\n            else { p.next = b; b = b.next; }\n            p = p.next;\n        }\n        p.next = a || b;\n        return dummy.next;\n    };\n    if (!lists.length) return null;\n    let interval = 1;\n    while (interval < lists.length) {\n        for (let i = 0; i + interval < lists.length; i += interval * 2)\n            lists[i] = merge2(lists[i], lists[i + interval]);\n        interval *= 2;\n    }\n    return lists[0];\n};` },
      { language: "go", code: `import "container/heap"\n\ntype PQ []*ListNode\nfunc (h PQ) Len() int { return len(h) }\nfunc (h PQ) Less(i, j int) bool { return h[i].Val < h[j].Val }\nfunc (h PQ) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *PQ) Push(x interface{}) { *h = append(*h, x.(*ListNode)) }\nfunc (h *PQ) Pop() interface{} { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\n\nfunc mergeKLists(lists []*ListNode) *ListNode {\n    pq := &PQ{}\n    heap.Init(pq)\n    for _, l := range lists { if l != nil { heap.Push(pq, l) } }\n    dummy := &ListNode{}; p := dummy\n    for pq.Len() > 0 {\n        cur := heap.Pop(pq).(*ListNode)\n        p.Next = cur; p = cur\n        if cur.Next != nil { heap.Push(pq, cur.Next) }\n    }\n    return dummy.Next\n}` },
    ],
  },
  {
    id: 146,
    title: "LRU 缓存",
    titleEn: "LRU Cache",
    slug: "lru-cache",
    difficulty: "medium",
    category: "linked-list",
    leetcodeUrl: "https://leetcode.cn/problems/lru-cache/",
    description: `请你设计并实现一个满足 LRU (最近最少使用) 缓存约束的数据结构。\n\n实现 \`LRUCache\` 类：\n- \`LRUCache(int capacity)\` 用正整数容量初始化缓存；\n- \`int get(int key)\` 若 key 存在则返回其值，否则返回 -1；\n- \`void put(int key, int value)\` 若 key 存在则更新值，否则插入；插入时若超出容量，剔除最久未使用关键字。\n两个操作均要求 O(1) 平均时间复杂度。`,
    approachOneLiner: "哈希表 + 双向链表，头部为最新、尾部为最旧。",
    approach: `经典实现：
- 维护一个哈希表 \`key -> Node\` 与一个双向链表；
- \`get\`：若 key 存在，取出节点移到链表头并返回值；否则返回 -1；
- \`put\`：若已存在，更新值并移到头；否则在头部插入新节点；若超容量则删除尾部节点（同时从哈希表删除）；
- 双向链表保证 O(1) 移动节点。`,
    complexity: { time: "O(1) 平均", space: "O(capacity)" },
    code: [
      { language: "java", code: `class LRUCache {\n    static class Node { int k, v; Node prev, next; Node(int k, int v){this.k=k;this.v=v;} }\n    private final Map<Integer, Node> map = new HashMap<>();\n    private final int cap;\n    private final Node head = new Node(0,0), tail = new Node(0,0);\n    public LRUCache(int capacity) {\n        cap = capacity;\n        head.next = tail; tail.prev = head;\n    }\n    public int get(int key) {\n        Node n = map.get(key);\n        if (n == null) return -1;\n        moveToHead(n);\n        return n.v;\n    }\n    public void put(int key, int value) {\n        Node n = map.get(key);\n        if (n != null) { n.v = value; moveToHead(n); return; }\n        n = new Node(key, value);\n        map.put(key, n);\n        addToHead(n);\n        if (map.size() > cap) {\n            Node t = tail.prev;\n            remove(t); map.remove(t.k);\n        }\n    }\n    private void addToHead(Node n) { n.prev = head; n.next = head.next; head.next.prev = n; head.next = n; }\n    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n    private void moveToHead(Node n) { remove(n); addToHead(n); }\n}` },
      { language: "python", code: `from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = OrderedDict()\n    def get(self, key: int) -> int:\n        if key not in self.cache: return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.cap:\n            self.cache.popitem(last=False)` },
      { language: "cpp", code: `class LRUCache {\n    int cap;\n    list<pair<int,int>> lst;\n    unordered_map<int, list<pair<int,int>>::iterator> mp;\npublic:\n    LRUCache(int capacity) : cap(capacity) {}\n    int get(int key) {\n        auto it = mp.find(key);\n        if (it == mp.end()) return -1;\n        lst.splice(lst.begin(), lst, it->second);\n        return it->second->second;\n    }\n    void put(int key, int value) {\n        auto it = mp.find(key);\n        if (it != mp.end()) {\n            it->second->second = value;\n            lst.splice(lst.begin(), lst, it->second);\n            return;\n        }\n        if ((int)lst.size() == cap) {\n            mp.erase(lst.back().first); lst.pop_back();\n        }\n        lst.emplace_front(key, value);\n        mp[key] = lst.begin();\n    }\n};` },
      { language: "javascript", code: `var LRUCache = function(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n};\nLRUCache.prototype.get = function(key) {\n    if (!this.map.has(key)) return -1;\n    const v = this.map.get(key);\n    this.map.delete(key); this.map.set(key, v);\n    return v;\n};\nLRUCache.prototype.put = function(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.cap) {\n        const firstKey = this.map.keys().next().value;\n        this.map.delete(firstKey);\n    }\n};` },
      { language: "go", code: `type lruNode struct { k, v int; prev, next *lruNode }\n\ntype LRUCache struct {\n    cap int\n    m map[int]*lruNode\n    head, tail *lruNode\n}\n\nfunc Constructor(capacity int) LRUCache {\n    h, t := &lruNode{}, &lruNode{}\n    h.next = t; t.prev = h\n    return LRUCache{cap: capacity, m: map[int]*lruNode{}, head: h, tail: t}\n}\nfunc (c *LRUCache) remove(n *lruNode) { n.prev.next = n.next; n.next.prev = n.prev }\nfunc (c *LRUCache) addHead(n *lruNode) { n.prev = c.head; n.next = c.head.next; c.head.next.prev = n; c.head.next = n }\nfunc (c *LRUCache) Get(key int) int {\n    if n, ok := c.m[key]; ok { c.remove(n); c.addHead(n); return n.v }\n    return -1\n}\nfunc (c *LRUCache) Put(key, value int) {\n    if n, ok := c.m[key]; ok { n.v = value; c.remove(n); c.addHead(n); return }\n    n := &lruNode{k: key, v: value}\n    c.m[key] = n; c.addHead(n)\n    if len(c.m) > c.cap {\n        old := c.tail.prev\n        c.remove(old); delete(c.m, old.k)\n    }\n}` },
    ],
  },

  // ============ 二叉树（续） ============
  {
    id: 226,
    title: "翻转二叉树",
    titleEn: "Invert Binary Tree",
    slug: "invert-binary-tree",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/invert-binary-tree/",
    description: `给你一棵二叉树的根节点 \`root\`，翻转这棵二叉树（每个节点的左右子树互换），并返回根节点。`,
    approachOneLiner: "递归交换左右子树。",
    approach: `递归终止：节点为 null 时返回 null。
- 先翻转左子树，再翻转右子树；
- 然后交换当前节点的左右指针。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        if (root == null) return null;\n        TreeNode l = invertTree(root.left), r = invertTree(root.right);\n        root.left = r; root.right = l;\n        return root;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def invertTree(self, root):\n        if not root: return None\n        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)\n        return root` },
      { language: "cpp", code: `class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        if (!root) return nullptr;\n        auto l = invertTree(root->left), r = invertTree(root->right);\n        root->left = r; root->right = l;\n        return root;\n    }\n};` },
      { language: "javascript", code: `var invertTree = function(root) {\n    if (!root) return null;\n    const l = invertTree(root.left), r = invertTree(root.right);\n    root.left = r; root.right = l;\n    return root;\n};` },
      { language: "go", code: `func invertTree(root *TreeNode) *TreeNode {\n    if root == nil { return nil }\n    l, r := invertTree(root.Left), invertTree(root.Right)\n    root.Left = r; root.Right = l\n    return root\n}` },
    ],
  },
  {
    id: 101,
    title: "对称二叉树",
    titleEn: "Symmetric Tree",
    slug: "symmetric-tree",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/symmetric-tree/",
    description: `给你一个二叉树的根节点 \`root\`，检查它是否轴对称。`,
    approachOneLiner: "递归比较左右子树：值相等且左左≡右右、左右≡右左。",
    approach: `定义辅助函数 \`isMirror(a, b)\`：
- 两节点都为 null 返回 true；
- 一空一非空或值不等返回 false；
- 否则递归比较 \`a.left vs b.right\` 和 \`a.right vs b.left\`。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean isSymmetric(TreeNode root) {\n        return root == null || mirror(root.left, root.right);\n    }\n    private boolean mirror(TreeNode a, TreeNode b) {\n        if (a == null && b == null) return true;\n        if (a == null || b == null || a.val != b.val) return false;\n        return mirror(a.left, b.right) && mirror(a.right, b.left);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def isSymmetric(self, root):\n        def mirror(a, b):\n            if not a and not b: return True\n            if not a or not b or a.val != b.val: return False\n            return mirror(a.left, b.right) and mirror(a.right, b.left)\n        return mirror(root.left, root.right) if root else True` },
      { language: "cpp", code: `class Solution {\n    bool mirror(TreeNode* a, TreeNode* b) {\n        if (!a && !b) return true;\n        if (!a || !b || a->val != b->val) return false;\n        return mirror(a->left, b->right) && mirror(a->right, b->left);\n    }\npublic:\n    bool isSymmetric(TreeNode* root) { return !root || mirror(root->left, root->right); }\n};` },
      { language: "javascript", code: `var isSymmetric = function(root) {\n    const mirror = (a, b) => {\n        if (!a && !b) return true;\n        if (!a || !b || a.val !== b.val) return false;\n        return mirror(a.left, b.right) && mirror(a.right, b.left);\n    };\n    return !root || mirror(root.left, root.right);\n};` },
      { language: "go", code: `func isSymmetric(root *TreeNode) bool {\n    var mirror func(a, b *TreeNode) bool\n    mirror = func(a, b *TreeNode) bool {\n        if a == nil && b == nil { return true }\n        if a == nil || b == nil || a.Val != b.Val { return false }\n        return mirror(a.Left, b.Right) && mirror(a.Right, b.Left)\n    }\n    return root == nil || mirror(root.Left, root.Right)\n}` },
    ],
  },
  {
    id: 543,
    title: "二叉树的直径",
    titleEn: "Diameter of Binary Tree",
    slug: "diameter-of-binary-tree",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/diameter-of-binary-tree/",
    description: `给你一棵二叉树的根节点 \`root\`，返回其**直径**（任意两节点路径长度的最大值，路径长度按边数计）。`,
    approachOneLiner: "DFS 求每个节点的左右深度，最大值即过该节点的最长路径。",
    approach: `递归求子树深度 \`depth(x)\`：
- 计算左右子树深度 \`l, r\`；
- 用 \`l + r\` 更新全局答案 \`ans\`（即过当前节点的边数）；
- 返回 \`max(l, r) + 1\`。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    int ans = 0;\n    public int diameterOfBinaryTree(TreeNode root) { depth(root); return ans; }\n    private int depth(TreeNode x) {\n        if (x == null) return 0;\n        int l = depth(x.left), r = depth(x.right);\n        ans = Math.max(ans, l + r);\n        return Math.max(l, r) + 1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def diameterOfBinaryTree(self, root):\n        self.ans = 0\n        def dep(x):\n            if not x: return 0\n            l, r = dep(x.left), dep(x.right)\n            self.ans = max(self.ans, l + r)\n            return max(l, r) + 1\n        dep(root)\n        return self.ans` },
      { language: "cpp", code: `class Solution {\n    int ans = 0;\n    int dep(TreeNode* x) {\n        if (!x) return 0;\n        int l = dep(x->left), r = dep(x->right);\n        ans = max(ans, l + r);\n        return max(l, r) + 1;\n    }\npublic:\n    int diameterOfBinaryTree(TreeNode* root) { dep(root); return ans; }\n};` },
      { language: "javascript", code: `var diameterOfBinaryTree = function(root) {\n    let ans = 0;\n    const dep = x => {\n        if (!x) return 0;\n        const l = dep(x.left), r = dep(x.right);\n        ans = Math.max(ans, l + r);\n        return Math.max(l, r) + 1;\n    };\n    dep(root);\n    return ans;\n};` },
      { language: "go", code: `func diameterOfBinaryTree(root *TreeNode) int {\n    ans := 0\n    var dep func(*TreeNode) int\n    dep = func(x *TreeNode) int {\n        if x == nil { return 0 }\n        l, r := dep(x.Left), dep(x.Right)\n        if l + r > ans { ans = l + r }\n        if l > r { return l + 1 }\n        return r + 1\n    }\n    dep(root)\n    return ans\n}` },
    ],
  },
  {
    id: 102,
    title: "二叉树的层序遍历",
    titleEn: "Binary Tree Level Order Traversal",
    slug: "binary-tree-level-order-traversal",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/binary-tree-level-order-traversal/",
    description: `给你二叉树的根节点 \`root\`，返回其节点值的**层序遍历**（即逐层从左到右）。`,
    approachOneLiner: "BFS 队列，按层批量出队再压入子节点。",
    approach: `使用队列：
- 把根节点入队；
- 每轮处理当前队列中的所有节点（数量即本层节点数）：取出 val 并把非空子节点入队；
- 把本层结果加入答案。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> ans = new ArrayList<>();\n        if (root == null) return ans;\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < sz; i++) {\n                TreeNode n = q.poll();\n                level.add(n.val);\n                if (n.left != null) q.offer(n.left);\n                if (n.right != null) q.offer(n.right);\n            }\n            ans.add(level);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `from collections import deque\nclass Solution:\n    def levelOrder(self, root):\n        if not root: return []\n        q, ans = deque([root]), []\n        while q:\n            level = []\n            for _ in range(len(q)):\n                n = q.popleft()\n                level.append(n.val)\n                if n.left: q.append(n.left)\n                if n.right: q.append(n.right)\n            ans.append(level)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        vector<vector<int>> ans;\n        if (!root) return ans;\n        queue<TreeNode*> q; q.push(root);\n        while (!q.empty()) {\n            int sz = q.size(); vector<int> lv;\n            while (sz--) {\n                auto n = q.front(); q.pop();\n                lv.push_back(n->val);\n                if (n->left) q.push(n->left);\n                if (n->right) q.push(n->right);\n            }\n            ans.push_back(lv);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var levelOrder = function(root) {\n    if (!root) return [];\n    const q = [root], ans = [];\n    while (q.length) {\n        const lv = []; const sz = q.length;\n        for (let i = 0; i < sz; i++) {\n            const n = q.shift();\n            lv.push(n.val);\n            if (n.left) q.push(n.left);\n            if (n.right) q.push(n.right);\n        }\n        ans.push(lv);\n    }\n    return ans;\n};` },
      { language: "go", code: `func levelOrder(root *TreeNode) [][]int {\n    ans := [][]int{}\n    if root == nil { return ans }\n    q := []*TreeNode{root}\n    for len(q) > 0 {\n        sz := len(q); lv := []int{}\n        for i := 0; i < sz; i++ {\n            n := q[0]; q = q[1:]\n            lv = append(lv, n.Val)\n            if n.Left != nil { q = append(q, n.Left) }\n            if n.Right != nil { q = append(q, n.Right) }\n        }\n        ans = append(ans, lv)\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 108,
    title: "将有序数组转换为二叉搜索树",
    titleEn: "Convert Sorted Array to Binary Search Tree",
    slug: "convert-sorted-array-to-binary-search-tree",
    difficulty: "easy",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/",
    description: `给你一个升序排列的整数数组 \`nums\`，将其转换为一棵**高度平衡**的二叉搜索树。`,
    approachOneLiner: "每次取区间中点作根，递归构造左右子树。",
    approach: `定义 \`build(l, r)\`：
- 边界 \`l > r\` 返回 null；
- 取中点 \`mid = (l + r) / 2\`；
- \`new TreeNode(nums[mid])\`；
- 左子树 = \`build(l, mid-1)\`，右子树 = \`build(mid+1, r)\`。
中点划分自然平衡。`,
    complexity: { time: "O(n)", space: "O(log n)" },
    code: [
      { language: "java", code: `class Solution {\n    public TreeNode sortedArrayToBST(int[] nums) { return build(nums, 0, nums.length - 1); }\n    private TreeNode build(int[] a, int l, int r) {\n        if (l > r) return null;\n        int m = (l + r) >>> 1;\n        TreeNode root = new TreeNode(a[m]);\n        root.left = build(a, l, m - 1);\n        root.right = build(a, m + 1, r);\n        return root;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def sortedArrayToBST(self, nums):\n        def build(l, r):\n            if l > r: return None\n            m = (l + r) // 2\n            return TreeNode(nums[m], build(l, m - 1), build(m + 1, r))\n        return build(0, len(nums) - 1)` },
      { language: "cpp", code: `class Solution {\n    TreeNode* build(vector<int>& a, int l, int r) {\n        if (l > r) return nullptr;\n        int m = (l + r) / 2;\n        return new TreeNode(a[m], build(a, l, m - 1), build(a, m + 1, r));\n    }\npublic:\n    TreeNode* sortedArrayToBST(vector<int>& nums) { return build(nums, 0, nums.size() - 1); }\n};` },
      { language: "javascript", code: `var sortedArrayToBST = function(nums) {\n    const build = (l, r) => {\n        if (l > r) return null;\n        const m = (l + r) >> 1;\n        return new TreeNode(nums[m], build(l, m - 1), build(m + 1, r));\n    };\n    return build(0, nums.length - 1);\n};` },
      { language: "go", code: `func sortedArrayToBST(nums []int) *TreeNode {\n    var build func(l, r int) *TreeNode\n    build = func(l, r int) *TreeNode {\n        if l > r { return nil }\n        m := (l + r) / 2\n        return &TreeNode{Val: nums[m], Left: build(l, m-1), Right: build(m+1, r)}\n    }\n    return build(0, len(nums)-1)\n}` },
    ],
  },
  {
    id: 98,
    title: "验证二叉搜索树",
    titleEn: "Validate Binary Search Tree",
    slug: "validate-binary-search-tree",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/validate-binary-search-tree/",
    description: `给你一个二叉树的根节点 \`root\`，判断其是否是一个有效的二叉搜索树（左子树所有值 < 节点 < 右子树所有值）。`,
    approachOneLiner: "中序遍历应严格递增；或递归传递上下界。",
    approach: `**上下界递归**：每个节点必须满足 \`low < val < high\`。
- 进入左子树时把上界改为当前 val；
- 进入右子树时把下界改为当前 val；
- 任何节点违反约束返回 false。
也可中序遍历，只要前一个值 < 当前值即可。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public boolean isValidBST(TreeNode root) { return check(root, null, null); }\n    private boolean check(TreeNode x, Integer lo, Integer hi) {\n        if (x == null) return true;\n        if (lo != null && x.val <= lo) return false;\n        if (hi != null && x.val >= hi) return false;\n        return check(x.left, lo, x.val) && check(x.right, x.val, hi);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def isValidBST(self, root):\n        def chk(x, lo, hi):\n            if not x: return True\n            if lo is not None and x.val <= lo: return False\n            if hi is not None and x.val >= hi: return False\n            return chk(x.left, lo, x.val) and chk(x.right, x.val, hi)\n        return chk(root, None, None)` },
      { language: "cpp", code: `class Solution {\n    bool chk(TreeNode* x, long lo, long hi) {\n        if (!x) return true;\n        if (x->val <= lo || x->val >= hi) return false;\n        return chk(x->left, lo, x->val) && chk(x->right, x->val, hi);\n    }\npublic:\n    bool isValidBST(TreeNode* root) { return chk(root, LONG_MIN, LONG_MAX); }\n};` },
      { language: "javascript", code: `var isValidBST = function(root) {\n    const chk = (x, lo, hi) => {\n        if (!x) return true;\n        if (lo !== null && x.val <= lo) return false;\n        if (hi !== null && x.val >= hi) return false;\n        return chk(x.left, lo, x.val) && chk(x.right, x.val, hi);\n    };\n    return chk(root, null, null);\n};` },
      { language: "go", code: `func isValidBST(root *TreeNode) bool {\n    var chk func(x *TreeNode, lo, hi *int) bool\n    chk = func(x *TreeNode, lo, hi *int) bool {\n        if x == nil { return true }\n        if lo != nil && x.Val <= *lo { return false }\n        if hi != nil && x.Val >= *hi { return false }\n        return chk(x.Left, lo, &x.Val) && chk(x.Right, &x.Val, hi)\n    }\n    return chk(root, nil, nil)\n}` },
    ],
  },
  {
    id: 230,
    title: "二叉搜索树中第 K 小的元素",
    titleEn: "Kth Smallest Element in a BST",
    slug: "kth-smallest-element-in-a-bst",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/kth-smallest-element-in-a-bst/",
    description: `给定一棵二叉搜索树的根节点 \`root\`，和一个整数 \`k\`，请你设计一个算法查找其中第 \`k\` 小的元素。`,
    approachOneLiner: "中序遍历到第 k 个节点即为答案。",
    approach: `BST 中序遍历有序。
- 用迭代式中序：左链全入栈，弹出计数，到第 k 个返回该节点值；
- 注意每次弹出后转向其右子树继续展开左链。`,
    complexity: { time: "O(h+k)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode cur = root;\n        while (cur != null || !st.isEmpty()) {\n            while (cur != null) { st.push(cur); cur = cur.left; }\n            cur = st.pop();\n            if (--k == 0) return cur.val;\n            cur = cur.right;\n        }\n        return -1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def kthSmallest(self, root, k):\n        st, cur = [], root\n        while cur or st:\n            while cur:\n                st.append(cur); cur = cur.left\n            cur = st.pop()\n            k -= 1\n            if k == 0: return cur.val\n            cur = cur.right` },
      { language: "cpp", code: `class Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        stack<TreeNode*> st; auto cur = root;\n        while (cur || !st.empty()) {\n            while (cur) { st.push(cur); cur = cur->left; }\n            cur = st.top(); st.pop();\n            if (--k == 0) return cur->val;\n            cur = cur->right;\n        }\n        return -1;\n    }\n};` },
      { language: "javascript", code: `var kthSmallest = function(root, k) {\n    const st = []; let cur = root;\n    while (cur || st.length) {\n        while (cur) { st.push(cur); cur = cur.left; }\n        cur = st.pop();\n        if (--k === 0) return cur.val;\n        cur = cur.right;\n    }\n    return -1;\n};` },
      { language: "go", code: `func kthSmallest(root *TreeNode, k int) int {\n    st := []*TreeNode{}\n    cur := root\n    for cur != nil || len(st) > 0 {\n        for cur != nil { st = append(st, cur); cur = cur.Left }\n        cur = st[len(st)-1]; st = st[:len(st)-1]\n        k--\n        if k == 0 { return cur.Val }\n        cur = cur.Right\n    }\n    return -1\n}` },
    ],
  },
  {
    id: 199,
    title: "二叉树的右视图",
    titleEn: "Binary Tree Right Side View",
    slug: "binary-tree-right-side-view",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/binary-tree-right-side-view/",
    description: `给定一个二叉树的根节点 \`root\`，想象自己站在它的右侧，按从顶部到底部的顺序，返回从右侧所能看到的节点值。`,
    approachOneLiner: "层序遍历，每层最后一个节点即可见。",
    approach: `BFS 按层遍历：
- 处理每层时记录最后一个出队的节点值（即该层最右节点）；
- 将其加入答案。
也可深度优先：先访问右子树，记录每个深度第一次出现的节点值。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        List<Integer> ans = new ArrayList<>();\n        if (root == null) return ans;\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            for (int i = 0; i < sz; i++) {\n                TreeNode n = q.poll();\n                if (i == sz - 1) ans.add(n.val);\n                if (n.left != null) q.offer(n.left);\n                if (n.right != null) q.offer(n.right);\n            }\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `from collections import deque\nclass Solution:\n    def rightSideView(self, root):\n        if not root: return []\n        q, ans = deque([root]), []\n        while q:\n            sz = len(q)\n            for i in range(sz):\n                n = q.popleft()\n                if i == sz - 1: ans.append(n.val)\n                if n.left: q.append(n.left)\n                if n.right: q.append(n.right)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        vector<int> ans; if (!root) return ans;\n        queue<TreeNode*> q; q.push(root);\n        while (!q.empty()) {\n            int sz = q.size();\n            for (int i = 0; i < sz; ++i) {\n                auto n = q.front(); q.pop();\n                if (i == sz - 1) ans.push_back(n->val);\n                if (n->left) q.push(n->left);\n                if (n->right) q.push(n->right);\n            }\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var rightSideView = function(root) {\n    if (!root) return [];\n    const q = [root], ans = [];\n    while (q.length) {\n        const sz = q.length;\n        for (let i = 0; i < sz; i++) {\n            const n = q.shift();\n            if (i === sz - 1) ans.push(n.val);\n            if (n.left) q.push(n.left);\n            if (n.right) q.push(n.right);\n        }\n    }\n    return ans;\n};` },
      { language: "go", code: `func rightSideView(root *TreeNode) []int {\n    if root == nil { return nil }\n    q := []*TreeNode{root}; ans := []int{}\n    for len(q) > 0 {\n        sz := len(q)\n        for i := 0; i < sz; i++ {\n            n := q[0]; q = q[1:]\n            if i == sz-1 { ans = append(ans, n.Val) }\n            if n.Left != nil { q = append(q, n.Left) }\n            if n.Right != nil { q = append(q, n.Right) }\n        }\n    }\n    return ans\n}` },
    ],
  },
  {
    id: 114,
    title: "二叉树展开为链表",
    titleEn: "Flatten Binary Tree to Linked List",
    slug: "flatten-binary-tree-to-linked-list",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/",
    description: `给你二叉树的根节点 \`root\`，请你将它**原地**按**先序遍历**展开为一个右指针单链表（左指针为 null）。`,
    approachOneLiner: "原地：每个有左子的节点，将左子树插入到右子树前。",
    approach: `从根开始：
- 若当前节点存在左子树，找到左子树的**最右节点** \`pre\`；
- 让 \`pre.right = cur.right\`；
- \`cur.right = cur.left\`，\`cur.left = null\`；
- \`cur = cur.right\` 继续向后处理。
这样能在 O(1) 额外空间下完成。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void flatten(TreeNode root) {\n        TreeNode cur = root;\n        while (cur != null) {\n            if (cur.left != null) {\n                TreeNode pre = cur.left;\n                while (pre.right != null) pre = pre.right;\n                pre.right = cur.right;\n                cur.right = cur.left;\n                cur.left = null;\n            }\n            cur = cur.right;\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def flatten(self, root):\n        cur = root\n        while cur:\n            if cur.left:\n                pre = cur.left\n                while pre.right: pre = pre.right\n                pre.right = cur.right\n                cur.right = cur.left\n                cur.left = None\n            cur = cur.right` },
      { language: "cpp", code: `class Solution {\npublic:\n    void flatten(TreeNode* root) {\n        auto cur = root;\n        while (cur) {\n            if (cur->left) {\n                auto pre = cur->left;\n                while (pre->right) pre = pre->right;\n                pre->right = cur->right;\n                cur->right = cur->left;\n                cur->left = nullptr;\n            }\n            cur = cur->right;\n        }\n    }\n};` },
      { language: "javascript", code: `var flatten = function(root) {\n    let cur = root;\n    while (cur) {\n        if (cur.left) {\n            let pre = cur.left;\n            while (pre.right) pre = pre.right;\n            pre.right = cur.right;\n            cur.right = cur.left;\n            cur.left = null;\n        }\n        cur = cur.right;\n    }\n};` },
      { language: "go", code: `func flatten(root *TreeNode) {\n    cur := root\n    for cur != nil {\n        if cur.Left != nil {\n            pre := cur.Left\n            for pre.Right != nil { pre = pre.Right }\n            pre.Right = cur.Right\n            cur.Right = cur.Left\n            cur.Left = nil\n        }\n        cur = cur.Right\n    }\n}` },
    ],
  },
  {
    id: 105,
    title: "从前序与中序遍历序列构造二叉树",
    titleEn: "Construct Binary Tree from Preorder and Inorder Traversal",
    slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    description: `给定两个整数数组 \`preorder\` 和 \`inorder\`（无重复值），分别表示二叉树的前序与中序遍历，请构造并返回这棵二叉树。`,
    approachOneLiner: "前序首元素是根，用哈希表定位中序中根位置切分左右子树。",
    approach: `预处理 inorder 的值到下标的哈希表 \`idx\`。
递归 \`build(pl, pr, il, ir)\`：
- 取 \`root = preorder[pl]\`，在 \`idx\` 中得到 \`mid\`；
- 左子树长度 \`leftLen = mid - il\`；
- 递归构造左子树 \`build(pl+1, pl+leftLen, il, mid-1)\`；
- 递归构造右子树 \`build(pl+leftLen+1, pr, mid+1, ir)\`。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    Map<Integer, Integer> idx = new HashMap<>();\n    int[] pre;\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = preorder;\n        for (int i = 0; i < inorder.length; i++) idx.put(inorder[i], i);\n        return build(0, pre.length - 1, 0, inorder.length - 1);\n    }\n    private TreeNode build(int pl, int pr, int il, int ir) {\n        if (pl > pr) return null;\n        TreeNode root = new TreeNode(pre[pl]);\n        int mid = idx.get(pre[pl]);\n        int leftLen = mid - il;\n        root.left = build(pl + 1, pl + leftLen, il, mid - 1);\n        root.right = build(pl + leftLen + 1, pr, mid + 1, ir);\n        return root;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def buildTree(self, preorder, inorder):\n        idx = {v: i for i, v in enumerate(inorder)}\n        def build(pl, pr, il, ir):\n            if pl > pr: return None\n            root = TreeNode(preorder[pl])\n            mid = idx[preorder[pl]]\n            ll = mid - il\n            root.left = build(pl + 1, pl + ll, il, mid - 1)\n            root.right = build(pl + ll + 1, pr, mid + 1, ir)\n            return root\n        return build(0, len(preorder) - 1, 0, len(inorder) - 1)` },
      { language: "cpp", code: `class Solution {\n    unordered_map<int, int> idx;\n    vector<int> pre;\n    TreeNode* build(int pl, int pr, int il, int ir) {\n        if (pl > pr) return nullptr;\n        auto root = new TreeNode(pre[pl]);\n        int mid = idx[pre[pl]];\n        int ll = mid - il;\n        root->left = build(pl + 1, pl + ll, il, mid - 1);\n        root->right = build(pl + ll + 1, pr, mid + 1, ir);\n        return root;\n    }\npublic:\n    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {\n        pre = preorder;\n        for (int i = 0; i < (int)inorder.size(); ++i) idx[inorder[i]] = i;\n        return build(0, pre.size() - 1, 0, inorder.size() - 1);\n    }\n};` },
      { language: "javascript", code: `var buildTree = function(preorder, inorder) {\n    const idx = new Map();\n    inorder.forEach((v, i) => idx.set(v, i));\n    const build = (pl, pr, il, ir) => {\n        if (pl > pr) return null;\n        const root = new TreeNode(preorder[pl]);\n        const mid = idx.get(preorder[pl]);\n        const ll = mid - il;\n        root.left = build(pl + 1, pl + ll, il, mid - 1);\n        root.right = build(pl + ll + 1, pr, mid + 1, ir);\n        return root;\n    };\n    return build(0, preorder.length - 1, 0, inorder.length - 1);\n};` },
      { language: "go", code: `func buildTree(preorder []int, inorder []int) *TreeNode {\n    idx := map[int]int{}\n    for i, v := range inorder { idx[v] = i }\n    var build func(pl, pr, il, ir int) *TreeNode\n    build = func(pl, pr, il, ir int) *TreeNode {\n        if pl > pr { return nil }\n        root := &TreeNode{Val: preorder[pl]}\n        mid := idx[preorder[pl]]\n        ll := mid - il\n        root.Left = build(pl+1, pl+ll, il, mid-1)\n        root.Right = build(pl+ll+1, pr, mid+1, ir)\n        return root\n    }\n    return build(0, len(preorder)-1, 0, len(inorder)-1)\n}` },
    ],
  },
  {
    id: 437,
    title: "路径总和 III",
    titleEn: "Path Sum III",
    slug: "path-sum-iii",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/path-sum-iii/",
    description: `给定一个二叉树的根节点 \`root\`，和一个整数 \`targetSum\`。求该二叉树里节点值之和等于 \`targetSum\` 的**路径**数目。路径方向必须向下（父→子）但不必经过根或叶。`,
    approachOneLiner: "前缀和 + 哈希计数：DFS 中维护从根到当前的累积和。",
    approach: `把路径和问题转换为：在 DFS 路径上，存在多少个前缀和满足 \`cur - target\` 已出现。
- 用哈希表 \`map[prefix] = count\`，初始 \`map[0] = 1\`；
- 进入节点时累加 \`cur\`，答案累加 \`map[cur - target]\`；
- 把 \`cur\` 计入哈希；递归左右子树；
- 回溯时减回 \`cur\` 的计数。`,
    complexity: { time: "O(n)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    int ans = 0; long target;\n    Map<Long, Integer> map = new HashMap<>();\n    public int pathSum(TreeNode root, int targetSum) {\n        target = targetSum;\n        map.put(0L, 1);\n        dfs(root, 0);\n        return ans;\n    }\n    private void dfs(TreeNode x, long cur) {\n        if (x == null) return;\n        cur += x.val;\n        ans += map.getOrDefault(cur - target, 0);\n        map.merge(cur, 1, Integer::sum);\n        dfs(x.left, cur);\n        dfs(x.right, cur);\n        map.merge(cur, -1, Integer::sum);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def pathSum(self, root, targetSum):\n        from collections import defaultdict\n        cnt = defaultdict(int); cnt[0] = 1\n        self.ans = 0\n        def dfs(x, cur):\n            if not x: return\n            cur += x.val\n            self.ans += cnt[cur - targetSum]\n            cnt[cur] += 1\n            dfs(x.left, cur); dfs(x.right, cur)\n            cnt[cur] -= 1\n        dfs(root, 0)\n        return self.ans` },
      { language: "cpp", code: `class Solution {\n    unordered_map<long, int> mp; int ans = 0; long target;\n    void dfs(TreeNode* x, long cur) {\n        if (!x) return;\n        cur += x->val;\n        if (mp.count(cur - target)) ans += mp[cur - target];\n        ++mp[cur];\n        dfs(x->left, cur); dfs(x->right, cur);\n        --mp[cur];\n    }\npublic:\n    int pathSum(TreeNode* root, int targetSum) {\n        target = targetSum; mp[0] = 1;\n        dfs(root, 0);\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var pathSum = function(root, targetSum) {\n    const map = new Map(); map.set(0, 1);\n    let ans = 0;\n    const dfs = (x, cur) => {\n        if (!x) return;\n        cur += x.val;\n        ans += map.get(cur - targetSum) || 0;\n        map.set(cur, (map.get(cur) || 0) + 1);\n        dfs(x.left, cur); dfs(x.right, cur);\n        map.set(cur, map.get(cur) - 1);\n    };\n    dfs(root, 0);\n    return ans;\n};` },
      { language: "go", code: `func pathSum(root *TreeNode, targetSum int) int {\n    m := map[int]int{0: 1}\n    ans := 0\n    var dfs func(x *TreeNode, cur int)\n    dfs = func(x *TreeNode, cur int) {\n        if x == nil { return }\n        cur += x.Val\n        ans += m[cur-targetSum]\n        m[cur]++\n        dfs(x.Left, cur); dfs(x.Right, cur)\n        m[cur]--\n    }\n    dfs(root, 0)\n    return ans\n}` },
    ],
  },
  {
    id: 236,
    title: "二叉树的最近公共祖先",
    titleEn: "Lowest Common Ancestor of a Binary Tree",
    slug: "lowest-common-ancestor-of-a-binary-tree",
    difficulty: "medium",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/",
    description: `给定一棵二叉树，找到该树中两个指定节点 \`p\`、\`q\` 的最近公共祖先（LCA）。`,
    approachOneLiner: "递归在左右子树查找 p、q，左右都命中即为 LCA。",
    approach: `递归 \`lca(x)\`：
- 若 \`x\` 为 null 或等于 p、q 之一，返回 \`x\`；
- 递归左右子树得到 \`l\`、\`r\`；
- \`l\` 和 \`r\` 都非空：当前节点即 LCA；
- 否则返回非空的一侧（说明 p、q 都在那侧）。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) return root;\n        TreeNode l = lowestCommonAncestor(root.left, p, q);\n        TreeNode r = lowestCommonAncestor(root.right, p, q);\n        if (l != null && r != null) return root;\n        return l != null ? l : r;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        if not root or root is p or root is q: return root\n        l = self.lowestCommonAncestor(root.left, p, q)\n        r = self.lowestCommonAncestor(root.right, p, q)\n        if l and r: return root\n        return l or r` },
      { language: "cpp", code: `class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        if (!root || root == p || root == q) return root;\n        auto l = lowestCommonAncestor(root->left, p, q);\n        auto r = lowestCommonAncestor(root->right, p, q);\n        if (l && r) return root;\n        return l ? l : r;\n    }\n};` },
      { language: "javascript", code: `var lowestCommonAncestor = function(root, p, q) {\n    if (!root || root === p || root === q) return root;\n    const l = lowestCommonAncestor(root.left, p, q);\n    const r = lowestCommonAncestor(root.right, p, q);\n    if (l && r) return root;\n    return l || r;\n};` },
      { language: "go", code: `func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {\n    if root == nil || root == p || root == q { return root }\n    l := lowestCommonAncestor(root.Left, p, q)\n    r := lowestCommonAncestor(root.Right, p, q)\n    if l != nil && r != nil { return root }\n    if l != nil { return l }\n    return r\n}` },
    ],
  },
  {
    id: 124,
    title: "二叉树中的最大路径和",
    titleEn: "Binary Tree Maximum Path Sum",
    slug: "binary-tree-maximum-path-sum",
    difficulty: "hard",
    category: "tree",
    leetcodeUrl: "https://leetcode.cn/problems/binary-tree-maximum-path-sum/",
    description: `路径被定义为一条从树中任意节点出发，沿父子连接到达任意节点的序列，至少包含一个节点。返回所有路径中节点值之和的最大值。`,
    approachOneLiner: "DFS 返回单边最大贡献，计算时考虑双边相加。",
    approach: `定义 \`gain(x)\`：从 \`x\` 出发向下走的最大路径和（必须含 x）。
- \`l = max(0, gain(x.left))\`，\`r = max(0, gain(x.right))\`；
- 用 \`x.val + l + r\` 更新全局答案（即把 x 当作"拐点"）；
- 返回 \`x.val + max(l, r)\`，保证父级路径只能选一边接着走。`,
    complexity: { time: "O(n)", space: "O(h)" },
    code: [
      { language: "java", code: `class Solution {\n    int ans = Integer.MIN_VALUE;\n    public int maxPathSum(TreeNode root) { gain(root); return ans; }\n    private int gain(TreeNode x) {\n        if (x == null) return 0;\n        int l = Math.max(0, gain(x.left));\n        int r = Math.max(0, gain(x.right));\n        ans = Math.max(ans, x.val + l + r);\n        return x.val + Math.max(l, r);\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxPathSum(self, root):\n        self.ans = float('-inf')\n        def gain(x):\n            if not x: return 0\n            l = max(0, gain(x.left)); r = max(0, gain(x.right))\n            self.ans = max(self.ans, x.val + l + r)\n            return x.val + max(l, r)\n        gain(root)\n        return self.ans` },
      { language: "cpp", code: `class Solution {\n    int ans = INT_MIN;\n    int gain(TreeNode* x) {\n        if (!x) return 0;\n        int l = max(0, gain(x->left)), r = max(0, gain(x->right));\n        ans = max(ans, x->val + l + r);\n        return x->val + max(l, r);\n    }\npublic:\n    int maxPathSum(TreeNode* root) { gain(root); return ans; }\n};` },
      { language: "javascript", code: `var maxPathSum = function(root) {\n    let ans = -Infinity;\n    const gain = x => {\n        if (!x) return 0;\n        const l = Math.max(0, gain(x.left));\n        const r = Math.max(0, gain(x.right));\n        ans = Math.max(ans, x.val + l + r);\n        return x.val + Math.max(l, r);\n    };\n    gain(root);\n    return ans;\n};` },
      { language: "go", code: `func maxPathSum(root *TreeNode) int {\n    ans := -1 << 31\n    var gain func(x *TreeNode) int\n    gain = func(x *TreeNode) int {\n        if x == nil { return 0 }\n        l := gain(x.Left); if l < 0 { l = 0 }\n        r := gain(x.Right); if r < 0 { r = 0 }\n        if x.Val + l + r > ans { ans = x.Val + l + r }\n        if l > r { return x.Val + l }\n        return x.Val + r\n    }\n    gain(root)\n    return ans\n}` },
    ],
  },

  // ============ 图论 ============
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
      { language: "javascript", code: `var numIslands = function(g) {\n    const R = g.length, C = g[0].length;\n    const dfs = (i, j) => {\n        if (i < 0 || j < 0 || i >= R || j >= C || g[i][j] !== '1') return;\n        g[i][j] = '0';\n        dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1);\n    };\n    let ans = 0;\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++)\n            if (g[i][j] === '1') { dfs(i, j); ans++; }\n    return ans;\n};` },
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
      { language: "javascript", code: `var orangesRotting = function(g) {\n    const R = g.length, C = g[0].length;\n    const q = []; let fresh = 0;\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++) {\n            if (g[i][j] === 2) q.push([i, j]);\n            else if (g[i][j] === 1) fresh++;\n        }\n    let t = 0;\n    const D = [[1,0],[-1,0],[0,1],[0,-1]];\n    while (q.length && fresh) {\n        const sz = q.length;\n        for (let k = 0; k < sz; k++) {\n            const [i, j] = q.shift();\n            for (const [di, dj] of D) {\n                const ni = i+di, nj = j+dj;\n                if (ni>=0&&nj>=0&&ni<R&&nj<C&&g[ni][nj]===1) { g[ni][nj]=2; fresh--; q.push([ni,nj]); }\n            }\n        }\n        t++;\n    }\n    return fresh === 0 ? t : -1;\n};` },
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
      { language: "javascript", code: `var canFinish = function(n, pre) {\n    const g = Array.from({length: n}, () => []);\n    const ind = new Array(n).fill(0);\n    for (const [a, b] of pre) { g[b].push(a); ind[a]++; }\n    const q = [];\n    for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);\n    let cnt = 0;\n    while (q.length) {\n        const u = q.shift(); cnt++;\n        for (const v of g[u]) if (--ind[v] === 0) q.push(v);\n    }\n    return cnt === n;\n};` },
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
      { language: "javascript", code: `var Trie = function() {\n    this.ch = {};\n    this.end = false;\n};\nTrie.prototype.insert = function(word) {\n    let cur = this;\n    for (const c of word) {\n        if (!cur.ch[c]) cur.ch[c] = new Trie();\n        cur = cur.ch[c];\n    }\n    cur.end = true;\n};\nTrie.prototype._find = function(s) {\n    let cur = this;\n    for (const c of s) {\n        if (!cur.ch[c]) return null;\n        cur = cur.ch[c];\n    }\n    return cur;\n};\nTrie.prototype.search = function(word) { const n = this._find(word); return !!n && n.end; };\nTrie.prototype.startsWith = function(prefix) { return this._find(prefix) !== null; };` },
      { language: "go", code: `type Trie struct {\n    ch [26]*Trie\n    end bool\n}\nfunc Constructor() Trie { return Trie{} }\nfunc (t *Trie) Insert(word string) {\n    cur := t\n    for _, c := range word {\n        i := c - 'a'\n        if cur.ch[i] == nil { cur.ch[i] = &Trie{} }\n        cur = cur.ch[i]\n    }\n    cur.end = true\n}\nfunc (t *Trie) find(s string) *Trie {\n    cur := t\n    for _, c := range s {\n        i := c - 'a'\n        if cur.ch[i] == nil { return nil }\n        cur = cur.ch[i]\n    }\n    return cur\n}\nfunc (t *Trie) Search(word string) bool { n := t.find(word); return n != nil && n.end }\nfunc (t *Trie) StartsWith(prefix string) bool { return t.find(prefix) != nil }` },
    ],
  },

  // ============ 回溯 ============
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
      { language: "javascript", code: `var permute = function(nums) {\n    const ans = [], used = new Array(nums.length).fill(false), path = [];\n    const dfs = () => {\n        if (path.length === nums.length) { ans.push([...path]); return; }\n        for (let i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.push(nums[i]);\n            dfs();\n            path.pop(); used[i] = false;\n        }\n    };\n    dfs();\n    return ans;\n};` },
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
      { language: "javascript", code: `var subsets = function(nums) {\n    const ans = [], path = [];\n    const dfs = i => {\n        ans.push([...path]);\n        for (let j = i; j < nums.length; j++) {\n            path.push(nums[j]); dfs(j + 1); path.pop();\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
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
      { language: "javascript", code: `var letterCombinations = function(d) {\n    if (!d) return [];\n    const M = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];\n    const ans = [], path = [];\n    const dfs = i => {\n        if (i === d.length) { ans.push(path.join('')); return; }\n        for (const c of M[d[i]]) { path.push(c); dfs(i + 1); path.pop(); }\n    };\n    dfs(0);\n    return ans;\n};` },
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
      { language: "javascript", code: `var combinationSum = function(c, target) {\n    c.sort((a, b) => a - b);\n    const ans = [], path = [];\n    const dfs = (i, rem) => {\n        if (rem === 0) { ans.push([...path]); return; }\n        for (let j = i; j < c.length && c[j] <= rem; j++) {\n            path.push(c[j]); dfs(j, rem - c[j]); path.pop();\n        }\n    };\n    dfs(0, target);\n    return ans;\n};` },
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
      { language: "javascript", code: `var generateParenthesis = function(n) {\n    const ans = [], path = [];\n    const dfs = (o, c) => {\n        if (path.length === n * 2) { ans.push(path.join('')); return; }\n        if (o < n) { path.push('('); dfs(o + 1, c); path.pop(); }\n        if (c < o) { path.push(')'); dfs(o, c + 1); path.pop(); }\n    };\n    dfs(0, 0);\n    return ans;\n};` },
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
      { language: "javascript", code: `var exist = function(b, word) {\n    const R = b.length, C = b[0].length;\n    const dfs = (i, j, k) => {\n        if (i < 0 || j < 0 || i >= R || j >= C || b[i][j] !== word[k]) return false;\n        if (k === word.length - 1) return true;\n        const t = b[i][j]; b[i][j] = '#';\n        const ok = dfs(i+1, j, k+1) || dfs(i-1, j, k+1) || dfs(i, j+1, k+1) || dfs(i, j-1, k+1);\n        b[i][j] = t;\n        return ok;\n    };\n    for (let i = 0; i < R; i++)\n        for (let j = 0; j < C; j++)\n            if (dfs(i, j, 0)) return true;\n    return false;\n};` },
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
      { language: "javascript", code: `var partition = function(s) {\n    const ans = [], path = [];\n    const isPal = (l, r) => { while (l < r) if (s[l++] !== s[r--]) return false; return true; };\n    const dfs = i => {\n        if (i === s.length) { ans.push([...path]); return; }\n        for (let j = i; j < s.length; j++) {\n            if (isPal(i, j)) {\n                path.push(s.substring(i, j + 1));\n                dfs(j + 1);\n                path.pop();\n            }\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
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
      { language: "javascript", code: `var solveNQueens = function(n) {\n    const ans = [];\n    const cols = [], col = new Set(), d1 = new Set(), d2 = new Set();\n    const dfs = r => {\n        if (r === n) {\n            ans.push(cols.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));\n            return;\n        }\n        for (let c = 0; c < n; c++) {\n            if (col.has(c) || d1.has(r + c) || d2.has(r - c)) continue;\n            cols.push(c); col.add(c); d1.add(r + c); d2.add(r - c);\n            dfs(r + 1);\n            cols.pop(); col.delete(c); d1.delete(r + c); d2.delete(r - c);\n        }\n    };\n    dfs(0);\n    return ans;\n};` },
      { language: "go", code: `import \"strings\"\nfunc solveNQueens(n int) [][]string {\n    ans := [][]string{}\n    cols := []int{}\n    col := make(map[int]bool); d1 := make(map[int]bool); d2 := make(map[int]bool)\n    var dfs func(r int)\n    dfs = func(r int) {\n        if r == n {\n            board := make([]string, n)\n            for i := 0; i < n; i++ {\n                board[i] = strings.Repeat(\".\", cols[i]) + \"Q\" + strings.Repeat(\".\", n-cols[i]-1)\n            }\n            ans = append(ans, board)\n            return\n        }\n        for c := 0; c < n; c++ {\n            if col[c] || d1[r+c] || d2[r-c] { continue }\n            cols = append(cols, c); col[c] = true; d1[r+c] = true; d2[r-c] = true\n            dfs(r + 1)\n            cols = cols[:len(cols)-1]; delete(col, c); delete(d1, r+c); delete(d2, r-c)\n        }\n    }\n    dfs(0)\n    return ans\n}` },
    ],
  },
  // ============ 二分查找 ============
  {
    id: 35,
    title: "搜索插入位置",
    titleEn: "Search Insert Position",
    slug: "search-insert-position",
    difficulty: "easy",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/search-insert-position/",
    description: `给定一个排序数组和一个目标值，在数组中找到目标值并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。请使用 O(log n) 的算法。`,
    approachOneLiner: "标准二分，最终 left 即为插入位置。",
    approach: `维护区间 \`[left, right)\`：
- 若 \`nums[mid] >= target\`，说明插入点在左半（含 mid），\`right = mid\`；
- 否则 \`left = mid + 1\`；
- 循环结束时 \`left\` 即为答案。`,
    complexity: { time: "O(log n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int searchInsert(int[] nums, int target) {\n        int l = 0, r = nums.length;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] >= target) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def searchInsert(self, nums, target):\n        l, r = 0, len(nums)\n        while l < r:\n            m = (l + r) // 2\n            if nums[m] >= target: r = m\n            else: l = m + 1\n        return l` },
      { language: "cpp", code: `class Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        int l = 0, r = nums.size();\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] >= target) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n};` },
      { language: "javascript", code: `var searchInsert = function(nums, target) {\n    let l = 0, r = nums.length;\n    while (l < r) {\n        const m = (l + r) >> 1;\n        if (nums[m] >= target) r = m;\n        else l = m + 1;\n    }\n    return l;\n};` },
      { language: "go", code: `func searchInsert(nums []int, target int) int {\n    l, r := 0, len(nums)\n    for l < r {\n        m := (l + r) / 2\n        if nums[m] >= target { r = m } else { l = m + 1 }\n    }\n    return l\n}` },
    ],
  },
  {
    id: 74,
    title: "搜索二维矩阵",
    titleEn: "Search a 2D Matrix",
    slug: "search-a-2d-matrix",
    difficulty: "medium",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/search-a-2d-matrix/",
    description: `给你一个满足以下两条性质的 m x n 矩阵 \`matrix\`：每行从左到右递增；每行的第一个数大于上一行的最后一个数。请判断目标值 \`target\` 是否在矩阵中。`,
    approachOneLiner: "把矩阵当成一维有序数组做二分。",
    approach: `把下标 \`k\` 映射为 \`(k / n, k % n)\` 即可：
- 在 \`[0, m*n)\` 上二分；
- 比较 \`matrix[k / n][k % n]\` 与 target。`,
    complexity: { time: "O(log(mn))", space: "O(1)" },
    related: [240],
    code: [
      { language: "java", code: `class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int m = matrix.length, n = matrix[0].length;\n        int l = 0, r = m * n - 1;\n        while (l <= r) {\n            int k = l + (r - l) / 2;\n            int v = matrix[k / n][k % n];\n            if (v == target) return true;\n            if (v < target) l = k + 1; else r = k - 1;\n        }\n        return false;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def searchMatrix(self, matrix, target):\n        m, n = len(matrix), len(matrix[0])\n        l, r = 0, m * n - 1\n        while l <= r:\n            k = (l + r) // 2\n            v = matrix[k // n][k % n]\n            if v == target: return True\n            if v < target: l = k + 1\n            else: r = k - 1\n        return False` },
      { language: "cpp", code: `class Solution {\npublic:\n    bool searchMatrix(vector<vector<int>>& matrix, int target) {\n        int m = matrix.size(), n = matrix[0].size();\n        int l = 0, r = m * n - 1;\n        while (l <= r) {\n            int k = l + (r - l) / 2;\n            int v = matrix[k / n][k % n];\n            if (v == target) return true;\n            if (v < target) l = k + 1; else r = k - 1;\n        }\n        return false;\n    }\n};` },
      { language: "javascript", code: `var searchMatrix = function(matrix, target) {\n    const m = matrix.length, n = matrix[0].length;\n    let l = 0, r = m * n - 1;\n    while (l <= r) {\n        const k = (l + r) >> 1;\n        const v = matrix[Math.floor(k / n)][k % n];\n        if (v === target) return true;\n        if (v < target) l = k + 1; else r = k - 1;\n    }\n    return false;\n};` },
      { language: "go", code: `func searchMatrix(matrix [][]int, target int) bool {\n    m, n := len(matrix), len(matrix[0])\n    l, r := 0, m*n-1\n    for l <= r {\n        k := (l + r) / 2\n        v := matrix[k/n][k%n]\n        if v == target { return true }\n        if v < target { l = k + 1 } else { r = k - 1 }\n    }\n    return false\n}` },
    ],
  },
  {
    id: 34,
    title: "在排序数组中查找元素的第一个和最后一个位置",
    titleEn: "Find First and Last Position of Element in Sorted Array",
    slug: "find-first-and-last-position-of-element-in-sorted-array",
    difficulty: "medium",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/",
    description: `给定一个非递减整数数组 \`nums\` 和目标值 \`target\`，找出 target 在数组中的开始位置和结束位置。如果不存在则返回 \`[-1, -1]\`。要求时间复杂度 O(log n)。`,
    approachOneLiner: "两次二分分别求左右边界。",
    approach: `用通用的"找第一个 >= x"二分：
- 左边界 = lowerBound(target)；
- 右边界 = lowerBound(target + 1) - 1；
- 若左边界越界或值不为 target，返回 [-1, -1]。`,
    complexity: { time: "O(log n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        int l = lower(nums, target), r = lower(nums, target + 1) - 1;\n        if (l == nums.length || nums[l] != target) return new int[]{-1, -1};\n        return new int[]{l, r};\n    }\n    private int lower(int[] a, int x) {\n        int l = 0, r = a.length;\n        while (l < r) {\n            int m = (l + r) >>> 1;\n            if (a[m] >= x) r = m; else l = m + 1;\n        }\n        return l;\n    }\n}` },
      { language: "python", code: `from bisect import bisect_left\nclass Solution:\n    def searchRange(self, nums, target):\n        l = bisect_left(nums, target)\n        r = bisect_left(nums, target + 1) - 1\n        if l == len(nums) or nums[l] != target:\n            return [-1, -1]\n        return [l, r]` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        int l = lower_bound(nums.begin(), nums.end(), target) - nums.begin();\n        int r = lower_bound(nums.begin(), nums.end(), target + 1) - nums.begin() - 1;\n        if (l == (int)nums.size() || nums[l] != target) return {-1, -1};\n        return {l, r};\n    }\n};` },
      { language: "javascript", code: `var searchRange = function(nums, target) {\n    const lower = x => {\n        let l = 0, r = nums.length;\n        while (l < r) {\n            const m = (l + r) >> 1;\n            if (nums[m] >= x) r = m; else l = m + 1;\n        }\n        return l;\n    };\n    const l = lower(target), r = lower(target + 1) - 1;\n    if (l === nums.length || nums[l] !== target) return [-1, -1];\n    return [l, r];\n};` },
      { language: "go", code: `func searchRange(nums []int, target int) []int {\n    lower := func(x int) int {\n        l, r := 0, len(nums)\n        for l < r {\n            m := (l + r) / 2\n            if nums[m] >= x { r = m } else { l = m + 1 }\n        }\n        return l\n    }\n    l := lower(target)\n    r := lower(target+1) - 1\n    if l == len(nums) || nums[l] != target { return []int{-1, -1} }\n    return []int{l, r}\n}` },
    ],
  },
  {
    id: 33,
    title: "搜索旋转排序数组",
    titleEn: "Search in Rotated Sorted Array",
    slug: "search-in-rotated-sorted-array",
    difficulty: "medium",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/search-in-rotated-sorted-array/",
    description: `整数数组 \`nums\` 在升序后被在某个下标处旋转。给你旋转后的数组和目标值 \`target\`，若数组中存在目标值则返回它的下标，否则返回 -1。要求 O(log n)。`,
    approachOneLiner: "二分时先判断哪一半有序，再决定走向。",
    approach: `每次取 \`mid\`：
- 若 \`nums[l] <= nums[mid]\`：左半有序，若 target 落在 [l, mid) 则向左，否则向右；
- 否则右半有序，若 target 落在 (mid, r] 则向右，否则向左。`,
    complexity: { time: "O(log n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int m = (l + r) >>> 1;\n            if (nums[m] == target) return m;\n            if (nums[l] <= nums[m]) {\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else {\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return -1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def search(self, nums, target):\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            m = (l + r) // 2\n            if nums[m] == target: return m\n            if nums[l] <= nums[m]:\n                if nums[l] <= target < nums[m]: r = m - 1\n                else: l = m + 1\n            else:\n                if nums[m] < target <= nums[r]: l = m + 1\n                else: r = m - 1\n        return -1` },
      { language: "cpp", code: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int l = 0, r = (int)nums.size() - 1;\n        while (l <= r) {\n            int m = (l + r) / 2;\n            if (nums[m] == target) return m;\n            if (nums[l] <= nums[m]) {\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else {\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return -1;\n    }\n};` },
      { language: "javascript", code: `var search = function(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const m = (l + r) >> 1;\n        if (nums[m] === target) return m;\n        if (nums[l] <= nums[m]) {\n            if (nums[l] <= target && target < nums[m]) r = m - 1;\n            else l = m + 1;\n        } else {\n            if (nums[m] < target && target <= nums[r]) l = m + 1;\n            else r = m - 1;\n        }\n    }\n    return -1;\n};` },
      { language: "go", code: `func search(nums []int, target int) int {\n    l, r := 0, len(nums)-1\n    for l <= r {\n        m := (l + r) / 2\n        if nums[m] == target { return m }\n        if nums[l] <= nums[m] {\n            if nums[l] <= target && target < nums[m] { r = m - 1 } else { l = m + 1 }\n        } else {\n            if nums[m] < target && target <= nums[r] { l = m + 1 } else { r = m - 1 }\n        }\n    }\n    return -1\n}` },
    ],
  },
  {
    id: 153,
    title: "寻找旋转排序数组中的最小值",
    titleEn: "Find Minimum in Rotated Sorted Array",
    slug: "find-minimum-in-rotated-sorted-array",
    difficulty: "medium",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/",
    description: `已知一个长度为 n 的数组在某个下标处被旋转，元素互不相同。请找出数组中的最小元素，要求 O(log n)。`,
    approachOneLiner: "二分时与右端点比较，定位最小值所在的旋转点。",
    approach: `维护 \`[l, r]\`：
- 若 \`nums[mid] > nums[r]\`，最小值在右半，\`l = mid + 1\`；
- 否则在左半（含 mid），\`r = mid\`；
- 循环结束时 \`nums[l]\` 即为最小值。`,
    complexity: { time: "O(log n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int findMin(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int m = (l + r) >>> 1;\n            if (nums[m] > nums[r]) l = m + 1;\n            else r = m;\n        }\n        return nums[l];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def findMin(self, nums):\n        l, r = 0, len(nums) - 1\n        while l < r:\n            m = (l + r) // 2\n            if nums[m] > nums[r]: l = m + 1\n            else: r = m\n        return nums[l]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        int l = 0, r = (int)nums.size() - 1;\n        while (l < r) {\n            int m = (l + r) / 2;\n            if (nums[m] > nums[r]) l = m + 1;\n            else r = m;\n        }\n        return nums[l];\n    }\n};` },
      { language: "javascript", code: `var findMin = function(nums) {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const m = (l + r) >> 1;\n        if (nums[m] > nums[r]) l = m + 1;\n        else r = m;\n    }\n    return nums[l];\n};` },
      { language: "go", code: `func findMin(nums []int) int {\n    l, r := 0, len(nums)-1\n    for l < r {\n        m := (l + r) / 2\n        if nums[m] > nums[r] { l = m + 1 } else { r = m }\n    }\n    return nums[l]\n}` },
    ],
  },
  {
    id: 4,
    title: "寻找两个正序数组的中位数",
    titleEn: "Median of Two Sorted Arrays",
    slug: "median-of-two-sorted-arrays",
    difficulty: "hard",
    category: "binary-search",
    leetcodeUrl: "https://leetcode.cn/problems/median-of-two-sorted-arrays/",
    description: `给定两个大小分别为 m 和 n 的正序数组 \`nums1\` 和 \`nums2\`，请找出并返回这两个数组的中位数。算法时间复杂度应为 O(log(m+n))。`,
    approachOneLiner: "在较短数组上二分切分点，使左右两部分元素数相等。",
    approach: `保证在较短的 \`nums1\` 上二分切分位置 \`i\`，对应 \`nums2\` 切分 \`j = (m + n + 1) / 2 - i\`：
- 比较 \`nums1[i-1]\` 与 \`nums2[j]\`、\`nums2[j-1]\` 与 \`nums1[i]\` 调整 i；
- 切分合法时取左半最大、右半最小计算中位数。`,
    complexity: { time: "O(log min(m,n))", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, total = m + n, half = (total + 1) / 2;\n        int l = 0, r = m;\n        while (l <= r) {\n            int i = (l + r) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1];\n            int aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1];\n            int bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if (total % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            } else if (aL > bR) r = i - 1;\n            else l = i + 1;\n        }\n        return 0.0;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def findMedianSortedArrays(self, a, b):\n        if len(a) > len(b): a, b = b, a\n        m, n = len(a), len(b)\n        total, half = m + n, (m + n + 1) // 2\n        l, r = 0, m\n        while l <= r:\n            i = (l + r) // 2\n            j = half - i\n            aL = float('-inf') if i == 0 else a[i-1]\n            aR = float('inf') if i == m else a[i]\n            bL = float('-inf') if j == 0 else b[j-1]\n            bR = float('inf') if j == n else b[j]\n            if aL <= bR and bL <= aR:\n                if total % 2: return max(aL, bL)\n                return (max(aL, bL) + min(aR, bR)) / 2\n            elif aL > bR: r = i - 1\n            else: l = i + 1` },
      { language: "cpp", code: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& a, vector<int>& b) {\n        if (a.size() > b.size()) swap(a, b);\n        int m = a.size(), n = b.size(), total = m + n, half = (total + 1) / 2;\n        int l = 0, r = m;\n        while (l <= r) {\n            int i = (l + r) / 2, j = half - i;\n            int aL = i == 0 ? INT_MIN : a[i - 1];\n            int aR = i == m ? INT_MAX : a[i];\n            int bL = j == 0 ? INT_MIN : b[j - 1];\n            int bR = j == n ? INT_MAX : b[j];\n            if (aL <= bR && bL <= aR) {\n                if (total % 2) return max(aL, bL);\n                return (max(aL, bL) + min(aR, bR)) / 2.0;\n            } else if (aL > bR) r = i - 1;\n            else l = i + 1;\n        }\n        return 0.0;\n    }\n};` },
      { language: "javascript", code: `var findMedianSortedArrays = function(a, b) {\n    if (a.length > b.length) [a, b] = [b, a];\n    const m = a.length, n = b.length, total = m + n, half = (total + 1) >> 1;\n    let l = 0, r = m;\n    while (l <= r) {\n        const i = (l + r) >> 1, j = half - i;\n        const aL = i === 0 ? -Infinity : a[i - 1];\n        const aR = i === m ? Infinity : a[i];\n        const bL = j === 0 ? -Infinity : b[j - 1];\n        const bR = j === n ? Infinity : b[j];\n        if (aL <= bR && bL <= aR) {\n            if (total % 2) return Math.max(aL, bL);\n            return (Math.max(aL, bL) + Math.min(aR, bR)) / 2;\n        } else if (aL > bR) r = i - 1;\n        else l = i + 1;\n    }\n};` },
      { language: "go", code: `func findMedianSortedArrays(a []int, b []int) float64 {\n    if len(a) > len(b) { a, b = b, a }\n    m, n := len(a), len(b)\n    total, half := m+n, (m+n+1)/2\n    l, r := 0, m\n    inf := int(1<<31 - 1)\n    for l <= r {\n        i := (l + r) / 2\n        j := half - i\n        aL, aR := -inf, inf\n        bL, bR := -inf, inf\n        if i > 0 { aL = a[i-1] }\n        if i < m { aR = a[i] }\n        if j > 0 { bL = b[j-1] }\n        if j < n { bR = b[j] }\n        if aL <= bR && bL <= aR {\n            mx := aL; if bL > mx { mx = bL }\n            if total%2 == 1 { return float64(mx) }\n            mn := aR; if bR < mn { mn = bR }\n            return float64(mx+mn) / 2\n        } else if aL > bR { r = i - 1 } else { l = i + 1 }\n    }\n    return 0\n}` },
    ],
  },
  // ============ 栈 ============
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
      { language: "javascript", code: `var isValid = function(s) {\n    const st = [];\n    const pair = { ')': '(', ']': '[', '}': '{' };\n    for (const c of s) {\n        if ('([{'.includes(c)) st.push(c);\n        else {\n            if (st.pop() !== pair[c]) return false;\n        }\n    }\n    return st.length === 0;\n};` },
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
      { language: "javascript", code: `var MinStack = function() {\n    this.st = [];\n    this.mn = [];\n};\nMinStack.prototype.push = function(x) {\n    this.st.push(x);\n    this.mn.push(this.mn.length === 0 ? x : Math.min(this.mn[this.mn.length - 1], x));\n};\nMinStack.prototype.pop = function() { this.st.pop(); this.mn.pop(); };\nMinStack.prototype.top = function() { return this.st[this.st.length - 1]; };\nMinStack.prototype.getMin = function() { return this.mn[this.mn.length - 1]; };` },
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
      { language: "javascript", code: `var decodeString = function(s) {\n    const ks = [], ss = [];\n    let cur = '', k = 0;\n    for (const c of s) {\n        if (c >= '0' && c <= '9') k = k * 10 + (+c);\n        else if (c === '[') { ks.push(k); ss.push(cur); k = 0; cur = ''; }\n        else if (c === ']') {\n            const t = ks.pop(), prev = ss.pop();\n            cur = prev + cur.repeat(t);\n        } else cur += c;\n    }\n    return cur;\n};` },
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
      { language: "javascript", code: `var dailyTemperatures = function(t) {\n    const n = t.length;\n    const ans = new Array(n).fill(0);\n    const st = [];\n    for (let i = 0; i < n; i++) {\n        while (st.length && t[i] > t[st[st.length - 1]]) {\n            const j = st.pop();\n            ans[j] = i - j;\n        }\n        st.push(i);\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `var largestRectangleArea = function(heights) {\n    const h = heights.concat(0);\n    const st = [];\n    let ans = 0;\n    for (let i = 0; i < h.length; i++) {\n        while (st.length && h[i] < h[st[st.length - 1]]) {\n            const top = st.pop();\n            const w = st.length === 0 ? i : i - st[st.length - 1] - 1;\n            ans = Math.max(ans, h[top] * w);\n        }\n        st.push(i);\n    }\n    return ans;\n};` },
      { language: "go", code: `func largestRectangleArea(heights []int) int {\n    h := append([]int{}, heights...)\n    h = append(h, 0)\n    st := []int{}\n    ans := 0\n    for i := 0; i < len(h); i++ {\n        for len(st) > 0 && h[i] < h[st[len(st)-1]] {\n            top := st[len(st)-1]; st = st[:len(st)-1]\n            w := i\n            if len(st) > 0 { w = i - st[len(st)-1] - 1 }\n            if h[top]*w > ans { ans = h[top] * w }\n        }\n        st = append(st, i)\n    }\n    return ans\n}` },
    ],
  },
  // ============ 堆 ============
  {
    id: 215,
    title: "数组中的第 K 个最大元素",
    titleEn: "Kth Largest Element in an Array",
    slug: "kth-largest-element-in-an-array",
    difficulty: "medium",
    category: "heap",
    leetcodeUrl: "https://leetcode.cn/problems/kth-largest-element-in-an-array/",
    description: `给定整数数组 \`nums\` 和整数 \`k\`，请返回数组中第 k 个最大的元素。要求时间复杂度 O(n)。`,
    approachOneLiner: "维护大小为 k 的小顶堆，遍历完即得第 k 大。",
    approach: `小顶堆解法（最稳定）：
- 元素入堆，若堆大小超过 k 则弹出堆顶；
- 遍历结束后堆顶即第 k 大。
也可使用快速选择得到 O(n) 平均复杂度。`,
    complexity: { time: "O(n log k)", space: "O(k)" },
    code: [
      { language: "java", code: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n}` },
      { language: "python", code: `import heapq\nclass Solution:\n    def findKthLargest(self, nums, k):\n        h = []\n        for x in nums:\n            heapq.heappush(h, x)\n            if len(h) > k: heapq.heappop(h)\n        return h[0]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        priority_queue<int, vector<int>, greater<int>> pq;\n        for (int x : nums) {\n            pq.push(x);\n            if ((int)pq.size() > k) pq.pop();\n        }\n        return pq.top();\n    }\n};` },
      { language: "javascript", code: `var findKthLargest = function(nums, k) {\n    nums.sort((a, b) => b - a);\n    return nums[k - 1];\n};` },
      { language: "go", code: `import \"sort\"\nfunc findKthLargest(nums []int, k int) int {\n    sort.Sort(sort.Reverse(sort.IntSlice(nums)))\n    return nums[k-1]\n}` },
    ],
  },
  {
    id: 347,
    title: "前 K 个高频元素",
    titleEn: "Top K Frequent Elements",
    slug: "top-k-frequent-elements",
    difficulty: "medium",
    category: "heap",
    leetcodeUrl: "https://leetcode.cn/problems/top-k-frequent-elements/",
    description: `给你一个整数数组 \`nums\` 和一个整数 \`k\`，请你返回其中出现频率前 k 高的元素。可以按任意顺序返回答案。`,
    approachOneLiner: "频次哈希 + 小顶堆按频次维护 Top-K。",
    approach: `两步：
1. 用哈希表统计每个数的出现次数；
2. 小顶堆按频次排序，超过 k 个时弹出堆顶。
也可用桶排序在 O(n) 内完成。`,
    complexity: { time: "O(n log k)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> cnt = new HashMap<>();\n        for (int x : nums) cnt.merge(x, 1, Integer::sum);\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);\n        for (var e : cnt.entrySet()) {\n            pq.offer(new int[]{e.getKey(), e.getValue()});\n            if (pq.size() > k) pq.poll();\n        }\n        int[] ans = new int[k];\n        for (int i = 0; i < k; i++) ans[i] = pq.poll()[0];\n        return ans;\n    }\n}` },
      { language: "python", code: `from collections import Counter\nimport heapq\nclass Solution:\n    def topKFrequent(self, nums, k):\n        cnt = Counter(nums)\n        return [x for x, _ in heapq.nlargest(k, cnt.items(), key=lambda p: p[1])]` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        unordered_map<int, int> cnt;\n        for (int x : nums) cnt[x]++;\n        auto cmp = [](const pair<int,int>& a, const pair<int,int>& b) { return a.second > b.second; };\n        priority_queue<pair<int,int>, vector<pair<int,int>>, decltype(cmp)> pq(cmp);\n        for (auto& e : cnt) {\n            pq.push(e);\n            if ((int)pq.size() > k) pq.pop();\n        }\n        vector<int> ans;\n        while (!pq.empty()) { ans.push_back(pq.top().first); pq.pop(); }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var topKFrequent = function(nums, k) {\n    const cnt = new Map();\n    for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);\n    const arr = [...cnt.entries()].sort((a, b) => b[1] - a[1]);\n    return arr.slice(0, k).map(p => p[0]);\n};` },
      { language: "go", code: `import \"sort\"\nfunc topKFrequent(nums []int, k int) []int {\n    cnt := map[int]int{}\n    for _, x := range nums { cnt[x]++ }\n    type pair struct{ v, c int }\n    arr := []pair{}\n    for v, c := range cnt { arr = append(arr, pair{v, c}) }\n    sort.Slice(arr, func(i, j int) bool { return arr[i].c > arr[j].c })\n    ans := make([]int, k)\n    for i := 0; i < k; i++ { ans[i] = arr[i].v }\n    return ans\n}` },
    ],
  },
  {
    id: 295,
    title: "数据流的中位数",
    titleEn: "Find Median from Data Stream",
    slug: "find-median-from-data-stream",
    difficulty: "hard",
    category: "heap",
    leetcodeUrl: "https://leetcode.cn/problems/find-median-from-data-stream/",
    description: `中位数是有序整数列表中的中间值。设计一个支持以下操作的数据结构：\`addNum(int num)\` 添加一个整数到流中；\`findMedian()\` 返回当前所有元素的中位数。`,
    approachOneLiner: "大顶堆装左半，小顶堆装右半，保持两堆元素数差不超过 1。",
    approach: `维护两堆：
- \`small\`（大顶堆）保存较小的一半；
- \`large\`（小顶堆）保存较大的一半；
- 添加时先入 small 再把堆顶移到 large，若 large 比 small 多则反向调整；
- 中位数为 small.top（奇数）或两堆顶平均（偶数）。`,
    complexity: { time: "O(log n) 添加 / O(1) 查询", space: "O(n)" },
    code: [
      { language: "java", code: `class MedianFinder {\n    PriorityQueue<Integer> small = new PriorityQueue<>(Comparator.reverseOrder());\n    PriorityQueue<Integer> large = new PriorityQueue<>();\n    public void addNum(int num) {\n        small.offer(num);\n        large.offer(small.poll());\n        if (large.size() > small.size()) small.offer(large.poll());\n    }\n    public double findMedian() {\n        if (small.size() > large.size()) return small.peek();\n        return (small.peek() + large.peek()) / 2.0;\n    }\n}` },
      { language: "python", code: `import heapq\nclass MedianFinder:\n    def __init__(self):\n        self.small = []  # max-heap (取负)\n        self.large = []  # min-heap\n    def addNum(self, num):\n        heapq.heappush(self.small, -num)\n        heapq.heappush(self.large, -heapq.heappop(self.small))\n        if len(self.large) > len(self.small):\n            heapq.heappush(self.small, -heapq.heappop(self.large))\n    def findMedian(self):\n        if len(self.small) > len(self.large):\n            return -self.small[0]\n        return (-self.small[0] + self.large[0]) / 2` },
      { language: "cpp", code: `class MedianFinder {\n    priority_queue<int> small;\n    priority_queue<int, vector<int>, greater<int>> large;\npublic:\n    void addNum(int num) {\n        small.push(num);\n        large.push(small.top()); small.pop();\n        if (large.size() > small.size()) {\n            small.push(large.top()); large.pop();\n        }\n    }\n    double findMedian() {\n        if (small.size() > large.size()) return small.top();\n        return (small.top() + large.top()) / 2.0;\n    }\n};` },
      { language: "javascript", code: `class Heap {\n    constructor(cmp) { this.a = []; this.cmp = cmp; }\n    size() { return this.a.length; }\n    peek() { return this.a[0]; }\n    push(x) {\n        this.a.push(x);\n        let i = this.a.length - 1;\n        while (i > 0) {\n            const p = (i - 1) >> 1;\n            if (this.cmp(this.a[i], this.a[p]) < 0) {\n                [this.a[i], this.a[p]] = [this.a[p], this.a[i]]; i = p;\n            } else break;\n        }\n    }\n    pop() {\n        const top = this.a[0], last = this.a.pop();\n        if (this.a.length) {\n            this.a[0] = last;\n            let i = 0, n = this.a.length;\n            while (true) {\n                let l = i * 2 + 1, r = l + 1, b = i;\n                if (l < n && this.cmp(this.a[l], this.a[b]) < 0) b = l;\n                if (r < n && this.cmp(this.a[r], this.a[b]) < 0) b = r;\n                if (b === i) break;\n                [this.a[i], this.a[b]] = [this.a[b], this.a[i]]; i = b;\n            }\n        }\n        return top;\n    }\n}\nvar MedianFinder = function() {\n    this.small = new Heap((a, b) => b - a);\n    this.large = new Heap((a, b) => a - b);\n};\nMedianFinder.prototype.addNum = function(num) {\n    this.small.push(num);\n    this.large.push(this.small.pop());\n    if (this.large.size() > this.small.size()) this.small.push(this.large.pop());\n};\nMedianFinder.prototype.findMedian = function() {\n    if (this.small.size() > this.large.size()) return this.small.peek();\n    return (this.small.peek() + this.large.peek()) / 2;\n};` },
      { language: "go", code: `import \"container/heap\"\ntype maxHeap []int\nfunc (h maxHeap) Len() int { return len(h) }\nfunc (h maxHeap) Less(i, j int) bool { return h[i] > h[j] }\nfunc (h maxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *maxHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *maxHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\ntype minHeap []int\nfunc (h minHeap) Len() int { return len(h) }\nfunc (h minHeap) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h minHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *minHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *minHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\ntype MedianFinder struct {\n    small *maxHeap\n    large *minHeap\n}\nfunc Constructor() MedianFinder {\n    return MedianFinder{small: &maxHeap{}, large: &minHeap{}}\n}\nfunc (m *MedianFinder) AddNum(num int) {\n    heap.Push(m.small, num)\n    heap.Push(m.large, heap.Pop(m.small))\n    if m.large.Len() > m.small.Len() {\n        heap.Push(m.small, heap.Pop(m.large))\n    }\n}\nfunc (m *MedianFinder) FindMedian() float64 {\n    if m.small.Len() > m.large.Len() {\n        return float64((*m.small)[0])\n    }\n    return float64((*m.small)[0]+(*m.large)[0]) / 2\n}` },
    ],
  },
  // ============ 贪心算法 ============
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
      { language: "javascript", code: `var maxProfit = function(prices) {\n    let mn = Infinity, ans = 0;\n    for (const p of prices) {\n        mn = Math.min(mn, p);\n        ans = Math.max(ans, p - mn);\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `var canJump = function(nums) {\n    let reach = 0;\n    for (let i = 0; i < nums.length; i++) {\n        if (i > reach) return false;\n        reach = Math.max(reach, i + nums[i]);\n    }\n    return true;\n};` },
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
      { language: "javascript", code: `var jump = function(nums) {\n    let end = 0, farthest = 0, steps = 0;\n    for (let i = 0; i < nums.length - 1; i++) {\n        farthest = Math.max(farthest, i + nums[i]);\n        if (i === end) { steps++; end = farthest; }\n    }\n    return steps;\n};` },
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
      { language: "javascript", code: `var partitionLabels = function(s) {\n    const last = {};\n    for (let i = 0; i < s.length; i++) last[s[i]] = i;\n    const ans = [];\n    let start = 0, end = 0;\n    for (let i = 0; i < s.length; i++) {\n        end = Math.max(end, last[s[i]]);\n        if (i === end) { ans.push(end - start + 1); start = i + 1; }\n    }\n    return ans;\n};` },
      { language: "go", code: `func partitionLabels(s string) []int {\n    last := [26]int{}\n    for i := 0; i < len(s); i++ { last[s[i]-'a'] = i }\n    ans := []int{}\n    start, end := 0, 0\n    for i := 0; i < len(s); i++ {\n        if last[s[i]-'a'] > end { end = last[s[i]-'a'] }\n        if i == end { ans = append(ans, end-start+1); start = i + 1 }\n    }\n    return ans\n}` },
    ],
  },
  // ============ 动态规划 ============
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
      { language: "javascript", code: `var generate = function(numRows) {\n    const ans = [];\n    for (let i = 0; i < numRows; i++) {\n        const row = new Array(i + 1).fill(1);\n        for (let j = 1; j < i; j++) row[j] = ans[i-1][j-1] + ans[i-1][j];\n        ans.push(row);\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `var numSquares = function(n) {\n    const dp = new Array(n + 1).fill(Infinity);\n    dp[0] = 0;\n    for (let i = 1; i <= n; i++)\n        for (let j = 1; j*j <= i; j++)\n            dp[i] = Math.min(dp[i], dp[i - j*j] + 1);\n    return dp[n];\n};` },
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
      { language: "javascript", code: `var coinChange = function(coins, amount) {\n    const dp = new Array(amount + 1).fill(amount + 1);\n    dp[0] = 0;\n    for (let i = 1; i <= amount; i++)\n        for (const c of coins)\n            if (i >= c) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n    return dp[amount] > amount ? -1 : dp[amount];\n};` },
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
      { language: "javascript", code: `var wordBreak = function(s, wordDict) {\n    const dict = new Set(wordDict);\n    const n = s.length;\n    const dp = new Array(n + 1).fill(false);\n    dp[0] = true;\n    for (let i = 1; i <= n; i++)\n        for (let j = 0; j < i; j++)\n            if (dp[j] && dict.has(s.substring(j, i))) { dp[i] = true; break; }\n    return dp[n];\n};` },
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
      { language: "javascript", code: `var lengthOfLIS = function(nums) {\n    const tails = [];\n    for (const x of nums) {\n        let l = 0, r = tails.length;\n        while (l < r) {\n            const m = (l + r) >> 1;\n            if (tails[m] < x) l = m + 1; else r = m;\n        }\n        tails[l] = x;\n    }\n    return tails.length;\n};` },
      { language: "go", code: `func lengthOfLIS(nums []int) int {\n    tails := []int{}\n    for _, x := range nums {\n        l, r := 0, len(tails)\n        for l < r {\n            m := (l + r) / 2\n            if tails[m] < x { l = m + 1 } else { r = m }\n        }\n        if l == len(tails) { tails = append(tails, x) } else { tails[l] = x }\n    }\n    return len(tails)\n}` },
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
      { language: "java", code: `class Solution {\n    public int maxProduct(int[] nums) {\n        int mx = nums[0], mn = nums[0], ans = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = Math.max(x, Math.max(x * mx, x * mn));\n            int b = Math.min(x, Math.min(x * mx, x * mn));\n            mx = a; mn = b;\n            ans = Math.max(ans, mx);\n        }\n        return ans;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def maxProduct(self, nums):\n        mx = mn = ans = nums[0]\n        for x in nums[1:]:\n            a = max(x, x * mx, x * mn)\n            b = min(x, x * mx, x * mn)\n            mx, mn = a, b\n            ans = max(ans, mx)\n        return ans` },
      { language: "cpp", code: `class Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        int mx = nums[0], mn = nums[0], ans = nums[0];\n        for (int i = 1; i < (int)nums.size(); i++) {\n            int x = nums[i];\n            int a = max({x, x * mx, x * mn});\n            int b = min({x, x * mx, x * mn});\n            mx = a; mn = b;\n            ans = max(ans, mx);\n        }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `var maxProduct = function(nums) {\n    let mx = nums[0], mn = nums[0], ans = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        const x = nums[i];\n        const a = Math.max(x, x * mx, x * mn);\n        const b = Math.min(x, x * mx, x * mn);\n        mx = a; mn = b;\n        ans = Math.max(ans, mx);\n    }\n    return ans;\n};` },
      { language: "go", code: `func maxProduct(nums []int) int {\n    mx, mn, ans := nums[0], nums[0], nums[0]\n    max3 := func(a, b, c int) int { m := a; if b > m { m = b }; if c > m { m = c }; return m }\n    min3 := func(a, b, c int) int { m := a; if b < m { m = b }; if c < m { m = c }; return m }\n    for i := 1; i < len(nums); i++ {\n        x := nums[i]\n        a := max3(x, x*mx, x*mn)\n        b := min3(x, x*mx, x*mn)\n        mx, mn = a, b\n        if mx > ans { ans = mx }\n    }\n    return ans\n}` },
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
      { language: "javascript", code: `var canPartition = function(nums) {\n    const sum = nums.reduce((a, b) => a + b, 0);\n    if (sum % 2) return false;\n    const target = sum / 2;\n    const dp = new Array(target + 1).fill(false);\n    dp[0] = true;\n    for (const x of nums)\n        for (let j = target; j >= x; j--)\n            dp[j] = dp[j] || dp[j - x];\n    return dp[target];\n};` },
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
      { language: "javascript", code: `var longestValidParentheses = function(s) {\n    const st = [-1];\n    let ans = 0;\n    for (let i = 0; i < s.length; i++) {\n        if (s[i] === '(') st.push(i);\n        else {\n            st.pop();\n            if (st.length === 0) st.push(i);\n            else ans = Math.max(ans, i - st[st.length - 1]);\n        }\n    }\n    return ans;\n};` },
      { language: "go", code: `func longestValidParentheses(s string) int {\n    st := []int{-1}\n    ans := 0\n    for i := 0; i < len(s); i++ {\n        if s[i] == '(' {\n            st = append(st, i)\n        } else {\n            st = st[:len(st)-1]\n            if len(st) == 0 {\n                st = append(st, i)\n            } else if i-st[len(st)-1] > ans {\n                ans = i - st[len(st)-1]\n            }\n        }\n    }\n    return ans\n}` },
    ],
  },
  // ============ 多维动态规划 ============
  {
    id: 62,
    title: "不同路径",
    titleEn: "Unique Paths",
    slug: "unique-paths",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/unique-paths/",
    description: `一个机器人位于 m x n 网格的左上角，每一步只能向下或向右移动。问机器人到达右下角共有多少条不同的路径？`,
    approachOneLiner: "二维 DP：dp[i][j] = dp[i-1][j] + dp[i][j-1]。",
    approach: `状态：\`dp[i][j]\` 表示到达 (i,j) 的路径数；
- 第一行第一列均为 1；
- 转移：\`dp[i][j] = dp[i-1][j] + dp[i][j-1]\`；
- 可滚动数组优化为 O(n)。`,
    complexity: { time: "O(mn)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int uniquePaths(int m, int n) {\n        int[] dp = new int[n];\n        Arrays.fill(dp, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                dp[j] += dp[j-1];\n        return dp[n-1];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def uniquePaths(self, m, n):\n        dp = [1] * n\n        for i in range(1, m):\n            for j in range(1, n):\n                dp[j] += dp[j-1]\n        return dp[-1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<int> dp(n, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                dp[j] += dp[j-1];\n        return dp[n-1];\n    }\n};` },
      { language: "javascript", code: `var uniquePaths = function(m, n) {\n    const dp = new Array(n).fill(1);\n    for (let i = 1; i < m; i++)\n        for (let j = 1; j < n; j++)\n            dp[j] += dp[j-1];\n    return dp[n-1];\n};` },
      { language: "go", code: `func uniquePaths(m int, n int) int {\n    dp := make([]int, n)\n    for i := range dp { dp[i] = 1 }\n    for i := 1; i < m; i++ {\n        for j := 1; j < n; j++ { dp[j] += dp[j-1] }\n    }\n    return dp[n-1]\n}` },
    ],
  },
  {
    id: 64,
    title: "最小路径和",
    titleEn: "Minimum Path Sum",
    slug: "minimum-path-sum",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/minimum-path-sum/",
    description: `给定一个包含非负整数的 m x n 网格 \`grid\`，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。每次只能向下或向右移动一步。`,
    approachOneLiner: "二维 DP：dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])。",
    approach: `直接在原网格上做 in-place DP：
- 第一行只能从左过来累加；
- 第一列只能从上过来累加；
- 其余 \`grid[i][j] += min(grid[i-1][j], grid[i][j-1])\`；
- 答案为右下角。`,
    complexity: { time: "O(mn)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int minPathSum(int[][] grid) {\n        int m = grid.length, n = grid[0].length;\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++) {\n                if (i == 0 && j == 0) continue;\n                else if (i == 0) grid[i][j] += grid[i][j-1];\n                else if (j == 0) grid[i][j] += grid[i-1][j];\n                else grid[i][j] += Math.min(grid[i-1][j], grid[i][j-1]);\n            }\n        return grid[m-1][n-1];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def minPathSum(self, grid):\n        m, n = len(grid), len(grid[0])\n        for i in range(m):\n            for j in range(n):\n                if i == 0 and j == 0: continue\n                elif i == 0: grid[i][j] += grid[i][j-1]\n                elif j == 0: grid[i][j] += grid[i-1][j]\n                else: grid[i][j] += min(grid[i-1][j], grid[i][j-1])\n        return grid[m-1][n-1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++) {\n                if (i == 0 && j == 0) continue;\n                else if (i == 0) grid[i][j] += grid[i][j-1];\n                else if (j == 0) grid[i][j] += grid[i-1][j];\n                else grid[i][j] += min(grid[i-1][j], grid[i][j-1]);\n            }\n        return grid[m-1][n-1];\n    }\n};` },
      { language: "javascript", code: `var minPathSum = function(grid) {\n    const m = grid.length, n = grid[0].length;\n    for (let i = 0; i < m; i++)\n        for (let j = 0; j < n; j++) {\n            if (i === 0 && j === 0) continue;\n            else if (i === 0) grid[i][j] += grid[i][j-1];\n            else if (j === 0) grid[i][j] += grid[i-1][j];\n            else grid[i][j] += Math.min(grid[i-1][j], grid[i][j-1]);\n        }\n    return grid[m-1][n-1];\n};` },
      { language: "go", code: `func minPathSum(grid [][]int) int {\n    m, n := len(grid), len(grid[0])\n    for i := 0; i < m; i++ {\n        for j := 0; j < n; j++ {\n            if i == 0 && j == 0 { continue }\n            if i == 0 { grid[i][j] += grid[i][j-1] } else if j == 0 { grid[i][j] += grid[i-1][j] } else {\n                a := grid[i-1][j]; if grid[i][j-1] < a { a = grid[i][j-1] }\n                grid[i][j] += a\n            }\n        }\n    }\n    return grid[m-1][n-1]\n}` },
    ],
  },
  {
    id: 5,
    title: "最长回文子串",
    titleEn: "Longest Palindromic Substring",
    slug: "longest-palindromic-substring",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-palindromic-substring/",
    description: `给你一个字符串 \`s\`，找到 s 中最长的回文子串。`,
    approachOneLiner: "中心扩展：以每个位置为中心向两侧扩展。",
    approach: `每个回文中心可能是单字符或两个相邻字符：
- 遍历 i ∈ [0, n)，分别按 (i, i) 和 (i, i+1) 扩展；
- 扩展时记录最长回文的起点与长度；
- 返回对应子串。`,
    complexity: { time: "O(n^2)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public String longestPalindrome(String s) {\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substring(start, end + 1);\n    }\n    int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def longestPalindrome(self, s):\n        def expand(l, r):\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                l -= 1; r += 1\n            return l + 1, r - 1\n        start, end = 0, 0\n        for i in range(len(s)):\n            for l, r in (expand(i, i), expand(i, i + 1)):\n                if r - l > end - start:\n                    start, end = l, r\n        return s[start:end+1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        int start = 0, end = 0;\n        auto expand = [&](int l, int r) {\n            while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { l--; r++; }\n            return r - l - 1;\n        };\n        for (int i = 0; i < (int)s.size(); i++) {\n            int len = max(expand(i, i), expand(i, i + 1));\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substr(start, end - start + 1);\n    }\n};` },
      { language: "javascript", code: `var longestPalindrome = function(s) {\n    let start = 0, end = 0;\n    const expand = (l, r) => {\n        while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n        return r - l - 1;\n    };\n    for (let i = 0; i < s.length; i++) {\n        const len = Math.max(expand(i, i), expand(i, i + 1));\n        if (len > end - start) {\n            start = i - ((len - 1) >> 1);\n            end = i + (len >> 1);\n        }\n    }\n    return s.substring(start, end + 1);\n};` },
      { language: "go", code: `func longestPalindrome(s string) string {\n    start, end := 0, 0\n    expand := func(l, r int) int {\n        for l >= 0 && r < len(s) && s[l] == s[r] { l--; r++ }\n        return r - l - 1\n    }\n    for i := 0; i < len(s); i++ {\n        a, b := expand(i, i), expand(i, i+1)\n        ln := a; if b > ln { ln = b }\n        if ln > end-start {\n            start = i - (ln-1)/2\n            end = i + ln/2\n        }\n    }\n    return s[start : end+1]\n}` },
    ],
  },
  {
    id: 1143,
    title: "最长公共子序列",
    titleEn: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-common-subsequence/",
    description: `给定两个字符串 \`text1\` 和 \`text2\`，返回它们的最长公共子序列的长度。如果不存在公共子序列，返回 0。`,
    approachOneLiner: "二维 DP：相等取左上+1，否则取上、左较大值。",
    approach: `状态：\`dp[i][j]\` 表示 text1[0..i)、text2[0..j) 的 LCS；
- 若 text1[i-1] == text2[j-1]：\`dp[i][j] = dp[i-1][j-1] + 1\`；
- 否则：\`dp[i][j] = max(dp[i-1][j], dp[i][j-1])\`。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int longestCommonSubsequence(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);\n        return dp[m][n];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def longestCommonSubsequence(self, a, b):\n        m, n = len(a), len(b)\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                dp[i][j] = dp[i-1][j-1] + 1 if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])\n        return dp[m][n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int longestCommonSubsequence(string a, string b) {\n        int m = a.size(), n = b.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a[i-1] == b[j-1] ? dp[i-1][j-1] + 1 : max(dp[i-1][j], dp[i][j-1]);\n        return dp[m][n];\n    }\n};` },
      { language: "javascript", code: `var longestCommonSubsequence = function(a, b) {\n    const m = a.length, n = b.length;\n    const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));\n    for (let i = 1; i <= m; i++)\n        for (let j = 1; j <= n; j++)\n            dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);\n    return dp[m][n];\n};` },
      { language: "go", code: `func longestCommonSubsequence(a string, b string) int {\n    m, n := len(a), len(b)\n    dp := make([][]int, m+1)\n    for i := range dp { dp[i] = make([]int, n+1) }\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if a[i-1] == b[j-1] {\n                dp[i][j] = dp[i-1][j-1] + 1\n            } else {\n                if dp[i-1][j] > dp[i][j-1] { dp[i][j] = dp[i-1][j] } else { dp[i][j] = dp[i][j-1] }\n            }\n        }\n    }\n    return dp[m][n]\n}` },
    ],
  },
  {
    id: 72,
    title: "编辑距离",
    titleEn: "Edit Distance",
    slug: "edit-distance",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/edit-distance/",
    description: `给你两个单词 \`word1\` 和 \`word2\`，请返回将 word1 转换成 word2 所使用的最少操作数。可以对一个单词进行如下操作：插入、删除、替换。`,
    approachOneLiner: "二维 DP：相等继承左上，否则取插入/删除/替换最小值 + 1。",
    approach: `状态：\`dp[i][j]\` 表示 word1[0..i) 转换为 word2[0..j) 的最少步数；
- 边界：\`dp[i][0] = i\`，\`dp[0][j] = j\`；
- 转移：相等时 \`dp[i][j] = dp[i-1][j-1]\`；不等时 \`dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\`。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                if (a.charAt(i-1) == b.charAt(j-1)) dp[i][j] = dp[i-1][j-1];\n                else dp[i][j] = 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));\n        return dp[m][n];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def minDistance(self, a, b):\n        m, n = len(a), len(b)\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        for i in range(m + 1): dp[i][0] = i\n        for j in range(n + 1): dp[0][j] = j\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]\n                else: dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])\n        return dp[m][n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int minDistance(string a, string b) {\n        int m = a.size(), n = b.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                if (a[i-1] == b[j-1]) dp[i][j] = dp[i-1][j-1];\n                else dp[i][j] = 1 + min({dp[i-1][j-1], dp[i-1][j], dp[i][j-1]});\n        return dp[m][n];\n    }\n};` },
      { language: "javascript", code: `var minDistance = function(a, b) {\n    const m = a.length, n = b.length;\n    const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));\n    for (let i = 0; i <= m; i++) dp[i][0] = i;\n    for (let j = 0; j <= n; j++) dp[0][j] = j;\n    for (let i = 1; i <= m; i++)\n        for (let j = 1; j <= n; j++)\n            if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1];\n            else dp[i][j] = 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);\n    return dp[m][n];\n};` },
      { language: "go", code: `func minDistance(a string, b string) int {\n    m, n := len(a), len(b)\n    dp := make([][]int, m+1)\n    for i := range dp { dp[i] = make([]int, n+1) }\n    for i := 0; i <= m; i++ { dp[i][0] = i }\n    for j := 0; j <= n; j++ { dp[0][j] = j }\n    min3 := func(x, y, z int) int { m := x; if y < m { m = y }; if z < m { m = z }; return m }\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if a[i-1] == b[j-1] { dp[i][j] = dp[i-1][j-1] } else { dp[i][j] = 1 + min3(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]) }\n        }\n    }\n    return dp[m][n]\n}` },
    ],
  },
  // ============ 技巧 ============
  {
    id: 136,
    title: "只出现一次的数字",
    titleEn: "Single Number",
    slug: "single-number",
    difficulty: "easy",
    category: "tech",
    leetcodeUrl: "https://leetcode.cn/problems/single-number/",
    description: `给你一个非空整数数组 \`nums\`，除了某个元素只出现一次以外，其余每个元素均出现两次。找出那个只出现了一次的元素。要求 O(n) 时间、O(1) 空间。`,
    approachOneLiner: "全部异或，相同元素相互抵消。",
    approach: `异或性质：\`a ^ a = 0\`、\`a ^ 0 = a\`、满足交换律和结合律：
- 把所有元素异或在一起，成对的元素抵消；
- 最终剩下只出现一次的元素。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int singleNumber(int[] nums) {\n        int x = 0;\n        for (int v : nums) x ^= v;\n        return x;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def singleNumber(self, nums):\n        x = 0\n        for v in nums: x ^= v\n        return x` },
      { language: "cpp", code: `class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int x = 0;\n        for (int v : nums) x ^= v;\n        return x;\n    }\n};` },
      { language: "javascript", code: `var singleNumber = function(nums) {\n    let x = 0;\n    for (const v of nums) x ^= v;\n    return x;\n};` },
      { language: "go", code: `func singleNumber(nums []int) int {\n    x := 0\n    for _, v := range nums { x ^= v }\n    return x\n}` },
    ],
  },
  {
    id: 169,
    title: "多数元素",
    titleEn: "Majority Element",
    slug: "majority-element",
    difficulty: "easy",
    category: "tech",
    leetcodeUrl: "https://leetcode.cn/problems/majority-element/",
    description: `给定一个大小为 n 的数组 \`nums\`，返回其中的多数元素。多数元素是指在数组中出现次数大于 ⌊n/2⌋ 的元素。`,
    approachOneLiner: "Boyer-Moore 投票：候选与计数随匹配/失配同步变化。",
    approach: `维护候选 \`cand\` 与计数 \`cnt\`：
- 计数为 0 时把当前数设为候选；
- 当前数等于候选时 cnt++，否则 cnt--；
- 多数元素必能撑到最后成为候选。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int majorityElement(int[] nums) {\n        int cand = 0, cnt = 0;\n        for (int v : nums) {\n            if (cnt == 0) cand = v;\n            cnt += (v == cand) ? 1 : -1;\n        }\n        return cand;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def majorityElement(self, nums):\n        cand, cnt = 0, 0\n        for v in nums:\n            if cnt == 0: cand = v\n            cnt += 1 if v == cand else -1\n        return cand` },
      { language: "cpp", code: `class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int cand = 0, cnt = 0;\n        for (int v : nums) {\n            if (cnt == 0) cand = v;\n            cnt += (v == cand) ? 1 : -1;\n        }\n        return cand;\n    }\n};` },
      { language: "javascript", code: `var majorityElement = function(nums) {\n    let cand = 0, cnt = 0;\n    for (const v of nums) {\n        if (cnt === 0) cand = v;\n        cnt += v === cand ? 1 : -1;\n    }\n    return cand;\n};` },
      { language: "go", code: `func majorityElement(nums []int) int {\n    cand, cnt := 0, 0\n    for _, v := range nums {\n        if cnt == 0 { cand = v }\n        if v == cand { cnt++ } else { cnt-- }\n    }\n    return cand\n}` },
    ],
  },
  {
    id: 75,
    title: "颜色分类",
    titleEn: "Sort Colors",
    slug: "sort-colors",
    difficulty: "medium",
    category: "tech",
    leetcodeUrl: "https://leetcode.cn/problems/sort-colors/",
    description: `给定一个包含红、白、蓝三种颜色（用 0、1、2 表示）的数组 \`nums\`，原地对它们进行排序，使得相同颜色的元素相邻，并按红、白、蓝顺序排列。`,
    approachOneLiner: "三指针：lo 维护 0 区右端，hi 维护 2 区左端，i 扫描中间。",
    approach: `荷兰国旗问题：
- \`lo\` 指向下一个 0 应放位置，\`hi\` 指向下一个 2 应放位置；
- 当 \`nums[i] == 0\`：与 lo 交换，i++、lo++；
- 当 \`nums[i] == 2\`：与 hi 交换，hi--（i 不动，需要再判断换来的元素）；
- 当 \`nums[i] == 1\`：i++。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void sortColors(int[] nums) {\n        int lo = 0, hi = nums.length - 1, i = 0;\n        while (i <= hi) {\n            if (nums[i] == 0) { int t = nums[i]; nums[i] = nums[lo]; nums[lo] = t; lo++; i++; }\n            else if (nums[i] == 2) { int t = nums[i]; nums[i] = nums[hi]; nums[hi] = t; hi--; }\n            else i++;\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def sortColors(self, nums):\n        lo, hi, i = 0, len(nums) - 1, 0\n        while i <= hi:\n            if nums[i] == 0:\n                nums[i], nums[lo] = nums[lo], nums[i]; lo += 1; i += 1\n            elif nums[i] == 2:\n                nums[i], nums[hi] = nums[hi], nums[i]; hi -= 1\n            else: i += 1` },
      { language: "cpp", code: `class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int lo = 0, hi = nums.size() - 1, i = 0;\n        while (i <= hi) {\n            if (nums[i] == 0) { swap(nums[i], nums[lo]); lo++; i++; }\n            else if (nums[i] == 2) { swap(nums[i], nums[hi]); hi--; }\n            else i++;\n        }\n    }\n};` },
      { language: "javascript", code: `var sortColors = function(nums) {\n    let lo = 0, hi = nums.length - 1, i = 0;\n    while (i <= hi) {\n        if (nums[i] === 0) { [nums[i], nums[lo]] = [nums[lo], nums[i]]; lo++; i++; }\n        else if (nums[i] === 2) { [nums[i], nums[hi]] = [nums[hi], nums[i]]; hi--; }\n        else i++;\n    }\n};` },
      { language: "go", code: `func sortColors(nums []int) {\n    lo, hi, i := 0, len(nums)-1, 0\n    for i <= hi {\n        if nums[i] == 0 { nums[i], nums[lo] = nums[lo], nums[i]; lo++; i++ } else if nums[i] == 2 { nums[i], nums[hi] = nums[hi], nums[i]; hi-- } else { i++ }\n    }\n}` },
    ],
  },
  {
    id: 31,
    title: "下一个排列",
    titleEn: "Next Permutation",
    slug: "next-permutation",
    difficulty: "medium",
    category: "tech",
    leetcodeUrl: "https://leetcode.cn/problems/next-permutation/",
    description: `整数数组的 下一个排列 是指其整数的下一个字典序更大的排列。如果不存在这样的下一个排列，则将数组重新排列为其字典序最小的排列。必须 原地 修改，只允许使用额外常数空间。`,
    approachOneLiner: "找右侧第一个降序处，交换并反转后缀。",
    approach: `三步：
1. 从右往左找第一个 \`nums[i] < nums[i+1]\` 的位置 i；
2. 若找到，从右往左找第一个 \`nums[j] > nums[i]\`，交换 i 与 j；
3. 反转 i+1 到末尾即可（即把降序变为升序）。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public void nextPermutation(int[] nums) {\n        int n = nums.length, i = n - 2;\n        while (i >= 0 && nums[i] >= nums[i+1]) i--;\n        if (i >= 0) {\n            int j = n - 1;\n            while (nums[j] <= nums[i]) j--;\n            int t = nums[i]; nums[i] = nums[j]; nums[j] = t;\n        }\n        for (int l = i + 1, r = n - 1; l < r; l++, r--) {\n            int t = nums[l]; nums[l] = nums[r]; nums[r] = t;\n        }\n    }\n}` },
      { language: "python", code: `class Solution:\n    def nextPermutation(self, nums):\n        n = len(nums)\n        i = n - 2\n        while i >= 0 and nums[i] >= nums[i+1]: i -= 1\n        if i >= 0:\n            j = n - 1\n            while nums[j] <= nums[i]: j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        nums[i+1:] = reversed(nums[i+1:])` },
      { language: "cpp", code: `class Solution {\npublic:\n    void nextPermutation(vector<int>& nums) {\n        int n = nums.size(), i = n - 2;\n        while (i >= 0 && nums[i] >= nums[i+1]) i--;\n        if (i >= 0) {\n            int j = n - 1;\n            while (nums[j] <= nums[i]) j--;\n            swap(nums[i], nums[j]);\n        }\n        reverse(nums.begin() + i + 1, nums.end());\n    }\n};` },
      { language: "javascript", code: `var nextPermutation = function(nums) {\n    const n = nums.length;\n    let i = n - 2;\n    while (i >= 0 && nums[i] >= nums[i+1]) i--;\n    if (i >= 0) {\n        let j = n - 1;\n        while (nums[j] <= nums[i]) j--;\n        [nums[i], nums[j]] = [nums[j], nums[i]];\n    }\n    let l = i + 1, r = n - 1;\n    while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }\n};` },
      { language: "go", code: `func nextPermutation(nums []int) {\n    n := len(nums)\n    i := n - 2\n    for i >= 0 && nums[i] >= nums[i+1] { i-- }\n    if i >= 0 {\n        j := n - 1\n        for nums[j] <= nums[i] { j-- }\n        nums[i], nums[j] = nums[j], nums[i]\n    }\n    for l, r := i+1, n-1; l < r; l, r = l+1, r-1 { nums[l], nums[r] = nums[r], nums[l] }\n}` },
    ],
  },
  {
    id: 287,
    title: "寻找重复数",
    titleEn: "Find the Duplicate Number",
    slug: "find-the-duplicate-number",
    difficulty: "medium",
    category: "tech",
    leetcodeUrl: "https://leetcode.cn/problems/find-the-duplicate-number/",
    description: `给定一个包含 n + 1 个整数的数组 \`nums\`，其中每个整数都在 [1, n] 范围内（含两端）。证明至少存在一个重复的整数。要求不能修改原数组、O(1) 空间。`,
    approachOneLiner: "Floyd 判圈：把数组看成链表，慢快指针定位环入口。",
    approach: `把 \`i -> nums[i]\` 视为单向链表：因有重复，必存在环。
- slow 每步走 1，fast 每步走 2，直到相遇；
- 让 slow 回到起点，slow 与 fast 每步各走 1，再次相遇即为环入口（即重复数字）。`,
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int findDuplicate(int[] nums) {\n        int slow = nums[0], fast = nums[0];\n        do {\n            slow = nums[slow];\n            fast = nums[nums[fast]];\n        } while (slow != fast);\n        slow = nums[0];\n        while (slow != fast) {\n            slow = nums[slow];\n            fast = nums[fast];\n        }\n        return slow;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def findDuplicate(self, nums):\n        slow = fast = nums[0]\n        while True:\n            slow = nums[slow]\n            fast = nums[nums[fast]]\n            if slow == fast: break\n        slow = nums[0]\n        while slow != fast:\n            slow = nums[slow]\n            fast = nums[fast]\n        return slow` },
      { language: "cpp", code: `class Solution {\npublic:\n    int findDuplicate(vector<int>& nums) {\n        int slow = nums[0], fast = nums[0];\n        do {\n            slow = nums[slow];\n            fast = nums[nums[fast]];\n        } while (slow != fast);\n        slow = nums[0];\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n};` },
      { language: "javascript", code: `var findDuplicate = function(nums) {\n    let slow = nums[0], fast = nums[0];\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow !== fast);\n    slow = nums[0];\n    while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }\n    return slow;\n};` },
      { language: "go", code: `func findDuplicate(nums []int) int {\n    slow, fast := nums[0], nums[0]\n    for {\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast { break }\n    }\n    slow = nums[0]\n    for slow != fast { slow = nums[slow]; fast = nums[fast] }\n    return slow\n}` },
    ],
  },
];

export const detailedProblemIds = new Set(problems.map((p) => p.id));
