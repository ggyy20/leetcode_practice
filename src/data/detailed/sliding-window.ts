import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const lengthOfLongestSubstring = function(s) {\n    const last = new Map();\n    let l = 0, best = 0;\n    for (let r = 0; r < s.length; r++) {\n        if (last.has(s[r])) l = Math.max(l, last.get(s[r]) + 1);\n        last.set(s[r], r);\n        best = Math.max(best, r - l + 1);\n    }\n    return best;\n};` },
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
      { language: "javascript", code: `const findAnagrams = function(s, p) {\n    const ans = [], k = p.length;\n    if (s.length < k) return ans;\n    const cp = new Array(26).fill(0), cs = new Array(26).fill(0);\n    for (const c of p) cp[c.charCodeAt(0) - 97]++;\n    const eq = () => cp.every((v, i) => v === cs[i]);\n    for (let i = 0; i < s.length; i++) {\n        cs[s.charCodeAt(i) - 97]++;\n        if (i >= k) cs[s.charCodeAt(i - k) - 97]--;\n        if (i >= k - 1 && eq()) ans.push(i - k + 1);\n    }\n    return ans;\n};` },
      { language: "go", code: `func findAnagrams(s string, p string) []int {\n    var ans []int\n    k := len(p)\n    if len(s) < k { return ans }\n    var cp, cs [26]int\n    for i := 0; i < k; i++ { cp[p[i]-'a']++ }\n    for i := 0; i < len(s); i++ {\n        cs[s[i]-'a']++\n        if i >= k { cs[s[i-k]-'a']-- }\n        if i >= k-1 && cs == cp { ans = append(ans, i-k+1) }\n    }\n    return ans\n}` },
    ],
  },

];

