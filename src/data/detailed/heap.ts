import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `class MinHeap {\n    constructor() { this.a = []; }\n    size() { return this.a.length; }\n    peek() { return this.a[0]; }\n    push(x) {\n        this.a.push(x);\n        let i = this.a.length - 1;\n        while (i > 0) {\n            const p = (i - 1) >> 1;\n            if (this.a[i] < this.a[p]) { [this.a[i], this.a[p]] = [this.a[p], this.a[i]]; i = p; }\n            else break;\n        }\n    }\n    pop() {\n        const top = this.a[0], last = this.a.pop();\n        if (this.a.length) {\n            this.a[0] = last;\n            let i = 0, n = this.a.length;\n            while (true) {\n                let l = i * 2 + 1, r = l + 1, b = i;\n                if (l < n && this.a[l] < this.a[b]) b = l;\n                if (r < n && this.a[r] < this.a[b]) b = r;\n                if (b === i) break;\n                [this.a[i], this.a[b]] = [this.a[b], this.a[i]]; i = b;\n            }\n        }\n        return top;\n    }\n}\nconst findKthLargest = function(nums, k) {\n    const pq = new MinHeap();\n    for (const x of nums) {\n        pq.push(x);\n        if (pq.size() > k) pq.pop();\n    }\n    return pq.peek();\n};` },
      { language: "go", code: `import "container/heap"\ntype minHeap []int\nfunc (h minHeap) Len() int { return len(h) }\nfunc (h minHeap) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h minHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *minHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *minHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\nfunc findKthLargest(nums []int, k int) int {\n    h := &minHeap{}\n    for _, x := range nums {\n        heap.Push(h, x)\n        if h.Len() > k { heap.Pop(h) }\n    }\n    return (*h)[0]\n}` },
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
      { language: "java", code: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> cnt = new HashMap<>();\n        for (int x : nums) cnt.merge(x, 1, Integer::sum);\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);\n        for (let e : cnt.entrySet()) {\n            pq.offer(new int[]{e.getKey(), e.getValue()});\n            if (pq.size() > k) pq.poll();\n        }\n        int[] ans = new int[k];\n        for (int i = 0; i < k; i++) ans[i] = pq.poll()[0];\n        return ans;\n    }\n}` },
      { language: "python", code: `from collections import Counter\nimport heapq\nclass Solution:\n    def topKFrequent(self, nums, k):\n        cnt = Counter(nums)\n        return [x for x, _ in heapq.nlargest(k, cnt.items(), key=lambda p: p[1])]` },
      { language: "cpp", code: `class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        unordered_map<int, int> cnt;\n        for (int x : nums) cnt[x]++;\n        auto cmp = [](const pair<int,int>& a, const pair<int,int>& b) { return a.second > b.second; };\n        priority_queue<pair<int,int>, vector<pair<int,int>>, decltype(cmp)> pq(cmp);\n        for (auto& e : cnt) {\n            pq.push(e);\n            if ((int)pq.size() > k) pq.pop();\n        }\n        vector<int> ans;\n        while (!pq.empty()) { ans.push_back(pq.top().first); pq.pop(); }\n        return ans;\n    }\n};` },
      { language: "javascript", code: `class MinHeap {\n    constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n    size() { return this.a.length; }\n    push(x) {\n        this.a.push(x);\n        let i = this.a.length - 1;\n        while (i > 0) {\n            const p = (i - 1) >> 1;\n            if (this.cmp(this.a[i], this.a[p]) < 0) { [this.a[i], this.a[p]] = [this.a[p], this.a[i]]; i = p; }\n            else break;\n        }\n    }\n    pop() {\n        const top = this.a[0], last = this.a.pop();\n        if (this.a.length) {\n            this.a[0] = last;\n            let i = 0, n = this.a.length;\n            while (true) {\n                let l = i * 2 + 1, r = l + 1, b = i;\n                if (l < n && this.cmp(this.a[l], this.a[b]) < 0) b = l;\n                if (r < n && this.cmp(this.a[r], this.a[b]) < 0) b = r;\n                if (b === i) break;\n                [this.a[i], this.a[b]] = [this.a[b], this.a[i]]; i = b;\n            }\n        }\n        return top;\n    }\n}\nconst topKFrequent = function(nums, k) {\n    const cnt = new Map();\n    for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);\n    const pq = new MinHeap((a, b) => a[1] - b[1]);\n    for (const e of cnt) {\n        pq.push(e);\n        if (pq.size() > k) pq.pop();\n    }\n    const ans = [];\n    while (pq.size()) ans.push(pq.pop()[0]);\n    return ans;\n};` },
      { language: "go", code: `import "container/heap"\ntype freqPair struct { v, c int }\ntype minFreqHeap []freqPair\nfunc (h minFreqHeap) Len() int { return len(h) }\nfunc (h minFreqHeap) Less(i, j int) bool { return h[i].c < h[j].c }\nfunc (h minFreqHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *minFreqHeap) Push(x any) { *h = append(*h, x.(freqPair)) }\nfunc (h *minFreqHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\nfunc topKFrequent(nums []int, k int) []int {\n    cnt := map[int]int{}\n    for _, x := range nums { cnt[x]++ }\n    h := &minFreqHeap{}\n    for v, c := range cnt {\n        heap.Push(h, freqPair{v, c})\n        if h.Len() > k { heap.Pop(h) }\n    }\n    ans := make([]int, h.Len())\n    for i := h.Len() - 1; i >= 0; i-- {\n        ans[i] = heap.Pop(h).(freqPair).v\n    }\n    return ans\n}` },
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
      { language: "javascript", code: `class Heap {\n    constructor(cmp) { this.a = []; this.cmp = cmp; }\n    size() { return this.a.length; }\n    peek() { return this.a[0]; }\n    push(x) {\n        this.a.push(x);\n        let i = this.a.length - 1;\n        while (i > 0) {\n            const p = (i - 1) >> 1;\n            if (this.cmp(this.a[i], this.a[p]) < 0) {\n                [this.a[i], this.a[p]] = [this.a[p], this.a[i]]; i = p;\n            } else break;\n        }\n    }\n    pop() {\n        const top = this.a[0], last = this.a.pop();\n        if (this.a.length) {\n            this.a[0] = last;\n            let i = 0, n = this.a.length;\n            while (true) {\n                let l = i * 2 + 1, r = l + 1, b = i;\n                if (l < n && this.cmp(this.a[l], this.a[b]) < 0) b = l;\n                if (r < n && this.cmp(this.a[r], this.a[b]) < 0) b = r;\n                if (b === i) break;\n                [this.a[i], this.a[b]] = [this.a[b], this.a[i]]; i = b;\n            }\n        }\n        return top;\n    }\n}\nconst MedianFinder = function() {\n    this.small = new Heap((a, b) => b - a);\n    this.large = new Heap((a, b) => a - b);\n};\nMedianFinder.prototype.addNum = function(num) {\n    this.small.push(num);\n    this.large.push(this.small.pop());\n    if (this.large.size() > this.small.size()) this.small.push(this.large.pop());\n};\nMedianFinder.prototype.findMedian = function() {\n    if (this.small.size() > this.large.size()) return this.small.peek();\n    return (this.small.peek() + this.large.peek()) / 2;\n};` },
      { language: "go", code: `import "container/heap"\ntype maxHeap []int\nfunc (h maxHeap) Len() int { return len(h) }\nfunc (h maxHeap) Less(i, j int) bool { return h[i] > h[j] }\nfunc (h maxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *maxHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *maxHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\ntype minHeap []int\nfunc (h minHeap) Len() int { return len(h) }\nfunc (h minHeap) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h minHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *minHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *minHeap) Pop() any { o := *h; n := len(o); x := o[n-1]; *h = o[:n-1]; return x }\ntype MedianFinder struct {\n    small *maxHeap\n    large *minHeap\n}\nfunc Constructor() MedianFinder {\n    return MedianFinder{small: &maxHeap{}, large: &minHeap{}}\n}\nfunc (m *MedianFinder) AddNum(num int) {\n    heap.Push(m.small, num)\n    heap.Push(m.large, heap.Pop(m.small))\n    if m.large.Len() > m.small.Len() {\n        heap.Push(m.small, heap.Pop(m.large))\n    }\n}\nfunc (m *MedianFinder) FindMedian() float64 {\n    if m.small.Len() > m.large.Len() {\n        return float64((*m.small)[0])\n    }\n    return float64((*m.small)[0]+(*m.large)[0]) / 2\n}` },
    ],
  },
];
