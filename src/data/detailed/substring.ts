import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const subarraySum = function(nums, k) {\n    const cnt = new Map([[0, 1]]);\n    let s = 0, ans = 0;\n    for (const x of nums) {\n        s += x;\n        ans += cnt.get(s - k) ?? 0;\n        cnt.set(s, (cnt.get(s) ?? 0) + 1);\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `const minWindow = function(s, t) {\n    const need = new Map(), have = new Map();\n    for (const c of t) need.set(c, (need.get(c) ?? 0) + 1);\n    let valid = 0, l = 0, best = Infinity, start = 0;\n    for (let r = 0; r < s.length; r++) {\n        const c = s[r];\n        if (need.has(c)) {\n            have.set(c, (have.get(c) ?? 0) + 1);\n            if (have.get(c) === need.get(c)) valid++;\n        }\n        while (valid === need.size) {\n            if (r - l + 1 < best) { best = r - l + 1; start = l; }\n            const d = s[l++];\n            if (need.has(d)) {\n                if (have.get(d) === need.get(d)) valid--;\n                have.set(d, have.get(d) - 1);\n            }\n        }\n    }\n    return best === Infinity ? "" : s.substr(start, best);\n};` },
      { language: "go", code: `func minWindow(s string, t string) string {\n    need := map[byte]int{}\n    have := map[byte]int{}\n    for i := 0; i < len(t); i++ { need[t[i]]++ }\n    valid, l := 0, 0\n    best, start := math.MaxInt32, 0\n    for r := 0; r < len(s); r++ {\n        c := s[r]\n        if _, ok := need[c]; ok {\n            have[c]++\n            if have[c] == need[c] { valid++ }\n        }\n        for valid == len(need) {\n            if r-l+1 < best { best = r-l+1; start = l }\n            d := s[l]; l++\n            if _, ok := need[d]; ok {\n                if have[d] == need[d] { valid-- }\n                have[d]--\n            }\n        }\n    }\n    if best == math.MaxInt32 { return "" }\n    return s[start : start+best]\n}` },
    ],
  },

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
      { language: "javascript", code: `const maxSlidingWindow = function(nums, k) {\n    const dq = [], ans = [];\n    for (let i = 0; i < nums.length; i++) {\n        while (dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();\n        dq.push(i);\n        if (dq[0] <= i - k) dq.shift();\n        if (i >= k - 1) ans.push(nums[dq[0]]);\n    }\n    return ans;\n};` },
      { language: "go", code: `func maxSlidingWindow(nums []int, k int) []int {\n    dq, ans := []int{}, []int{}\n    for i, x := range nums {\n        for len(dq) > 0 && nums[dq[len(dq)-1]] < x { dq = dq[:len(dq)-1] }\n        dq = append(dq, i)\n        if dq[0] <= i-k { dq = dq[1:] }\n        if i >= k-1 { ans = append(ans, nums[dq[0]]) }\n    }\n    return ans\n}` },
    ],
  },

];

