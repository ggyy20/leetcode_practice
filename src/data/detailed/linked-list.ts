import type { Problem } from "../types";

export const problems: Problem[] = [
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
      { language: "javascript", code: `const reverseList = function(head) {\n    let prev = null, cur = head;\n    while (cur) { const nx = cur.next; cur.next = prev; prev = cur; cur = nx; }\n    return prev;\n};` },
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
      { language: "javascript", code: `const mergeTwoLists = function(a, b) {\n    const dummy = { next: null };\n    let t = dummy;\n    while (a && b) {\n        if (a.val <= b.val) { t.next = a; a = a.next; }\n        else { t.next = b; b = b.next; }\n        t = t.next;\n    }\n    t.next = a || b;\n    return dummy.next;\n};` },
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
      { language: "javascript", code: `const hasCycle = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n    return false;\n};` },
      { language: "go", code: `func hasCycle(head *ListNode) bool {\n    slow, fast := head, head\n    for fast != nil && fast.Next != nil {\n        slow = slow.Next; fast = fast.Next.Next\n        if slow == fast { return true }\n    }\n    return false\n}` },
    ],
  },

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
      { language: "javascript", code: `const getIntersectionNode = function(headA, headB) {\n    let a = headA, b = headB;\n    while (a !== b) {\n        a = a === null ? headB : a.next;\n        b = b === null ? headA : b.next;\n    }\n    return a;\n};` },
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
      { language: "javascript", code: `const isPalindrome = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n    let prev = null, cur = slow;\n    while (cur) { const nx = cur.next; cur.next = prev; prev = cur; cur = nx; }\n    let l = head, r = prev;\n    while (r) { if (l.val !== r.val) return false; l = l.next; r = r.next; }\n    return true;\n};` },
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
      { language: "javascript", code: `const detectCycle = function(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow === fast) {\n            let p = head;\n            while (p !== slow) { p = p.next; slow = slow.next; }\n            return p;\n        }\n    }\n    return null;\n};` },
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
      { language: "javascript", code: `const addTwoNumbers = function(l1, l2) {\n    const dummy = new ListNode(0);\n    let p = dummy, carry = 0;\n    while (l1 || l2 || carry) {\n        let s = carry;\n        if (l1) { s += l1.val; l1 = l1.next; }\n        if (l2) { s += l2.val; l2 = l2.next; }\n        carry = Math.floor(s / 10);\n        p.next = new ListNode(s % 10); p = p.next;\n    }\n    return dummy.next;\n};` },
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
      { language: "javascript", code: `const removeNthFromEnd = function(head, n) {\n    const dummy = new ListNode(0, head);\n    let fast = dummy, slow = dummy;\n    for (let i = 0; i < n; i++) fast = fast.next;\n    while (fast.next) { fast = fast.next; slow = slow.next; }\n    slow.next = slow.next.next;\n    return dummy.next;\n};` },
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
      { language: "javascript", code: `const swapPairs = function(head) {\n    const dummy = new ListNode(0, head);\n    let prev = dummy;\n    while (prev.next && prev.next.next) {\n        const a = prev.next, b = a.next;\n        prev.next = b; a.next = b.next; b.next = a;\n        prev = a;\n    }\n    return dummy.next;\n};` },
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
      { language: "javascript", code: `const reverseKGroup = function(head, k) {\n    const rev = h => {\n        let p = null;\n        while (h) { const nx = h.next; h.next = p; p = h; h = nx; }\n        return p;\n    };\n    const dummy = new ListNode(0, head);\n    let prev = dummy;\n    while (true) {\n        let tail = prev;\n        for (let i = 0; i < k && tail; i++) tail = tail.next;\n        if (!tail) break;\n        const start = prev.next, next = tail.next;\n        tail.next = null;\n        prev.next = rev(start);\n        start.next = next;\n        prev = start;\n    }\n    return dummy.next;\n};` },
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
      { language: "javascript", code: `const copyRandomList = function(head) {\n    const map = new Map();\n    for (let p = head; p; p = p.next) map.set(p, new Node(p.val));\n    for (let p = head; p; p = p.next) {\n        map.get(p).next = map.get(p.next) || null;\n        map.get(p).random = map.get(p.random) || null;\n    }\n    return map.get(head) || null;\n};` },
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
      { language: "javascript", code: `const sortList = function(head) {\n    if (!head || !head.next) return head;\n    let slow = head, fast = head.next;\n    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n    const mid = slow.next; slow.next = null;\n    const merge = (a, b) => {\n        const dummy = new ListNode(0);\n        let p = dummy;\n        while (a && b) {\n            if (a.val <= b.val) { p.next = a; a = a.next; }\n            else { p.next = b; b = b.next; }\n            p = p.next;\n        }\n        p.next = a || b;\n        return dummy.next;\n    };\n    return merge(sortList(head), sortList(mid));\n};` },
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
      { language: "javascript", code: `const mergeKLists = function(lists) {\n    // 简单实现：分治两两合并\n    const merge2 = (a, b) => {\n        const dummy = new ListNode(0);\n        let p = dummy;\n        while (a && b) {\n            if (a.val <= b.val) { p.next = a; a = a.next; }\n            else { p.next = b; b = b.next; }\n            p = p.next;\n        }\n        p.next = a || b;\n        return dummy.next;\n    };\n    if (!lists.length) return null;\n    let interval = 1;\n    while (interval < lists.length) {\n        for (let i = 0; i + interval < lists.length; i += interval * 2)\n            lists[i] = merge2(lists[i], lists[i + interval]);\n        interval *= 2;\n    }\n    return lists[0];\n};` },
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
      { language: "javascript", code: `const LRUCache = function(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n};\nLRUCache.prototype.get = function(key) {\n    if (!this.map.has(key)) return -1;\n    const v = this.map.get(key);\n    this.map.delete(key); this.map.set(key, v);\n    return v;\n};\nLRUCache.prototype.put = function(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.cap) {\n        const firstKey = this.map.keys().next().value;\n        this.map.delete(firstKey);\n    }\n};` },
      { language: "go", code: `type lruNode struct { k, v int; prev, next *lruNode }\n\ntype LRUCache struct {\n    cap int\n    m map[int]*lruNode\n    head, tail *lruNode\n}\n\nfunc Constructor(capacity int) LRUCache {\n    h, t := &lruNode{}, &lruNode{}\n    h.next = t; t.prev = h\n    return LRUCache{cap: capacity, m: map[int]*lruNode{}, head: h, tail: t}\n}\nfunc (c *LRUCache) remove(n *lruNode) { n.prev.next = n.next; n.next.prev = n.prev }\nfunc (c *LRUCache) addHead(n *lruNode) { n.prev = c.head; n.next = c.head.next; c.head.next.prev = n; c.head.next = n }\nfunc (c *LRUCache) Get(key int) int {\n    if n, ok := c.m[key]; ok { c.remove(n); c.addHead(n); return n.v }\n    return -1\n}\nfunc (c *LRUCache) Put(key, value int) {\n    if n, ok := c.m[key]; ok { n.v = value; c.remove(n); c.addHead(n); return }\n    n := &lruNode{k: key, v: value}\n    c.m[key] = n; c.addHead(n)\n    if len(c.m) > c.cap {\n        old := c.tail.prev\n        c.remove(old); delete(c.m, old.k)\n    }\n}` },
    ],
  },

];

