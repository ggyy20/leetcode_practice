import type { Problem } from "../types";

export const problems: Problem[] = [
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
        code: `const twoSum = function(nums, target) {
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
        code: `const groupAnagrams = function(strs) {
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
        code: `const longestConsecutive = function(nums) {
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

];

