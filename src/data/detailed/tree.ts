import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const inorderTraversal = function(root) {\n    const ans = [], st = [];\n    let cur = root;\n    while (cur || st.length) {\n        while (cur) { st.push(cur); cur = cur.left; }\n        cur = st.pop(); ans.push(cur.val); cur = cur.right;\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `const maxDepth = function(root) {\n    if (!root) return 0;\n    return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;\n};` },
      { language: "go", code: `func maxDepth(root *TreeNode) int {\n    if root == nil { return 0 }\n    l, r := maxDepth(root.Left), maxDepth(root.Right)\n    if l > r { return l + 1 }\n    return r + 1\n}` },
    ],
  },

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
      { language: "javascript", code: `const invertTree = function(root) {\n    if (!root) return null;\n    const l = invertTree(root.left), r = invertTree(root.right);\n    root.left = r; root.right = l;\n    return root;\n};` },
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
      { language: "javascript", code: `const isSymmetric = function(root) {\n    const mirror = (a, b) => {\n        if (!a && !b) return true;\n        if (!a || !b || a.val !== b.val) return false;\n        return mirror(a.left, b.right) && mirror(a.right, b.left);\n    };\n    return !root || mirror(root.left, root.right);\n};` },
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
      { language: "javascript", code: `const diameterOfBinaryTree = function(root) {\n    let ans = 0;\n    const dep = x => {\n        if (!x) return 0;\n        const l = dep(x.left), r = dep(x.right);\n        ans = Math.max(ans, l + r);\n        return Math.max(l, r) + 1;\n    };\n    dep(root);\n    return ans;\n};` },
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
      { language: "javascript", code: `const levelOrder = function(root) {\n    if (!root) return [];\n    const q = [root], ans = [];\n    while (q.length) {\n        const lv = []; const sz = q.length;\n        for (let i = 0; i < sz; i++) {\n            const n = q.shift();\n            lv.push(n.val);\n            if (n.left) q.push(n.left);\n            if (n.right) q.push(n.right);\n        }\n        ans.push(lv);\n    }\n    return ans;\n};` },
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
      { language: "cpp", code: `class Solution {\n    TreeNode* build(vector<int>& a, int l, int r) {\n        if (l > r) return nullptr;\n        int m = l + (r - l) / 2;\n        return new TreeNode(a[m], build(a, l, m - 1), build(a, m + 1, r));\n    }\npublic:\n    TreeNode* sortedArrayToBST(vector<int>& nums) { return build(nums, 0, nums.size() - 1); }\n};` },
      { language: "javascript", code: `const sortedArrayToBST = function(nums) {\n    const build = (l, r) => {\n        if (l > r) return null;\n        const m = (l + r) >> 1;\n        return new TreeNode(nums[m], build(l, m - 1), build(m + 1, r));\n    };\n    return build(0, nums.length - 1);\n};` },
      { language: "go", code: `func sortedArrayToBST(nums []int) *TreeNode {\n    var build func(l, r int) *TreeNode\n    build = func(l, r int) *TreeNode {\n        if l > r { return nil }\n        m := l + (r - l) / 2\n        return &TreeNode{Val: nums[m], Left: build(l, m-1), Right: build(m+1, r)}\n    }\n    return build(0, len(nums)-1)\n}` },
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
      { language: "javascript", code: `const isValidBST = function(root) {\n    const chk = (x, lo, hi) => {\n        if (!x) return true;\n        if (lo !== null && x.val <= lo) return false;\n        if (hi !== null && x.val >= hi) return false;\n        return chk(x.left, lo, x.val) && chk(x.right, x.val, hi);\n    };\n    return chk(root, null, null);\n};` },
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
      { language: "javascript", code: `const kthSmallest = function(root, k) {\n    const st = []; let cur = root;\n    while (cur || st.length) {\n        while (cur) { st.push(cur); cur = cur.left; }\n        cur = st.pop();\n        if (--k === 0) return cur.val;\n        cur = cur.right;\n    }\n    return -1;\n};` },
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
      { language: "javascript", code: `const rightSideView = function(root) {\n    if (!root) return [];\n    const q = [root], ans = [];\n    while (q.length) {\n        const sz = q.length;\n        for (let i = 0; i < sz; i++) {\n            const n = q.shift();\n            if (i === sz - 1) ans.push(n.val);\n            if (n.left) q.push(n.left);\n            if (n.right) q.push(n.right);\n        }\n    }\n    return ans;\n};` },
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
      { language: "javascript", code: `const flatten = function(root) {\n    let cur = root;\n    while (cur) {\n        if (cur.left) {\n            let pre = cur.left;\n            while (pre.right) pre = pre.right;\n            pre.right = cur.right;\n            cur.right = cur.left;\n            cur.left = null;\n        }\n        cur = cur.right;\n    }\n};` },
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
      { language: "javascript", code: `const buildTree = function(preorder, inorder) {\n    const idx = new Map();\n    inorder.forEach((v, i) => idx.set(v, i));\n    const build = (pl, pr, il, ir) => {\n        if (pl > pr) return null;\n        const root = new TreeNode(preorder[pl]);\n        const mid = idx.get(preorder[pl]);\n        const ll = mid - il;\n        root.left = build(pl + 1, pl + ll, il, mid - 1);\n        root.right = build(pl + ll + 1, pr, mid + 1, ir);\n        return root;\n    };\n    return build(0, preorder.length - 1, 0, inorder.length - 1);\n};` },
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
      { language: "javascript", code: `const pathSum = function(root, targetSum) {\n    const map = new Map(); map.set(0, 1);\n    let ans = 0;\n    const dfs = (x, cur) => {\n        if (!x) return;\n        cur += x.val;\n        ans += map.get(cur - targetSum) || 0;\n        map.set(cur, (map.get(cur) || 0) + 1);\n        dfs(x.left, cur); dfs(x.right, cur);\n        map.set(cur, map.get(cur) - 1);\n    };\n    dfs(root, 0);\n    return ans;\n};` },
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
      { language: "javascript", code: `const lowestCommonAncestor = function(root, p, q) {\n    if (!root || root === p || root === q) return root;\n    const l = lowestCommonAncestor(root.left, p, q);\n    const r = lowestCommonAncestor(root.right, p, q);\n    if (l && r) return root;\n    return l || r;\n};` },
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
      { language: "javascript", code: `const maxPathSum = function(root) {\n    let ans = -Infinity;\n    const gain = x => {\n        if (!x) return 0;\n        const l = Math.max(0, gain(x.left));\n        const r = Math.max(0, gain(x.right));\n        ans = Math.max(ans, x.val + l + r);\n        return x.val + Math.max(l, r);\n    };\n    gain(root);\n    return ans;\n};` },
      { language: "go", code: `func maxPathSum(root *TreeNode) int {\n    ans := -1 << 31\n    var gain func(x *TreeNode) int\n    gain = func(x *TreeNode) int {\n        if x == nil { return 0 }\n        l := gain(x.Left); if l < 0 { l = 0 }\n        r := gain(x.Right); if r < 0 { r = 0 }\n        if x.Val + l + r > ans { ans = x.Val + l + r }\n        if l > r { return x.Val + l }\n        return x.Val + r\n    }\n    gain(root)\n    return ans\n}` },
    ],
  },

];

