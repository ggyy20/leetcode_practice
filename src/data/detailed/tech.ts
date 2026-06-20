import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const singleNumber = function(nums) {\n    let x = 0;\n    for (const v of nums) x ^= v;\n    return x;\n};` },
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
      { language: "javascript", code: `const majorityElement = function(nums) {\n    let cand = 0, cnt = 0;\n    for (const v of nums) {\n        if (cnt === 0) cand = v;\n        cnt += v === cand ? 1 : -1;\n    }\n    return cand;\n};` },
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
      { language: "javascript", code: `const sortColors = function(nums) {\n    let lo = 0, hi = nums.length - 1, i = 0;\n    while (i <= hi) {\n        if (nums[i] === 0) { [nums[i], nums[lo]] = [nums[lo], nums[i]]; lo++; i++; }\n        else if (nums[i] === 2) { [nums[i], nums[hi]] = [nums[hi], nums[i]]; hi--; }\n        else i++;\n    }\n};` },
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
      { language: "javascript", code: `const nextPermutation = function(nums) {\n    const n = nums.length;\n    let i = n - 2;\n    while (i >= 0 && nums[i] >= nums[i+1]) i--;\n    if (i >= 0) {\n        let j = n - 1;\n        while (nums[j] <= nums[i]) j--;\n        [nums[i], nums[j]] = [nums[j], nums[i]];\n    }\n    let l = i + 1, r = n - 1;\n    while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }\n};` },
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
      { language: "javascript", code: `const findDuplicate = function(nums) {\n    let slow = nums[0], fast = nums[0];\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow !== fast);\n    slow = nums[0];\n    while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }\n    return slow;\n};` },
      { language: "go", code: `func findDuplicate(nums []int) int {\n    slow, fast := nums[0], nums[0]\n    for {\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast { break }\n    }\n    slow = nums[0]\n    for slow != fast { slow = nums[slow]; fast = nums[fast] }\n    return slow\n}` },
    ],
  },
];

