/* ============================================
   AlgoQuest — Learn Module (Interactive Theory)
   ============================================ */

const LearnPage = (() => {
    let currentTopic = 'arrays';

    function getCompletedLessons() {
        const state = AQ.getState();
        return state.completedLessons || [];
    }

    function markComplete(topicId) {
        const state = AQ.getState();
        if (!state.completedLessons) state.completedLessons = [];
        if (!state.completedLessons.includes(topicId)) {
            state.completedLessons.push(topicId);
            AQ.saveState();
            AQ.addXP(25, `Learned: ${DSA_DATA.topics.find(t => t.id === topicId)?.name}`);
        }
    }

    const lessons = {
        'arrays': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(0,245,212,0.1),rgba(123,47,247,0.1))">
    <span style="font-size:3rem">📦</span>
    <h2>Arrays & Strings</h2>
    <p class="text-muted">The foundation of everything — master this and you're 30% there!</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Should I Care?</h3>
    <p>Arrays are <strong>everywhere</strong>. Your playlist? An array. Your contacts list? An array. Instagram feed? Array. Every single data structure you'll learn later is either built on arrays or tries to solve a problem arrays can't handle efficiently.</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> Over 70% of coding interview questions involve arrays or strings in some form. Master this, and you've already won half the battle!</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🅿️</div>
        <div>
            <strong>Think of a Parking Lot</strong>
            <p>An array is like a parking lot with <strong>numbered spots</strong>. Each spot (index) holds exactly one car (value). You can instantly find what's in spot #5 — just walk there! But if you want to add a new spot in the middle, you'd have to shift everything over. That's exactly how arrays work in memory.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">1</div>
            <h4>Contiguous Memory</h4>
            <p>Array elements live <strong>side by side</strong> in memory. This is why accessing any element by index is instant — the computer just calculates the memory address: <code>base + index × size</code></p>
        </div>
        <div class="concept-card">
            <div class="concept-num">2</div>
            <h4>Zero-Based Indexing</h4>
            <p>In Java (and most languages), arrays start at index <strong>0</strong>, not 1. So an array of 5 elements has indices 0, 1, 2, 3, 4. This trips up beginners constantly!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">3</div>
            <h4>Fixed Size</h4>
            <p>Once created, a Java array <strong>cannot grow or shrink</strong>. Need dynamic sizing? Use <code>ArrayList</code>. But know that internally, ArrayList uses an array and creates a bigger one when full!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">4</div>
            <h4>Common Patterns</h4>
            <p><strong>Two Pointers</strong> — scan from both ends. <strong>Sliding Window</strong> — track a moving subarray. <strong>Prefix Sum</strong> — precompute cumulative sums. These 3 patterns solve 80% of array problems!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Array Basics</div>
        <pre><code>// Declaration & initialization
int[] nums = {10, 20, 30, 40, 50};

// Access by index — O(1) instant!
System.out.println(nums[0]);  // 10
System.out.println(nums[4]);  // 50

// Traverse with for-each
for (int num : nums) {
    System.out.print(num + " ");  // 10 20 30 40 50
}

// Find max element — O(n)
int max = nums[0];
for (int num : nums) {
    max = Math.max(max, num);
}
System.out.println("Max: " + max);  // 50</code></pre>
    </div>

    <div class="lesson-code" style="margin-top:16px">
        <div class="lesson-code-title">🎯 Two Pointer Pattern (Most Important!)</div>
        <pre><code>// Check if a sorted array has two numbers that sum to target
boolean twoSum(int[] sorted, int target) {
    int left = 0, right = sorted.length - 1;
    while (left < right) {
        int sum = sorted[left] + sorted[right];
        if (sum == target) return true;
        else if (sum < target) left++;   // need bigger
        else right--;                     // need smaller
    }
    return false;
}
// 🔑 Key insight: sorted array + two pointers = O(n) magic!</code></pre>
    </div>
</div>

<div class="lesson-section">
    <h3>⚡ Complexity Cheat Sheet</h3>
    <table class="lesson-table">
        <thead><tr><th>Operation</th><th>Time</th><th>Why?</th></tr></thead>
        <tbody>
            <tr><td>Access by index</td><td class="text-accent">O(1)</td><td>Direct memory calculation</td></tr>
            <tr><td>Search (unsorted)</td><td style="color:var(--yellow)">O(n)</td><td>Must check each element</td></tr>
            <tr><td>Search (sorted)</td><td class="text-accent">O(log n)</td><td>Binary search!</td></tr>
            <tr><td>Insert at end</td><td class="text-accent">O(1)</td><td>Just place it there</td></tr>
            <tr><td>Insert in middle</td><td style="color:var(--pink)">O(n)</td><td>Must shift elements right</td></tr>
            <tr><td>Delete</td><td style="color:var(--pink)">O(n)</td><td>Must shift elements left</td></tr>
        </tbody>
    </table>
</div>

<div class="lesson-section">
    <h3>🎯 Pro Tips</h3>
    <div class="tip-list">
        <div class="tip-item">🔑 When you see "subarray" or "substring" — think <strong>Sliding Window</strong></div>
        <div class="tip-item">🔑 When you see "pair" or "two numbers" in a sorted array — think <strong>Two Pointers</strong></div>
        <div class="tip-item">🔑 When you need range sums quickly — think <strong>Prefix Sum</strong></div>
        <div class="tip-item">🔑 Strings in Java are immutable — use <code>StringBuilder</code> for modifications</div>
        <div class="tip-item">⚠️ Always check for <strong>empty arrays</strong> and <strong>off-by-one errors</strong>!</div>
    </div>
</div>`,

        'linked-lists': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(123,47,247,0.1),rgba(247,37,133,0.1))">
    <span style="font-size:3rem">🔗</span>
    <h2>Linked Lists</h2>
    <p class="text-muted">Pointers, nodes, and the art of linking things together</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Should I Care?</h3>
    <p>Linked Lists teach you how to think in <strong>pointers and references</strong> — a skill that unlocks Trees, Graphs, and most advanced data structures. They're also a favorite in interviews because they test your ability to manipulate references without getting confused.</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> Java's <code>LinkedList</code> class uses a doubly linked list internally. Your browser's back/forward buttons? That's a doubly linked list of page history!</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🔎</div>
        <div>
            <strong>Think of a Treasure Hunt</strong>
            <p>Each clue card has two things: a <strong>message</strong> (the data) and <strong>directions to the next clue</strong> (the pointer). To find clue #5, you can't just jump there — you must follow the chain from clue #1 → #2 → #3 → #4 → #5. That's a linked list! No random access, but super easy to insert a new clue anywhere in the chain.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">1</div>
            <h4>Nodes & Pointers</h4>
            <p>Each <strong>node</strong> stores data + a reference (pointer) to the next node. The last node points to <code>null</code>. Unlike arrays, nodes can be scattered anywhere in memory!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">2</div>
            <h4>Head & Tail</h4>
            <p><strong>Head</strong> = first node (your entry point). <strong>Tail</strong> = last node. Lose the head reference? You lose the entire list — there's no other way to find it!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">3</div>
            <h4>Types</h4>
            <p><strong>Singly</strong> — each node → next. <strong>Doubly</strong> — each node ↔ prev & next. <strong>Circular</strong> — tail links back to head. Most interview questions use singly linked lists.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">4</div>
            <h4>Fast & Slow Pointers</h4>
            <p>The <strong>#1 technique</strong> for linked lists! One pointer moves 1 step, another moves 2 steps. This detects cycles, finds the middle, and more — pure magic! 🪄</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Node Definition & Traversal</div>
        <pre><code>// The building block of every linked list
class ListNode {
    int val;
    ListNode next;
    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

// Build a list: 1 → 2 → 3
ListNode head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);

// Traverse & print — O(n)
ListNode curr = head;
while (curr != null) {
    System.out.print(curr.val + " → ");
    curr = curr.next;
}
System.out.println("null");
// Output: 1 → 2 → 3 → null</code></pre>
    </div>

    <div class="lesson-code" style="margin-top:16px">
        <div class="lesson-code-title">🪄 Floyd's Cycle Detection (Must Know!)</div>
        <pre><code>boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;        // 🐢 1 step
        fast = fast.next.next;   // 🐇 2 steps
        if (slow == fast) return true;  // They met = cycle!
    }
    return false;  // Fast reached null = no cycle
}
// 🔑 If there's a cycle, the hare WILL catch the tortoise!</code></pre>
    </div>
</div>

<div class="lesson-section">
    <h3>⚡ Complexity Cheat Sheet</h3>
    <table class="lesson-table">
        <thead><tr><th>Operation</th><th>Time</th><th>vs Array</th></tr></thead>
        <tbody>
            <tr><td>Access by index</td><td style="color:var(--pink)">O(n)</td><td>Array wins: O(1)</td></tr>
            <tr><td>Insert at head</td><td class="text-accent">O(1)</td><td>Array loses: O(n)</td></tr>
            <tr><td>Insert at tail</td><td class="text-accent">O(1)*</td><td>Same with tail pointer</td></tr>
            <tr><td>Delete (given node)</td><td class="text-accent">O(1)</td><td>Array loses: O(n)</td></tr>
            <tr><td>Search</td><td style="color:var(--yellow)">O(n)</td><td>Same for unsorted</td></tr>
        </tbody>
    </table>
</div>

<div class="lesson-section">
    <h3>🎯 Pro Tips</h3>
    <div class="tip-list">
        <div class="tip-item">🔑 Always use a <strong>dummy node</strong> when the head might change — saves you from edge cases!</div>
        <div class="tip-item">🔑 Draw it out! Linked list problems become 10x easier with a diagram</div>
        <div class="tip-item">🔑 3 pointers pattern: <code>prev</code>, <code>curr</code>, <code>next</code> — the key to reversing a list</div>
        <div class="tip-item">⚠️ Never lose your reference to <code>head</code> — save it in a variable before traversing!</div>
    </div>
</div>`,

        'stacks-queues': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(67,97,238,0.1),rgba(0,245,212,0.1))">
    <span style="font-size:3rem">📚</span>
    <h2>Stacks & Queues</h2>
    <p class="text-muted">Two simple structures that power everything from your browser to your OS</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Should I Care?</h3>
    <p>Your computer's function call system? A <strong>stack</strong>. Your print queue? A <strong>queue</strong>. Undo/Redo in every app? <strong>Stacks</strong>. BFS traversal? <strong>Queue</strong>. DFS? <strong>Stack</strong>. These two simple structures are the backbone of countless algorithms.</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> When your Java program crashes with a "StackOverflowError", it literally means the function call stack got too deep — usually from infinite recursion!</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogies</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🥞</div>
        <div>
            <strong>Stack = Stack of Pancakes</strong>
            <p>You can only add (push) a new pancake on <strong>top</strong>, and take (pop) from the <strong>top</strong>. The first pancake you made is the last one you eat. That's <strong>LIFO</strong> — Last In, First Out!</p>
        </div>
    </div>
    <div class="analogy-box" style="margin-top:12px">
        <div class="analogy-emoji">🎬</div>
        <div>
            <strong>Queue = Movie Theater Line</strong>
            <p>First person in line gets served first. New people join at the <strong>back</strong>, and people leave from the <strong>front</strong>. That's <strong>FIFO</strong> — First In, First Out!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">S</div>
            <h4>Stack (LIFO)</h4>
            <p><strong>push()</strong> — add to top. <strong>pop()</strong> — remove from top. <strong>peek()</strong> — look at top without removing. Used for: undo, backtracking, expression evaluation, DFS.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">Q</div>
            <h4>Queue (FIFO)</h4>
            <p><strong>offer()</strong> — add to back. <strong>poll()</strong> — remove from front. <strong>peek()</strong> — look at front. Used for: BFS, scheduling, buffering, level-order traversal.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">📏</div>
            <h4>Monotonic Stack</h4>
            <p>A stack that maintains elements in sorted order. When you push, you pop everything that violates the order. Solves "Next Greater Element" problems in O(n) — a favorite interview pattern!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">↔️</div>
            <h4>Deque (Double-Ended)</h4>
            <p>A supercharged structure — add/remove from <strong>both ends</strong> in O(1). Java's <code>ArrayDeque</code> can act as both a stack AND a queue. It's the Swiss Army knife of data structures!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Stack — Valid Parentheses (Classic!)</div>
        <pre><code>boolean isValid(String s) {
    Stack&lt;Character&gt; stack = new Stack&lt;&gt;();
    for (char c : s.toCharArray()) {
        // Push opening brackets
        if (c == '(') stack.push(')');
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        // Check closing brackets match
        else if (stack.isEmpty() || stack.pop() != c)
            return false;
    }
    return stack.isEmpty();  // All matched?
}
// 🔑 Trick: push the EXPECTED closing bracket!</code></pre>
    </div>
    <div class="lesson-code" style="margin-top:16px">
        <div class="lesson-code-title">📝 Queue — BFS Level Order</div>
        <pre><code>Queue&lt;TreeNode&gt; queue = new LinkedList&lt;&gt;();
queue.offer(root);
while (!queue.isEmpty()) {
    int size = queue.size();  // Nodes at this level
    for (int i = 0; i < size; i++) {
        TreeNode node = queue.poll();
        process(node);
        if (node.left != null)  queue.offer(node.left);
        if (node.right != null) queue.offer(node.right);
    }
}
// 🔑 The "size trick" lets you process one level at a time!</code></pre>
    </div>
</div>

<div class="lesson-section">
    <h3>⚡ All Operations are O(1)!</h3>
    <table class="lesson-table">
        <thead><tr><th>Operation</th><th>Stack</th><th>Queue</th></tr></thead>
        <tbody>
            <tr><td>Add element</td><td class="text-accent">push() O(1)</td><td class="text-accent">offer() O(1)</td></tr>
            <tr><td>Remove element</td><td class="text-accent">pop() O(1)</td><td class="text-accent">poll() O(1)</td></tr>
            <tr><td>Look at next</td><td class="text-accent">peek() O(1)</td><td class="text-accent">peek() O(1)</td></tr>
            <tr><td>Search</td><td style="color:var(--yellow)">O(n)</td><td style="color:var(--yellow)">O(n)</td></tr>
        </tbody>
    </table>
</div>`,

        'recursion': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(247,37,133,0.1),rgba(254,228,64,0.1))">
    <span style="font-size:3rem">🔄</span>
    <h2>Recursion & Backtracking</h2>
    <p class="text-muted">To understand recursion, you must first understand recursion 😄</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Should I Care?</h3>
    <p>Recursion is the <strong>secret weapon</strong> for Trees, Graphs, Dynamic Programming, and any problem that can be broken into smaller versions of itself. Once it "clicks", problems that seemed impossible suddenly become elegant 3-line solutions.</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> Google's name comes from "googol" (10¹⁰⁰). Their search algorithm? Uses recursion extensively to crawl the web — each page leads to more pages, which lead to more pages...</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🪆</div>
        <div>
            <strong>Think of Russian Nesting Dolls (Matryoshka)</strong>
            <p>To find the smallest doll, you open the outer doll, find another doll inside, open that one, find another... until you reach the <strong>smallest doll that doesn't open</strong> (that's your <strong>base case!</strong>). Then you put them all back together — that's the <strong>return</strong> journey up the call stack.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 The 3 Rules of Recursion</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">1</div>
            <h4>Base Case 🛑</h4>
            <p>The <strong>stopping condition</strong>. Without it, your function calls itself forever (StackOverflow!). Ask: "What's the smallest/simplest version of this problem that I can answer directly?"</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">2</div>
            <h4>Recursive Case 🔄</h4>
            <p>Break the problem into a <strong>smaller version of itself</strong> + some work. Trust that the recursive call will give the right answer for the smaller problem — this is called the "leap of faith"!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">3</div>
            <h4>Progress Toward Base ⬇️</h4>
            <p>Each recursive call must make the problem <strong>smaller</strong>. If n=10 calls n=9 which calls n=8... eventually you hit n=0 (base case). If it doesn't shrink, you have infinite recursion!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🔙</div>
            <h4>Backtracking</h4>
            <p>Recursion + <strong>"undo"</strong>. Try a choice, recurse. If it doesn't work, <strong>undo the choice</strong> and try the next option. Like exploring a maze — hit a dead end? Go back and try another path!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Classic: Factorial</div>
        <pre><code>int factorial(int n) {
    // Base case: 0! = 1
    if (n == 0) return 1;
    
    // Recursive case: n! = n × (n-1)!
    return n * factorial(n - 1);
}

// How it unfolds:
// factorial(4) = 4 × factorial(3)
//              = 4 × 3 × factorial(2)
//              = 4 × 3 × 2 × factorial(1)
//              = 4 × 3 × 2 × 1 × factorial(0)
//              = 4 × 3 × 2 × 1 × 1
//              = 24 ✅</code></pre>
    </div>
    <div class="lesson-code" style="margin-top:16px">
        <div class="lesson-code-title">🔙 Backtracking Template</div>
        <pre><code>void backtrack(List&lt;List&lt;Integer&gt;&gt; result, 
               List&lt;Integer&gt; current, int[] choices) {
    // Base: found a complete solution?
    if (isSolution(current)) {
        result.add(new ArrayList&lt;&gt;(current));
        return;
    }
    
    for (int choice : choices) {
        if (isValid(choice, current)) {
            current.add(choice);          // ✅ Make choice
            backtrack(result, current, choices); // 🔄 Recurse
            current.remove(current.size()-1);    // 🔙 UNDO!
        }
    }
}
// 🔑 The "add → recurse → remove" pattern is universal!</code></pre>
    </div>
</div>`,

        'sorting': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(6,214,160,0.1),rgba(67,97,238,0.1))">
    <span style="font-size:3rem">📊</span>
    <h2>Sorting Algorithms</h2>
    <p class="text-muted">Organize chaos into order — the most studied topic in CS history</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Should I Care?</h3>
    <p>Sorting is the <strong>gateway to efficiency</strong>. Once data is sorted, you unlock binary search (O(log n)!), two pointers, merge operations, and more. Understanding sorting also teaches you the fundamental paradigms of algorithm design: brute force, divide & conquer, and optimization.</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> Java's <code>Arrays.sort()</code> uses Dual-Pivot QuickSort for primitives and TimSort for objects. You'll almost never need to write your own sort — but understanding HOW they work is what interviewers test!</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🃏</div>
        <div>
            <strong>Sorting Playing Cards in Your Hand</strong>
            <p>When you pick up cards one at a time and slide each into its correct position — that's <strong>Insertion Sort</strong>! When you split the deck in half, sort each half, then merge them — that's <strong>Merge Sort</strong>! Different strategies, same goal.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 The Big 5 Sorting Algorithms</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">🫧</div>
            <h4>Bubble Sort</h4>
            <p>Repeatedly swap adjacent elements if they're in the wrong order. Like bubbles rising to the surface — biggest elements "bubble up" to the end. <strong>Simple but slow</strong> — O(n²).</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">👆</div>
            <h4>Selection Sort</h4>
            <p>Find the minimum element, put it first. Find the next minimum, put it second. Repeat. Like selecting the best card each round. <strong>Always O(n²)</strong> — even on sorted data!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🃏</div>
            <h4>Insertion Sort</h4>
            <p>Pick each element and insert it into its correct position in the sorted portion. <strong>Best for small or nearly-sorted data</strong> — O(n) best case!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🔀</div>
            <h4>Merge Sort</h4>
            <p>Divide in half, sort each half, merge them back. <strong>Always O(n log n)</strong> — guaranteed! Uses extra space O(n). The "reliable workhorse".</p>
        </div>
        <div class="concept-card" style="grid-column: span 2">
            <div class="concept-num">⚡</div>
            <h4>Quick Sort — The King 👑</h4>
            <p>Pick a "pivot", partition array (smaller left, bigger right), recurse on each side. <strong>Average O(n log n)</strong> with O(log n) space. Fastest in practice! But worst case O(n²) with bad pivots. Java uses this for primitives because it's fast and cache-friendly.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>⚡ The Ultimate Comparison</h3>
    <table class="lesson-table">
        <thead><tr><th>Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable?</th></tr></thead>
        <tbody>
            <tr><td>Bubble Sort</td><td class="text-accent">O(n)</td><td style="color:var(--pink)">O(n²)</td><td style="color:var(--pink)">O(n²)</td><td class="text-accent">O(1)</td><td>✅</td></tr>
            <tr><td>Selection Sort</td><td style="color:var(--pink)">O(n²)</td><td style="color:var(--pink)">O(n²)</td><td style="color:var(--pink)">O(n²)</td><td class="text-accent">O(1)</td><td>❌</td></tr>
            <tr><td>Insertion Sort</td><td class="text-accent">O(n)</td><td style="color:var(--pink)">O(n²)</td><td style="color:var(--pink)">O(n²)</td><td class="text-accent">O(1)</td><td>✅</td></tr>
            <tr><td>Merge Sort</td><td class="text-accent">O(n log n)</td><td class="text-accent">O(n log n)</td><td class="text-accent">O(n log n)</td><td style="color:var(--yellow)">O(n)</td><td>✅</td></tr>
            <tr><td>Quick Sort</td><td class="text-accent">O(n log n)</td><td class="text-accent">O(n log n)</td><td style="color:var(--pink)">O(n²)</td><td class="text-accent">O(log n)</td><td>❌</td></tr>
        </tbody>
    </table>
    <div class="tip-item" style="margin-top:12px">🔑 <strong>Stable</strong> means equal elements keep their original relative order. Important when sorting objects by multiple keys!</div>
</div>`,

        'searching': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(254,228,64,0.1),rgba(6,214,160,0.1))">
    <span style="font-size:3rem">🔍</span>
    <h2>Searching Algorithms</h2>
    <p class="text-muted">Find the needle in the haystack — the smart way</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">📖</div>
        <div>
            <strong>Finding a Word in a Dictionary</strong>
            <p><strong>Linear Search</strong> = reading every page from page 1. <strong>Binary Search</strong> = opening to the middle, seeing if your word comes before or after, then repeating with the correct half. The dictionary is <strong>sorted</strong> — that's the key! Binary search turns a 1000-page search into just ~10 steps.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 The Two Approaches</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">📏</div>
            <h4>Linear Search — O(n)</h4>
            <p>Check every element one by one. Works on <strong>any data</strong> (sorted or not). Simple but slow for large datasets. Use when data is unsorted or small.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">✂️</div>
            <h4>Binary Search — O(log n)</h4>
            <p>Requires <strong>sorted data</strong>. Halve the search space each step. 1 billion elements? Only ~30 comparisons! The most powerful search technique in CS.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">✂️ Binary Search Template (Memorize This!)</div>
        <pre><code>int binarySearch(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;  // Avoids overflow!
        
        if (nums[mid] == target) return mid;       // 🎯 Found!
        else if (nums[mid] < target) left = mid + 1;  // 👉 Go right
        else right = mid - 1;                          // 👈 Go left
    }
    return -1;  // Not found
}
// 🔑 ALWAYS use "left + (right - left) / 2" not "(left + right) / 2"
// The latter can cause integer overflow for large values!</code></pre>
    </div>
    <div class="fun-fact" style="margin-top:12px">💡 <strong>Mind-blowing:</strong> Binary search isn't just for arrays! You can binary search on the <strong>answer space</strong>. "What's the minimum capacity to ship packages in D days?" — binary search on the capacity value!</div>
</div>`,

        'trees': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(6,214,160,0.1),rgba(123,47,247,0.1))">
    <span style="font-size:3rem">🌳</span>
    <h2>Trees</h2>
    <p class="text-muted">The most elegant data structure — hierarchical, recursive, and beautiful</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">👨‍👩‍👧‍👦</div>
        <div>
            <strong>A Family Tree</strong>
            <p>One ancestor at the top (<strong>root</strong>). Each person can have children (<strong>child nodes</strong>). People at the bottom with no children are <strong>leaves</strong>. The number of generations is the <strong>height</strong>. A binary tree is a family where everyone has at most 2 kids!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">🌲</div>
            <h4>Binary Tree</h4>
            <p>Each node has at most <strong>2 children</strong> (left and right). The foundation for BSTs, heaps, and many other structures. Most tree interview questions use binary trees.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🔍</div>
            <h4>BST Property</h4>
            <p>Binary Search Tree: left subtree values < root < right subtree values. This gives O(log n) search, insert, and delete — like having binary search built into the structure!</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🚶</div>
            <h4>Tree Traversals</h4>
            <p><strong>Inorder</strong> (L→Root→R): gives sorted order for BST. <strong>Preorder</strong> (Root→L→R): copy a tree. <strong>Postorder</strong> (L→R→Root): delete a tree. <strong>Level-order</strong> (BFS): layer by layer.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">📐</div>
            <h4>Height & Depth</h4>
            <p><strong>Height</strong> = longest path from node to a leaf. <strong>Depth</strong> = distance from root to node. A balanced tree has height O(log n) — this is what makes it efficient!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Tree Node & Traversals</div>
        <pre><code>class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

// Inorder: Left → Root → Right (gives sorted order!)
void inorder(TreeNode root) {
    if (root == null) return;    // Base case
    inorder(root.left);          // 👈 Go left
    System.out.print(root.val);  // 📌 Process root
    inorder(root.right);         // 👉 Go right
}

// Max depth — the most classic tree problem!
int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(
        maxDepth(root.left),
        maxDepth(root.right)
    );
}
// 🔑 Trees are NATURALLY recursive — every subtree is itself a tree!</code></pre>
    </div>
</div>`,

        'heaps': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(255,107,53,0.1),rgba(254,228,64,0.1))">
    <span style="font-size:3rem">⛰️</span>
    <h2>Heaps & Priority Queues</h2>
    <p class="text-muted">Always know the best (or worst) element instantly</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🏥</div>
        <div>
            <strong>Hospital Emergency Room</strong>
            <p>Patients aren't served first-come-first-served — the most <strong>critical patient</strong> gets treated first regardless of when they arrived. That's a Priority Queue backed by a Heap! The most urgent item always floats to the top.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">⬆️</div>
            <h4>Min Heap</h4>
            <p>Parent ≤ children. <strong>Smallest element at the root</strong>. Java's <code>PriorityQueue</code> is a min-heap by default. Use for: find minimum, merge sorted lists.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">⬇️</div>
            <h4>Max Heap</h4>
            <p>Parent ≥ children. <strong>Largest at root</strong>. In Java: <code>new PriorityQueue&lt;&gt;(Collections.reverseOrder())</code>. Use for: find k-th largest, top-k problems.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 PriorityQueue — Find Kth Largest</div>
        <pre><code>// Use a MIN heap of size k!
int findKthLargest(int[] nums, int k) {
    PriorityQueue&lt;Integer&gt; minHeap = new PriorityQueue&lt;&gt;();
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) minHeap.poll(); // Remove smallest
    }
    return minHeap.peek(); // The kth largest remains!
}
// 🔑 Min-heap of size k keeps the k largest elements.
// The root (minimum of those k) = the kth largest overall!</code></pre>
    </div>
</div>`,

        'hashing': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(67,97,238,0.1),rgba(247,37,133,0.1))">
    <span style="font-size:3rem">🗂️</span>
    <h2>Hash Maps & Sets</h2>
    <p class="text-muted">The O(1) lookup superpower — your most-used tool in interviews</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">📚</div>
        <div>
            <strong>Library Card Catalog</strong>
            <p>Instead of searching every book on every shelf, you look up the <strong>catalog card</strong> (hash function) which tells you the exact shelf and position. That's O(1) lookup! The hash function converts a book title into a shelf number.</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">🎯 The Two Sum Pattern (Asked in 90% of Interviews!)</div>
        <pre><code>int[] twoSum(int[] nums, int target) {
    Map&lt;Integer, Integer&gt; seen = new HashMap&lt;&gt;();
    for (int i = 0; i &lt; nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(nums[i], i); // Remember: value → index
    }
    return new int[]{};
}
// 🔑 Pattern: "Have I seen the complement before?"
// HashMap turns O(n²) brute force into O(n)!</code></pre>
    </div>
    <div class="tip-list" style="margin-top:16px">
        <div class="tip-item">🔑 Need to count frequencies? → <strong>HashMap&lt;Item, Integer&gt;</strong></div>
        <div class="tip-item">🔑 Need to check existence? → <strong>HashSet</strong></div>
        <div class="tip-item">🔑 Need to find duplicates? → <strong>HashSet.add() returns false if duplicate</strong></div>
        <div class="tip-item">🔑 Java tip: use <code>map.getOrDefault(key, 0)</code> to avoid null checks</div>
    </div>
</div>`,

        'graphs': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(247,37,133,0.1),rgba(123,47,247,0.1))">
    <span style="font-size:3rem">🕸️</span>
    <h2>Graphs</h2>
    <p class="text-muted">Model any relationship — social networks, maps, dependencies, the web itself</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🗺️</div>
        <div>
            <strong>City Road Map</strong>
            <p>Cities are <strong>vertices</strong>, roads are <strong>edges</strong>. One-way streets? <strong>Directed graph</strong>. Two-way? <strong>Undirected</strong>. Distance between cities? <strong>Weighted edges</strong>. "Find the shortest route from A to B" — that's Dijkstra's algorithm!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 Core Concepts</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">🔵</div>
            <h4>BFS — Level by Level</h4>
            <p>Uses a <strong>Queue</strong>. Explores neighbors first, then neighbors' neighbors. Finds <strong>shortest path in unweighted graphs</strong>. Think: ripples spreading on water 🌊</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">🔴</div>
            <h4>DFS — Go Deep</h4>
            <p>Uses a <strong>Stack</strong> (or recursion). Goes as deep as possible before backtracking. Great for: cycle detection, connected components, topological sort. Think: exploring a maze 🏰</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Graph BFS Template</div>
        <pre><code>void bfs(Map&lt;Integer, List&lt;Integer&gt;&gt; graph, int start) {
    Set&lt;Integer&gt; visited = new HashSet&lt;&gt;();
    Queue&lt;Integer&gt; queue = new LinkedList&lt;&gt;();
    queue.offer(start);
    visited.add(start);
    
    while (!queue.isEmpty()) {
        int node = queue.poll();
        process(node);
        
        for (int neighbor : graph.get(node)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(neighbor);
            }
        }
    }
}
// 🔑 BFS = Queue + Visited Set. ALWAYS mark visited BEFORE enqueueing
// to avoid adding duplicates to the queue!</code></pre>
    </div>
</div>`,

        'dp': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(123,47,247,0.15),rgba(0,245,212,0.1))">
    <span style="font-size:3rem">🧩</span>
    <h2>Dynamic Programming</h2>
    <p class="text-muted">The "hard" topic that's actually just "remember your answers" 🧠</p>
</div>

<div class="lesson-section">
    <h3>🤔 Why Does Everyone Fear DP?</h3>
    <p>DP has a reputation for being terrifying. But here's the secret: <strong>DP is just recursion + memory</strong>. If you can solve a problem recursively, you can solve it with DP. The hard part is seeing that a problem HAS overlapping subproblems — and that comes with practice!</p>
    <div class="fun-fact">💡 <strong>Fun Fact:</strong> "Dynamic Programming" was named by Richard Bellman in the 1950s. He chose "dynamic" because it sounded cool and impressive to his government bosses — it has nothing to do with "dynamic" in programming! 😄</div>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">🧮</div>
        <div>
            <strong>The Smart Student</strong>
            <p>A teacher asks: "What's 1+1+1+1+1?" Student counts: "5!" Teacher adds "+1" to the question. A slow student recounts from scratch. A <strong>smart student</strong> remembers the previous answer (5) and just adds 1 → "6!" That's DP — <strong>remembering past answers</strong> to avoid recalculating!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>🧠 The Two Approaches</h3>
    <div class="concept-grid">
        <div class="concept-card">
            <div class="concept-num">⬇️</div>
            <h4>Top-Down (Memoization)</h4>
            <p>Start with the big problem, break it down recursively, <strong>cache results</strong> in a HashMap or array. If you've already computed f(5), don't recompute — just look it up! Feels like natural recursion with a memory boost.</p>
        </div>
        <div class="concept-card">
            <div class="concept-num">⬆️</div>
            <h4>Bottom-Up (Tabulation)</h4>
            <p>Start with the <strong>smallest subproblems</strong>, solve them first, build up to the answer. Fill a table iteratively. No recursion, no stack overflow risk. Usually more efficient!</p>
        </div>
    </div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Fibonacci — DP vs Naive Recursion</div>
        <pre><code>// ❌ Naive: O(2ⁿ) — recalculates the same values!
int fibSlow(int n) {
    if (n <= 1) return n;
    return fibSlow(n-1) + fibSlow(n-2); // Exponential waste!
}

// ✅ Bottom-Up DP: O(n) — each value computed once!
int fibDP(int n) {
    if (n <= 1) return n;
    int[] dp = new int[n + 1];
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i-1] + dp[i-2]; // Build from smaller answers
    }
    return dp[n];
}

// 🚀 Space-optimized: O(1) — only need last 2 values!
int fibOptimal(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b; b = temp;
    }
    return b;
}
// 🔑 DP recipe: 1) Define state 2) Find recurrence 3) Set base cases</code></pre>
    </div>
</div>`,

        'greedy': () => `
<div class="lesson-hero" style="background:linear-gradient(135deg,rgba(254,228,64,0.1),rgba(255,107,53,0.1))">
    <span style="font-size:3rem">💰</span>
    <h2>Greedy Algorithms</h2>
    <p class="text-muted">Make the best choice right now and never look back!</p>
</div>

<div class="lesson-section">
    <h3>🌍 Real-World Analogy</h3>
    <div class="analogy-box">
        <div class="analogy-emoji">💵</div>
        <div>
            <strong>Making Change at a Cash Register</strong>
            <p>Customer needs $0.67 in change. You pick the <strong>largest coin that fits</strong>: quarter (25¢), another quarter, a dime (10¢), a nickel (5¢), two pennies. You always grabbed the <strong>locally best option</strong>. That's greedy! And for US coins, it always gives the minimum number of coins.</p>
        </div>
    </div>
    <div class="fun-fact">💡 <strong>Warning:</strong> Greedy doesn't always work! With coins {1, 3, 4} and amount 6: greedy gives 4+1+1=3 coins, but optimal is 3+3=2 coins. You must PROVE the greedy choice is safe!</div>
</div>

<div class="lesson-section">
    <h3>☕ Java In Action</h3>
    <div class="lesson-code">
        <div class="lesson-code-title">📝 Activity Selection (Classic Greedy)</div>
        <pre><code>// Pick max non-overlapping activities
int maxActivities(int[][] activities) {
    // 🔑 Step 1: Sort by END time (greedy insight!)
    Arrays.sort(activities, (a, b) -> a[1] - b[1]);
    
    int count = 1;
    int lastEnd = activities[0][1];
    
    for (int i = 1; i < activities.length; i++) {
        // 🔑 Step 2: Pick if it doesn't overlap
        if (activities[i][0] >= lastEnd) {
            count++;
            lastEnd = activities[i][1];
        }
    }
    return count;
}
// Why sort by END time? The earlier an activity ends,
// the more room we leave for future activities! 🧠</code></pre>
    </div>
</div>`
    };

    function render() {
        const completed = getCompletedLessons();
        const topic = DSA_DATA.topics.find(t => t.id === currentTopic);
        const isComplete = completed.includes(currentTopic);
        const lessonFn = lessons[currentTopic];

        const sidebarHTML = DSA_DATA.topics.map(t => {
            const done = completed.includes(t.id);
            const active = t.id === currentTopic;
            return `<div class="learn-topic-item ${active ? 'active' : ''} ${done ? 'done' : ''}" data-learn-topic="${t.id}">
                <span class="learn-topic-check">${done ? '✅' : '⭕'}</span>
                <span class="learn-topic-icon">${t.icon}</span>
                <div class="learn-topic-info">
                    <span class="learn-topic-name">${t.name}</span>
                    <span class="learn-topic-diff text-xs">${t.difficulty}</span>
                </div>
            </div>`;
        }).join('');

        const topicIdx = DSA_DATA.topics.findIndex(t => t.id === currentTopic);
        const prevTopic = topicIdx > 0 ? DSA_DATA.topics[topicIdx - 1] : null;
        const nextTopic = topicIdx < DSA_DATA.topics.length - 1 ? DSA_DATA.topics[topicIdx + 1] : null;

        return `
        <div class="page-header">
            <h1>📖 <span class="text-gradient">Learn DSA</span></h1>
            <p>Master the theory first, then conquer the problems — ${completed.length}/${DSA_DATA.topics.length} lessons completed</p>
        </div>

        <div class="learn-layout">
            <div class="learn-sidebar">
                <div class="learn-sidebar-header">
                    <h4>📚 Topics</h4>
                    <span class="text-xs text-muted">${completed.length}/${DSA_DATA.topics.length}</span>
                </div>
                ${sidebarHTML}
            </div>
            <div class="learn-content">
                ${lessonFn ? lessonFn() : '<p class="text-muted">Lesson content coming soon!</p>'}

                <div class="lesson-section" style="margin-top:32px">
                    <div class="lesson-footer">
                        <button class="btn ${isComplete ? 'btn-ghost' : 'btn-primary'} btn-lg" id="mark-complete-btn">
                            ${isComplete ? '✅ Lesson Complete! Review Again?' : '✅ Mark as Complete (+25 XP)'}
                        </button>
                    </div>

                    <div class="lesson-actions">
                        <button class="btn btn-secondary" id="go-visualize-btn">🎨 Visualize It</button>
                        <button class="btn btn-accent" id="go-practice-btn">⚔️ Practice Problems</button>
                    </div>

                    <div class="lesson-nav">
                        ${prevTopic
                            ? `<button class="btn btn-ghost" data-learn-topic="${prevTopic.id}">← ${prevTopic.name}</button>`
                            : '<span></span>'}
                        ${nextTopic
                            ? `<button class="btn btn-primary" data-learn-topic="${nextTopic.id}">${nextTopic.name} →</button>`
                            : '<span></span>'}
                    </div>
                </div>
            </div>
        </div>`;
    }

    function init() {
        document.querySelectorAll('[data-learn-topic]').forEach(el => {
            el.addEventListener('click', () => {
                currentTopic = el.dataset.learnTopic;
                const container = document.getElementById('app-content');
                if (container) { container.innerHTML = render(); init(); }
                container?.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        document.getElementById('mark-complete-btn')?.addEventListener('click', () => {
            markComplete(currentTopic);
            const container = document.getElementById('app-content');
            if (container) { container.innerHTML = render(); init(); }
        });

        document.getElementById('go-visualize-btn')?.addEventListener('click', () => AQ.navigate('visualizer'));
        document.getElementById('go-practice-btn')?.addEventListener('click', () => AQ.navigate('arena'));
    }

    return { render, init };
})();

AQ.registerPage('learn', LearnPage);
