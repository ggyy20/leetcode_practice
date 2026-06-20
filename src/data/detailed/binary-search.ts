import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const searchInsert = function(nums, target) {\n    let l = 0, r = nums.length;\n    while (l < r) {\n        const m = (l + r) >> 1;\n        if (nums[m] >= target) r = m;\n        else l = m + 1;\n    }\n    return l;\n};` },
      { language: "go", code: `func searchInsert(nums []int, target int) int {\n    l, r := 0, len(nums)\n    for l < r {\n        m := l + (r - l) / 2\n        if nums[m] >= target { r = m } else { l = m + 1 }\n    }\n    return l\n}` },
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
      { language: "javascript", code: `const searchMatrix = function(matrix, target) {\n    const m = matrix.length, n = matrix[0].length;\n    let l = 0, r = m * n - 1;\n    while (l <= r) {\n        const k = (l + r) >> 1;\n        const v = matrix[Math.floor(k / n)][k % n];\n        if (v === target) return true;\n        if (v < target) l = k + 1; else r = k - 1;\n    }\n    return false;\n};` },
      { language: "go", code: `func searchMatrix(matrix [][]int, target int) bool {\n    m, n := len(matrix), len(matrix[0])\n    l, r := 0, m*n-1\n    for l <= r {\n        k := l + (r - l) / 2\n        v := matrix[k/n][k%n]\n        if v == target { return true }\n        if v < target { l = k + 1 } else { r = k - 1 }\n    }\n    return false\n}` },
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
      { language: "javascript", code: `const searchRange = function(nums, target) {\n    const lower = x => {\n        let l = 0, r = nums.length;\n        while (l < r) {\n            const m = (l + r) >> 1;\n            if (nums[m] >= x) r = m; else l = m + 1;\n        }\n        return l;\n    };\n    const l = lower(target), r = lower(target + 1) - 1;\n    if (l === nums.length || nums[l] !== target) return [-1, -1];\n    return [l, r];\n};` },
      { language: "go", code: `func searchRange(nums []int, target int) []int {\n    lower := func(x int) int {\n        l, r := 0, len(nums)\n        for l < r {\n            m := l + (r - l) / 2\n            if nums[m] >= x { r = m } else { l = m + 1 }\n        }\n        return l\n    }\n    l := lower(target)\n    r := lower(target+1) - 1\n    if l == len(nums) || nums[l] != target { return []int{-1, -1} }\n    return []int{l, r}\n}` },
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
      { language: "cpp", code: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int l = 0, r = (int)nums.size() - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            if (nums[l] <= nums[m]) {\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else {\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return -1;\n    }\n};` },
      { language: "javascript", code: `const search = function(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const m = (l + r) >> 1;\n        if (nums[m] === target) return m;\n        if (nums[l] <= nums[m]) {\n            if (nums[l] <= target && target < nums[m]) r = m - 1;\n            else l = m + 1;\n        } else {\n            if (nums[m] < target && target <= nums[r]) l = m + 1;\n            else r = m - 1;\n        }\n    }\n    return -1;\n};` },
      { language: "go", code: `func search(nums []int, target int) int {\n    l, r := 0, len(nums)-1\n    for l <= r {\n        m := l + (r - l) / 2\n        if nums[m] == target { return m }\n        if nums[l] <= nums[m] {\n            if nums[l] <= target && target < nums[m] { r = m - 1 } else { l = m + 1 }\n        } else {\n            if nums[m] < target && target <= nums[r] { l = m + 1 } else { r = m - 1 }\n        }\n    }\n    return -1\n}` },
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
      { language: "cpp", code: `class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        int l = 0, r = (int)nums.size() - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] > nums[r]) l = m + 1;\n            else r = m;\n        }\n        return nums[l];\n    }\n};` },
      { language: "javascript", code: `const findMin = function(nums) {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const m = (l + r) >> 1;\n        if (nums[m] > nums[r]) l = m + 1;\n        else r = m;\n    }\n    return nums[l];\n};` },
      { language: "go", code: `func findMin(nums []int) int {\n    l, r := 0, len(nums)-1\n    for l < r {\n        m := l + (r - l) / 2\n        if nums[m] > nums[r] { l = m + 1 } else { r = m }\n    }\n    return nums[l]\n}` },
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
      { language: "java", code: `class Solution {\n    public double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, total = m + n, half = (total + 1) / 2;\n        int l = 0, r = m;\n        while (l <= r) {\n            int i = l + (r - l) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1];\n            int aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1];\n            int bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if (total % 2 == 1) return Math.max(aL, bL);\n                return ((long)Math.max(aL, bL) + (long)Math.min(aR, bR)) / 2.0;\n            } else if (aL > bR) r = i - 1;\n            else l = i + 1;\n        }\n        return 0.0;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def findMedianSortedArrays(self, a, b):\n        if len(a) > len(b): a, b = b, a\n        m, n = len(a), len(b)\n        total, half = m + n, (m + n + 1) // 2\n        l, r = 0, m\n        while l <= r:\n            i = (l + r) // 2\n            j = half - i\n            aL = float('-inf') if i == 0 else a[i-1]\n            aR = float('inf') if i == m else a[i]\n            bL = float('-inf') if j == 0 else b[j-1]\n            bR = float('inf') if j == n else b[j]\n            if aL <= bR and bL <= aR:\n                if total % 2: return max(aL, bL)\n                return (max(aL, bL) + min(aR, bR)) / 2\n            elif aL > bR: r = i - 1\n            else: l = i + 1` },
      { language: "cpp", code: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& a, vector<int>& b) {\n        if (a.size() > b.size()) swap(a, b);\n        int m = a.size(), n = b.size(), total = m + n, half = (total + 1) / 2;\n        int l = 0, r = m;\n        while (l <= r) {\n            int i = l + (r - l) / 2, j = half - i;\n            int aL = i == 0 ? INT_MIN : a[i - 1];\n            int aR = i == m ? INT_MAX : a[i];\n            int bL = j == 0 ? INT_MIN : b[j - 1];\n            int bR = j == n ? INT_MAX : b[j];\n            if (aL <= bR && bL <= aR) {\n                if (total % 2) return max(aL, bL);\n                return ((long long)max(aL, bL) + (long long)min(aR, bR)) / 2.0;\n            } else if (aL > bR) r = i - 1;\n            else l = i + 1;\n        }\n        return 0.0;\n    }\n};` },
      { language: "javascript", code: `const findMedianSortedArrays = function(a, b) {\n    if (a.length > b.length) [a, b] = [b, a];\n    const m = a.length, n = b.length, total = m + n, half = (total + 1) >> 1;\n    let l = 0, r = m;\n    while (l <= r) {\n        const i = (l + r) >> 1, j = half - i;\n        const aL = i === 0 ? -Infinity : a[i - 1];\n        const aR = i === m ? Infinity : a[i];\n        const bL = j === 0 ? -Infinity : b[j - 1];\n        const bR = j === n ? Infinity : b[j];\n        if (aL <= bR && bL <= aR) {\n            if (total % 2) return Math.max(aL, bL);\n            return (Math.max(aL, bL) + Math.min(aR, bR)) / 2;\n        } else if (aL > bR) r = i - 1;\n        else l = i + 1;\n    }\n};` },
      { language: "go", code: `func findMedianSortedArrays(a []int, b []int) float64 {\n    if len(a) > len(b) { a, b = b, a }\n    m, n := len(a), len(b)\n    total, half := m+n, (m+n+1)/2\n    l, r := 0, m\n    const INF = 1 << 60\n    for l <= r {\n        i := l + (r - l) / 2\n        j := half - i\n        aL, aR := -INF, INF\n        bL, bR := -INF, INF\n        if i > 0 { aL = a[i-1] }\n        if i < m { aR = a[i] }\n        if j > 0 { bL = b[j-1] }\n        if j < n { bR = b[j] }\n        if aL <= bR && bL <= aR {\n            mx := aL; if bL > mx { mx = bL }\n            if total%2 == 1 { return float64(mx) }\n            mn := aR; if bR < mn { mn = bR }\n            return (float64(mx) + float64(mn)) / 2\n        } else if aL > bR { r = i - 1 } else { l = i + 1 }\n    }\n    return 0\n}` },
    ],
  },
];


