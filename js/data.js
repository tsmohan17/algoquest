/* ============================================
   AlgoQuest — DSA Content Data (Java)
   ============================================ */

const DSA_DATA = {
    /* ---------- Topics ---------- */
    topics: [
        {
            id: 'arrays', name: 'Arrays & Strings', icon: '📦', difficulty: 'beginner',
            description: 'Master the foundation of all data structures — contiguous memory, indexing, and manipulation.',
            subtopics: ['Array Traversal', 'Two Pointers', 'Sliding Window', 'Prefix Sum', 'String Manipulation'],
            problemCount: 5,
        },
        {
            id: 'linked-lists', name: 'Linked Lists', icon: '🔗', difficulty: 'beginner',
            description: 'Understand pointer-based structures, node manipulation, and list traversal patterns.',
            subtopics: ['Singly Linked List', 'Doubly Linked List', 'Fast & Slow Pointers', 'Reversal'],
            problemCount: 4,
        },
        {
            id: 'stacks-queues', name: 'Stacks & Queues', icon: '📚', difficulty: 'beginner',
            description: 'Learn LIFO and FIFO principles for sequential processing and expression evaluation.',
            subtopics: ['Stack Operations', 'Queue Operations', 'Monotonic Stack', 'Deque'],
            problemCount: 4,
        },
        {
            id: 'recursion', name: 'Recursion & Backtracking', icon: '🔄', difficulty: 'beginner',
            description: 'Break problems into sub-problems and explore all possibilities with backtracking.',
            subtopics: ['Base Case / Recursive Case', 'Memoization Intro', 'Backtracking Template', 'Permutations & Combinations'],
            problemCount: 3,
        },
        {
            id: 'sorting', name: 'Sorting Algorithms', icon: '📊', difficulty: 'intermediate',
            description: 'Compare, swap, and divide your way to ordered data. Understand time-space tradeoffs.',
            subtopics: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort'],
            problemCount: 3,
        },
        {
            id: 'searching', name: 'Searching Algorithms', icon: '🔍', difficulty: 'intermediate',
            description: 'Find elements efficiently with linear and binary search techniques.',
            subtopics: ['Linear Search', 'Binary Search', 'Search in Rotated Array', 'Binary Search on Answer'],
            problemCount: 3,
        },
        {
            id: 'trees', name: 'Trees', icon: '🌳', difficulty: 'intermediate',
            description: 'Hierarchical structures — binary trees, BST operations, and tree traversal algorithms.',
            subtopics: ['Binary Tree', 'BST Insert/Delete/Search', 'Inorder / Preorder / Postorder', 'Level Order (BFS)', 'Height & Depth'],
            problemCount: 4,
        },
        {
            id: 'heaps', name: 'Heaps & Priority Queues', icon: '⛰️', difficulty: 'intermediate',
            description: 'Efficient extraction of min/max elements and heap-based problem solving.',
            subtopics: ['Min Heap', 'Max Heap', 'Heapify', 'Kth Largest/Smallest'],
            problemCount: 2,
        },
        {
            id: 'hashing', name: 'Hash Maps & Sets', icon: '🗂️', difficulty: 'intermediate',
            description: 'O(1) lookups, frequency counting, and collision handling techniques.',
            subtopics: ['HashMap Usage', 'HashSet Usage', 'Frequency Count', 'Two Sum Pattern'],
            problemCount: 3,
        },
        {
            id: 'graphs', name: 'Graphs', icon: '🕸️', difficulty: 'advanced',
            description: 'Model relationships and connections — traversal, shortest path, and cycle detection.',
            subtopics: ['Adjacency List/Matrix', 'BFS', 'DFS', 'Dijkstra\'s Algorithm', 'Topological Sort'],
            problemCount: 3,
        },
        {
            id: 'dp', name: 'Dynamic Programming', icon: '🧩', difficulty: 'advanced',
            description: 'Optimize recursive solutions with memoization and tabulation for overlapping subproblems.',
            subtopics: ['1D DP', '2D DP', 'Knapsack', 'LCS / LIS', 'State Transitions'],
            problemCount: 4,
        },
        {
            id: 'greedy', name: 'Greedy Algorithms', icon: '💰', difficulty: 'advanced',
            description: 'Make locally optimal choices that lead to globally optimal solutions.',
            subtopics: ['Activity Selection', 'Interval Scheduling', 'Huffman Coding', 'Fractional Knapsack'],
            problemCount: 2,
        },
    ],

    /* ---------- Practice Problems (Java) ---------- */
    problems: [
        // ===== ARRAYS =====
        {
            id: 'arr-1', topic: 'arrays', title: 'Two Sum', difficulty: 'easy', xp: 20,
            description: 'Given an array of integers <code>nums</code> and an integer <code>target</code>, return the indices of the two numbers that add up to target. You may assume each input has exactly one solution.',
            examples: [
                { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] = 2 + 7 = 9' },
                { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your code here
        return new int[]{};
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
            hints: ['Think about what value you need to find for each element.', 'A HashMap can give O(1) lookup — store values you\'ve seen so far.'],
            testCases: [
                { input: '[2,7,11,15], 9', expected: '[0,1]' },
                { input: '[3,2,4], 6', expected: '[1,2]' },
                { input: '[3,3], 6', expected: '[0,1]' },
            ],
        },
        {
            id: 'arr-2', topic: 'arrays', title: 'Maximum Subarray', difficulty: 'medium', xp: 40,
            description: 'Given an integer array <code>nums</code>, find the contiguous subarray with the largest sum and return that sum.',
            examples: [
                { input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', explanation: 'Subarray [4, -1, 2, 1] has the largest sum = 6' },
            ],
            starterCode: `public class Solution {
    public int maxSubArray(int[] nums) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int maxSubArray(int[] nums) {
        int maxSum = nums[0];
        int currentSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            maxSum = Math.max(maxSum, currentSum);
        }
        return maxSum;
    }
}`,
            hints: ['This is Kadane\'s Algorithm.', 'At each position, decide: start a new subarray or extend the existing one?'],
            testCases: [
                { input: '[-2,1,-3,4,-1,2,1,-5,4]', expected: '6' },
                { input: '[1]', expected: '1' },
                { input: '[5,4,-1,7,8]', expected: '23' },
            ],
        },
        {
            id: 'arr-3', topic: 'arrays', title: 'Rotate Array', difficulty: 'medium', xp: 35,
            description: 'Given an integer array <code>nums</code>, rotate the array to the right by <code>k</code> steps.',
            examples: [
                { input: 'nums = [1,2,3,4,5,6,7], k = 3', output: '[5,6,7,1,2,3,4]' },
            ],
            starterCode: `public class Solution {
    public void rotate(int[] nums, int k) {
        // Your code here — modify nums in-place
    }
}`,
            solution: `public class Solution {
    public void rotate(int[] nums, int k) {
        k = k % nums.length;
        reverse(nums, 0, nums.length - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, nums.length - 1);
    }

    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int temp = nums[start];
            nums[start] = nums[end];
            nums[end] = temp;
            start++;
            end--;
        }
    }
}`,
            hints: ['Try the reversal approach: reverse entire array, then reverse first k, then reverse the rest.'],
            testCases: [
                { input: '[1,2,3,4,5,6,7], 3', expected: '[5,6,7,1,2,3,4]' },
                { input: '[-1,-100,3,99], 2', expected: '[3,99,-1,-100]' },
            ],
        },
        {
            id: 'arr-4', topic: 'arrays', title: 'Best Time to Buy and Sell Stock', difficulty: 'easy', xp: 20,
            description: 'Given an array <code>prices</code> where prices[i] is the price on the ith day, find the maximum profit you can achieve. You may complete at most one transaction.',
            examples: [
                { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price=1) and sell on day 5 (price=6), profit = 5' },
            ],
            starterCode: `public class Solution {
    public int maxProfit(int[] prices) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int price : prices) {
            minPrice = Math.min(minPrice, price);
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
        return maxProfit;
    }
}`,
            hints: ['Track the minimum price seen so far.', 'At each step, calculate profit if you sold today.'],
            testCases: [
                { input: '[7,1,5,3,6,4]', expected: '5' },
                { input: '[7,6,4,3,1]', expected: '0' },
            ],
        },
        {
            id: 'arr-5', topic: 'arrays', title: 'Container With Most Water', difficulty: 'medium', xp: 40,
            description: 'Given n non-negative integers where each represents a point at (i, height[i]), find two lines that together with the x-axis form a container that holds the most water.',
            examples: [
                { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
            ],
            starterCode: `public class Solution {
    public int maxArea(int[] height) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxWater = 0;
        while (left < right) {
            int water = Math.min(height[left], height[right]) * (right - left);
            maxWater = Math.max(maxWater, water);
            if (height[left] < height[right]) left++;
            else right--;
        }
        return maxWater;
    }
}`,
            hints: ['Use two pointers from both ends.', 'Move the pointer with the shorter height inward.'],
            testCases: [
                { input: '[1,8,6,2,5,4,8,3,7]', expected: '49' },
                { input: '[1,1]', expected: '1' },
            ],
        },

        // ===== LINKED LISTS =====
        {
            id: 'll-1', topic: 'linked-lists', title: 'Reverse Linked List', difficulty: 'easy', xp: 20,
            description: 'Given the head of a singly linked list, reverse the list and return the new head.',
            examples: [
                { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
            ],
            starterCode: `public class Solution {
    public ListNode reverseList(ListNode head) {
        // Your code here
        return null;
    }
}`,
            solution: `public class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
            hints: ['Use three pointers: prev, curr, and next.', 'At each step, reverse the link direction.'],
            testCases: [
                { input: '[1,2,3,4,5]', expected: '[5,4,3,2,1]' },
                { input: '[1,2]', expected: '[2,1]' },
            ],
        },
        {
            id: 'll-2', topic: 'linked-lists', title: 'Detect Cycle', difficulty: 'easy', xp: 25,
            description: 'Given the head of a linked list, determine if the linked list has a cycle in it.',
            examples: [
                { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'Tail connects to node index 1' },
            ],
            starterCode: `public class Solution {
    public boolean hasCycle(ListNode head) {
        // Your code here
        return false;
    }
}`,
            solution: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
            hints: ['Floyd\'s Tortoise and Hare algorithm.', 'If there\'s a cycle, the fast pointer will eventually meet the slow pointer.'],
            testCases: [
                { input: '[3,2,0,-4], pos=1', expected: 'true' },
                { input: '[1], pos=-1', expected: 'false' },
            ],
        },
        {
            id: 'll-3', topic: 'linked-lists', title: 'Merge Two Sorted Lists', difficulty: 'easy', xp: 20,
            description: 'Merge two sorted linked lists into one sorted list by splicing their nodes together.',
            examples: [
                { input: 'l1 = [1,2,4], l2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
            ],
            starterCode: `public class Solution {
    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        // Your code here
        return null;
    }
}`,
            solution: `public class Solution {
    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                curr.next = l1;
                l1 = l1.next;
            } else {
                curr.next = l2;
                l2 = l2.next;
            }
            curr = curr.next;
        }
        curr.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
            hints: ['Use a dummy node to simplify edge cases.', 'Compare heads of both lists and pick the smaller one.'],
            testCases: [
                { input: '[1,2,4], [1,3,4]', expected: '[1,1,2,3,4,4]' },
                { input: '[], [0]', expected: '[0]' },
            ],
        },
        {
            id: 'll-4', topic: 'linked-lists', title: 'Remove Nth Node From End', difficulty: 'medium', xp: 35,
            description: 'Given the head of a linked list, remove the nth node from the end and return its head.',
            examples: [
                { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
            ],
            starterCode: `public class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // Your code here
        return null;
    }
}`,
            solution: `public class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;
        while (fast != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
            hints: ['Use two pointers with a gap of n nodes between them.'],
            testCases: [
                { input: '[1,2,3,4,5], 2', expected: '[1,2,3,5]' },
                { input: '[1], 1', expected: '[]' },
            ],
        },

        // ===== STACKS & QUEUES =====
        {
            id: 'sq-1', topic: 'stacks-queues', title: 'Valid Parentheses', difficulty: 'easy', xp: 20,
            description: 'Given a string <code>s</code> containing just the characters (, ), {, }, [ and ], determine if the input string is valid.',
            examples: [
                { input: 's = "([])"', output: 'true' },
                { input: 's = "([)]"', output: 'false' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public boolean isValid(String s) {
        // Your code here
        return false;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return stack.isEmpty();
    }
}`,
            hints: ['Push opening brackets onto a stack.', 'For each closing bracket, check if it matches the top of the stack.'],
            testCases: [
                { input: '"()"', expected: 'true' },
                { input: '"()[]{}"', expected: 'true' },
                { input: '"(]"', expected: 'false' },
            ],
        },
        {
            id: 'sq-2', topic: 'stacks-queues', title: 'Min Stack', difficulty: 'medium', xp: 35,
            description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.',
            examples: [
                { input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()', output: '-3, 0, -2' },
            ],
            starterCode: `import java.util.*;

public class MinStack {
    // Your code here

    public MinStack() { }
    public void push(int val) { }
    public void pop() { }
    public int top() { return 0; }
    public int getMin() { return 0; }
}`,
            solution: `import java.util.*;

public class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;

    public MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }

    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }

    public void pop() {
        if (stack.peek().equals(minStack.peek())) {
            minStack.pop();
        }
        stack.pop();
    }

    public int top() { return stack.peek(); }
    public int getMin() { return minStack.peek(); }
}`,
            hints: ['Use an auxiliary stack to track minimums.', 'Push to min stack only when current value <= current min.'],
            testCases: [
                { input: 'push(-2),push(0),push(-3),getMin(),pop(),top(),getMin()', expected: '-3,0,-2' },
            ],
        },
        {
            id: 'sq-3', topic: 'stacks-queues', title: 'Implement Queue using Stacks', difficulty: 'easy', xp: 25,
            description: 'Implement a first-in-first-out (FIFO) queue using only two stacks.',
            examples: [
                { input: 'push(1), push(2), peek(), pop(), empty()', output: '1, 1, false' },
            ],
            starterCode: `import java.util.*;

public class MyQueue {
    // Your code here

    public MyQueue() { }
    public void push(int x) { }
    public int pop() { return 0; }
    public int peek() { return 0; }
    public boolean empty() { return true; }
}`,
            solution: `import java.util.*;

public class MyQueue {
    Stack<Integer> inStack = new Stack<>();
    Stack<Integer> outStack = new Stack<>();

    public MyQueue() { }

    public void push(int x) {
        inStack.push(x);
    }

    public int pop() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) outStack.push(inStack.pop());
        }
        return outStack.pop();
    }

    public int peek() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) outStack.push(inStack.pop());
        }
        return outStack.peek();
    }

    public boolean empty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }
}`,
            hints: ['Use two stacks: one for input, one for output.', 'Transfer elements between stacks to reverse order.'],
            testCases: [
                { input: 'push(1),push(2),peek(),pop(),empty()', expected: '1,1,false' },
            ],
        },
        {
            id: 'sq-4', topic: 'stacks-queues', title: 'Daily Temperatures', difficulty: 'medium', xp: 40,
            description: 'Given an array of daily temperatures, return an array where answer[i] is the number of days until a warmer temperature. If there\'s no future warmer day, put 0.',
            examples: [
                { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        // Your code here
        return new int[]{};
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] result = new int[n];
        Stack<Integer> stack = new Stack<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int idx = stack.pop();
                result[idx] = i - idx;
            }
            stack.push(i);
        }
        return result;
    }
}`,
            hints: ['Use a monotonic decreasing stack.', 'Store indices in the stack, not values.'],
            testCases: [
                { input: '[73,74,75,71,69,72,76,73]', expected: '[1,1,4,2,1,1,0,0]' },
                { input: '[30,40,50,60]', expected: '[1,1,1,0]' },
            ],
        },

        // ===== RECURSION =====
        {
            id: 'rec-1', topic: 'recursion', title: 'Generate Parentheses', difficulty: 'medium', xp: 40,
            description: 'Given n pairs of parentheses, generate all combinations of well-formed parentheses.',
            examples: [
                { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public List<String> generateParenthesis(int n) {
        // Your code here
        return new ArrayList<>();
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(result, "", 0, 0, n);
        return result;
    }

    private void backtrack(List<String> result, String current, int open, int close, int max) {
        if (current.length() == max * 2) {
            result.add(current);
            return;
        }
        if (open < max) backtrack(result, current + "(", open + 1, close, max);
        if (close < open) backtrack(result, current + ")", open, close + 1, max);
    }
}`,
            hints: ['Use backtracking with open and close counts.', 'You can add "(" if open < n, and ")" if close < open.'],
            testCases: [
                { input: '3', expected: '["((()))","(()())","(())()","()(())","()()()"]' },
                { input: '1', expected: '["()"]' },
            ],
        },
        {
            id: 'rec-2', topic: 'recursion', title: 'Subsets', difficulty: 'medium', xp: 35,
            description: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
            examples: [
                { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        // Your code here
        return new ArrayList<>();
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(result, new ArrayList<>(), nums, 0);
        return result;
    }

    private void backtrack(List<List<Integer>> result, List<Integer> temp, int[] nums, int start) {
        result.add(new ArrayList<>(temp));
        for (int i = start; i < nums.length; i++) {
            temp.add(nums[i]);
            backtrack(result, temp, nums, i + 1);
            temp.remove(temp.size() - 1);
        }
    }
}`,
            hints: ['At each step, either include or exclude the current element.', 'Use a start index to avoid duplicates.'],
            testCases: [
                { input: '[1,2,3]', expected: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
                { input: '[0]', expected: '[[],[0]]' },
            ],
        },
        {
            id: 'rec-3', topic: 'recursion', title: 'Permutations', difficulty: 'medium', xp: 35,
            description: 'Given an array nums of distinct integers, return all possible permutations.',
            examples: [
                { input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public List<List<Integer>> permute(int[] nums) {
        // Your code here
        return new ArrayList<>();
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(result, new ArrayList<>(), nums);
        return result;
    }

    private void backtrack(List<List<Integer>> result, List<Integer> temp, int[] nums) {
        if (temp.size() == nums.length) {
            result.add(new ArrayList<>(temp));
            return;
        }
        for (int num : nums) {
            if (temp.contains(num)) continue;
            temp.add(num);
            backtrack(result, temp, nums);
            temp.remove(temp.size() - 1);
        }
    }
}`,
            hints: ['For each position, try every unused element.', 'Remove the element after recursive call (backtrack).'],
            testCases: [
                { input: '[1,2,3]', expected: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
                { input: '[0,1]', expected: '[[0,1],[1,0]]' },
            ],
        },

        // ===== SORTING =====
        {
            id: 'sort-1', topic: 'sorting', title: 'Sort an Array (Merge Sort)', difficulty: 'medium', xp: 40,
            description: 'Implement Merge Sort to sort an array of integers in ascending order.',
            examples: [
                { input: 'nums = [5,2,3,1]', output: '[1,2,3,5]' },
            ],
            starterCode: `public class Solution {
    public int[] sortArray(int[] nums) {
        // Implement Merge Sort here
        return nums;
    }
}`,
            solution: `public class Solution {
    public int[] sortArray(int[] nums) {
        if (nums.length <= 1) return nums;
        mergeSort(nums, 0, nums.length - 1);
        return nums;
    }

    private void mergeSort(int[] arr, int l, int r) {
        if (l < r) {
            int mid = l + (r - l) / 2;
            mergeSort(arr, l, mid);
            mergeSort(arr, mid + 1, r);
            merge(arr, l, mid, r);
        }
    }

    private void merge(int[] arr, int l, int mid, int r) {
        int[] left = new int[mid - l + 1];
        int[] right = new int[r - mid];
        System.arraycopy(arr, l, left, 0, left.length);
        System.arraycopy(arr, mid + 1, right, 0, right.length);
        int i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
            arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
        }
        while (i < left.length) arr[k++] = left[i++];
        while (j < right.length) arr[k++] = right[j++];
    }
}`,
            hints: ['Divide the array into halves recursively.', 'Merge two sorted halves back together.'],
            testCases: [
                { input: '[5,2,3,1]', expected: '[1,2,3,5]' },
                { input: '[5,1,1,2,0,0]', expected: '[0,0,1,1,2,5]' },
            ],
        },
        {
            id: 'sort-2', topic: 'sorting', title: 'Kth Largest Element', difficulty: 'medium', xp: 40,
            description: 'Find the kth largest element in an unsorted array. Note: it\'s the kth largest in sorted order, not kth distinct.',
            examples: [
                { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int findKthLargest(int[] nums, int k) {
        // Your code here
        return 0;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}`,
            hints: ['Use a min-heap of size k.', 'After processing all elements, the top of heap is the kth largest.'],
            testCases: [
                { input: '[3,2,1,5,6,4], 2', expected: '5' },
                { input: '[3,2,3,1,2,4,5,5,6], 4', expected: '4' },
            ],
        },
        {
            id: 'sort-3', topic: 'sorting', title: 'Merge Intervals', difficulty: 'medium', xp: 35,
            description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals.',
            examples: [
                { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int[][] merge(int[][] intervals) {
        // Your code here
        return new int[][]{};
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
        List<int[]> merged = new ArrayList<>();
        for (int[] interval : intervals) {
            if (merged.isEmpty() || merged.get(merged.size()-1)[1] < interval[0]) {
                merged.add(interval);
            } else {
                merged.get(merged.size()-1)[1] = Math.max(merged.get(merged.size()-1)[1], interval[1]);
            }
        }
        return merged.toArray(new int[0][]);
    }
}`,
            hints: ['Sort intervals by start time first.', 'If current interval overlaps with the last merged one, merge them.'],
            testCases: [
                { input: '[[1,3],[2,6],[8,10],[15,18]]', expected: '[[1,6],[8,10],[15,18]]' },
                { input: '[[1,4],[4,5]]', expected: '[[1,5]]' },
            ],
        },

        // ===== SEARCHING =====
        {
            id: 'search-1', topic: 'searching', title: 'Binary Search', difficulty: 'easy', xp: 15,
            description: 'Given a sorted array of integers and a target value, return the index if found, otherwise return -1.',
            examples: [
                { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
            ],
            starterCode: `public class Solution {
    public int search(int[] nums, int target) {
        // Your code here
        return -1;
    }
}`,
            solution: `public class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
            hints: ['Check the middle element. If target is larger, search right half; if smaller, search left half.'],
            testCases: [
                { input: '[-1,0,3,5,9,12], 9', expected: '4' },
                { input: '[-1,0,3,5,9,12], 2', expected: '-1' },
            ],
        },
        {
            id: 'search-2', topic: 'searching', title: 'Search in Rotated Sorted Array', difficulty: 'medium', xp: 45,
            description: 'Given a rotated sorted array and a target, return the index of target or -1 if not found. You must achieve O(log n) runtime.',
            examples: [
                { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
            ],
            starterCode: `public class Solution {
    public int search(int[] nums, int target) {
        // Your code here
        return -1;
    }
}`,
            solution: `public class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) right = mid - 1;
                else left = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[right]) left = mid + 1;
                else right = mid - 1;
            }
        }
        return -1;
    }
}`,
            hints: ['One half of the array is always sorted.', 'Determine which half is sorted and check if target falls in that range.'],
            testCases: [
                { input: '[4,5,6,7,0,1,2], 0', expected: '4' },
                { input: '[4,5,6,7,0,1,2], 3', expected: '-1' },
            ],
        },
        {
            id: 'search-3', topic: 'searching', title: 'First and Last Position', difficulty: 'medium', xp: 35,
            description: 'Given a sorted array, find the starting and ending position of a given target value. If not found, return [-1, -1]. Must be O(log n).',
            examples: [
                { input: 'nums = [5,7,7,8,8,10], target = 8', output: '[3, 4]' },
            ],
            starterCode: `public class Solution {
    public int[] searchRange(int[] nums, int target) {
        // Your code here
        return new int[]{-1, -1};
    }
}`,
            solution: `public class Solution {
    public int[] searchRange(int[] nums, int target) {
        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};
    }

    private int findBound(int[] nums, int target, boolean isFirst) {
        int left = 0, right = nums.length - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                result = mid;
                if (isFirst) right = mid - 1;
                else left = mid + 1;
            } else if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return result;
    }
}`,
            hints: ['Use binary search twice: once to find the first occurrence, once for the last.'],
            testCases: [
                { input: '[5,7,7,8,8,10], 8', expected: '[3,4]' },
                { input: '[5,7,7,8,8,10], 6', expected: '[-1,-1]' },
            ],
        },

        // ===== TREES =====
        {
            id: 'tree-1', topic: 'trees', title: 'Maximum Depth of Binary Tree', difficulty: 'easy', xp: 20,
            description: 'Given the root of a binary tree, return its maximum depth (number of nodes along the longest path from root to leaf).',
            examples: [
                { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
            ],
            starterCode: `public class Solution {
    public int maxDepth(TreeNode root) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
            hints: ['Use recursion — depth = 1 + max(left depth, right depth).', 'Base case: null node has depth 0.'],
            testCases: [
                { input: '[3,9,20,null,null,15,7]', expected: '3' },
                { input: '[1,null,2]', expected: '2' },
            ],
        },
        {
            id: 'tree-2', topic: 'trees', title: 'Validate BST', difficulty: 'medium', xp: 40,
            description: 'Given the root of a binary tree, determine if it is a valid Binary Search Tree (BST).',
            examples: [
                { input: 'root = [2,1,3]', output: 'true' },
                { input: 'root = [5,1,4,null,null,3,6]', output: 'false' },
            ],
            starterCode: `public class Solution {
    public boolean isValidBST(TreeNode root) {
        // Your code here
        return false;
    }
}`,
            solution: `public class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}`,
            hints: ['Each node must be within a valid range.', 'Pass min and max bounds down the recursion.'],
            testCases: [
                { input: '[2,1,3]', expected: 'true' },
                { input: '[5,1,4,null,null,3,6]', expected: 'false' },
            ],
        },
        {
            id: 'tree-3', topic: 'trees', title: 'Level Order Traversal', difficulty: 'medium', xp: 35,
            description: 'Given the root of a binary tree, return the level order traversal of its node values (i.e., from left to right, level by level).',
            examples: [
                { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        // Your code here
        return new ArrayList<>();
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            int size = queue.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            result.add(level);
        }
        return result;
    }
}`,
            hints: ['Use BFS with a queue.', 'Process all nodes at the current level before moving to the next.'],
            testCases: [
                { input: '[3,9,20,null,null,15,7]', expected: '[[3],[9,20],[15,7]]' },
                { input: '[1]', expected: '[[1]]' },
            ],
        },
        {
            id: 'tree-4', topic: 'trees', title: 'Lowest Common Ancestor', difficulty: 'medium', xp: 40,
            description: 'Given a binary tree, find the lowest common ancestor (LCA) of two given nodes p and q.',
            examples: [
                { input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1', output: '3' },
            ],
            starterCode: `public class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        // Your code here
        return null;
    }
}`,
            solution: `public class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`,
            hints: ['If both left and right subtrees return non-null, current node is the LCA.', 'If one side is null, return the other.'],
            testCases: [
                { input: '[3,5,1,6,2,0,8], p=5, q=1', expected: '3' },
                { input: '[3,5,1,6,2,0,8], p=5, q=4', expected: '5' },
            ],
        },

        // ===== HASHING =====
        {
            id: 'hash-1', topic: 'hashing', title: 'Group Anagrams', difficulty: 'medium', xp: 35,
            description: 'Given an array of strings, group the anagrams together.',
            examples: [
                { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Your code here
        return new ArrayList<>();
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
            hints: ['Anagrams have the same sorted character sequence.', 'Use sorted string as HashMap key.'],
            testCases: [
                { input: '["eat","tea","tan","ate","nat","bat"]', expected: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
                { input: '[""]', expected: '[[""]]' },
            ],
        },
        {
            id: 'hash-2', topic: 'hashing', title: 'Top K Frequent Elements', difficulty: 'medium', xp: 35,
            description: 'Given an integer array and an integer k, return the k most frequent elements.',
            examples: [
                { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // Your code here
        return new int[]{};
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int n : nums) count.merge(n, 1, Integer::sum);

        PriorityQueue<Map.Entry<Integer, Integer>> heap =
            new PriorityQueue<>((a, b) -> a.getValue() - b.getValue());

        for (var entry : count.entrySet()) {
            heap.offer(entry);
            if (heap.size() > k) heap.poll();
        }

        int[] result = new int[k];
        for (int i = 0; i < k; i++) result[i] = heap.poll().getKey();
        return result;
    }
}`,
            hints: ['Count frequencies with a HashMap.', 'Use a min-heap of size k to find the top k.'],
            testCases: [
                { input: '[1,1,1,2,2,3], 2', expected: '[1,2]' },
                { input: '[1], 1', expected: '[1]' },
            ],
        },
        {
            id: 'hash-3', topic: 'hashing', title: 'Longest Consecutive Sequence', difficulty: 'medium', xp: 40,
            description: 'Given an unsorted array of integers, find the length of the longest consecutive elements sequence in O(n) time.',
            examples: [
                { input: 'nums = [100,4,200,1,3,2]', output: '4', explanation: 'Longest consecutive sequence is [1,2,3,4]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int longestConsecutive(int[] nums) {
        // Your code here
        return 0;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int n : nums) set.add(n);
        int longest = 0;
        for (int n : set) {
            if (!set.contains(n - 1)) {
                int length = 1;
                while (set.contains(n + length)) length++;
                longest = Math.max(longest, length);
            }
        }
        return longest;
    }
}`,
            hints: ['Put all numbers in a HashSet.', 'Only start counting from numbers that have no predecessor (n-1 not in set).'],
            testCases: [
                { input: '[100,4,200,1,3,2]', expected: '4' },
                { input: '[0,3,7,2,5,8,4,6,0,1]', expected: '9' },
            ],
        },

        // ===== HEAPS =====
        {
            id: 'heap-1', topic: 'heaps', title: 'Find Median from Data Stream', difficulty: 'hard', xp: 60,
            description: 'Design a data structure that supports adding integers and finding the median of all elements added so far.',
            examples: [
                { input: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()', output: '1.5, 2.0' },
            ],
            starterCode: `import java.util.*;

public class MedianFinder {
    // Your code here

    public MedianFinder() { }
    public void addNum(int num) { }
    public double findMedian() { return 0.0; }
}`,
            solution: `import java.util.*;

public class MedianFinder {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();

    public MedianFinder() { }

    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
            hints: ['Use two heaps: a max-heap for the lower half, a min-heap for the upper half.', 'Keep them balanced so their sizes differ by at most 1.'],
            testCases: [
                { input: 'add(1),add(2),median(),add(3),median()', expected: '1.5,2.0' },
            ],
        },
        {
            id: 'heap-2', topic: 'heaps', title: 'Merge K Sorted Lists', difficulty: 'hard', xp: 55,
            description: 'Merge k sorted linked lists into one sorted linked list.',
            examples: [
                { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        // Your code here
        return null;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
        for (ListNode node : lists) {
            if (node != null) pq.offer(node);
        }
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        while (!pq.isEmpty()) {
            ListNode min = pq.poll();
            curr.next = min;
            curr = curr.next;
            if (min.next != null) pq.offer(min.next);
        }
        return dummy.next;
    }
}`,
            hints: ['Use a min-heap to always pick the smallest head among all lists.', 'After picking a node, add its next node to the heap.'],
            testCases: [
                { input: '[[1,4,5],[1,3,4],[2,6]]', expected: '[1,1,2,3,4,4,5,6]' },
            ],
        },

        // ===== GRAPHS =====
        {
            id: 'graph-1', topic: 'graphs', title: 'Number of Islands', difficulty: 'medium', xp: 40,
            description: 'Given a 2D grid of "1"s (land) and "0"s (water), count the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.',
            examples: [
                { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3' },
            ],
            starterCode: `public class Solution {
    public int numIslands(char[][] grid) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }

    private void dfs(char[][] grid, int i, int j) {
        if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || grid[i][j] != '1') return;
        grid[i][j] = '0';
        dfs(grid, i+1, j);
        dfs(grid, i-1, j);
        dfs(grid, i, j+1);
        dfs(grid, i, j-1);
    }
}`,
            hints: ['Use DFS/BFS to explore and mark all connected land cells.', 'Each time you find an unvisited "1", it\'s a new island.'],
            testCases: [
                { input: '[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', expected: '1' },
                { input: '[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', expected: '3' },
            ],
        },
        {
            id: 'graph-2', topic: 'graphs', title: 'Course Schedule', difficulty: 'medium', xp: 45,
            description: 'There are numCourses courses labeled from 0 to numCourses-1. Prerequisites are given as pairs [a, b] meaning you must take b before a. Determine if you can finish all courses.',
            examples: [
                { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true' },
                { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        // Your code here
        return false;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] inDegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        for (int[] pre : prerequisites) {
            adj.get(pre[1]).add(pre[0]);
            inDegree[pre[0]]++;
        }
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }
        int count = 0;
        while (!queue.isEmpty()) {
            int course = queue.poll();
            count++;
            for (int next : adj.get(course)) {
                if (--inDegree[next] == 0) queue.offer(next);
            }
        }
        return count == numCourses;
    }
}`,
            hints: ['This is cycle detection in a directed graph.', 'Use topological sort (BFS with in-degree) — if all nodes are processed, no cycle exists.'],
            testCases: [
                { input: '2, [[1,0]]', expected: 'true' },
                { input: '2, [[1,0],[0,1]]', expected: 'false' },
            ],
        },
        {
            id: 'graph-3', topic: 'graphs', title: 'Clone Graph', difficulty: 'medium', xp: 40,
            description: 'Given a reference to a node in a connected undirected graph, return a deep copy (clone) of the graph.',
            examples: [
                { input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]', output: '[[2,4],[1,3],[2,4],[1,3]]' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public Node cloneGraph(Node node) {
        // Your code here
        return null;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    private Map<Node, Node> visited = new HashMap<>();

    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (visited.containsKey(node)) return visited.get(node);
        Node clone = new Node(node.val, new ArrayList<>());
        visited.put(node, clone);
        for (Node neighbor : node.neighbors) {
            clone.neighbors.add(cloneGraph(neighbor));
        }
        return clone;
    }
}`,
            hints: ['Use a HashMap to track already cloned nodes.', 'Use DFS — for each node, clone it and recursively clone its neighbors.'],
            testCases: [
                { input: '[[2,4],[1,3],[2,4],[1,3]]', expected: '[[2,4],[1,3],[2,4],[1,3]]' },
            ],
        },

        // ===== DYNAMIC PROGRAMMING =====
        {
            id: 'dp-1', topic: 'dp', title: 'Climbing Stairs', difficulty: 'easy', xp: 20,
            description: 'You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. How many distinct ways can you reach the top?',
            examples: [
                { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1' },
            ],
            starterCode: `public class Solution {
    public int climbStairs(int n) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }
}`,
            hints: ['This is the Fibonacci sequence!', 'dp[i] = dp[i-1] + dp[i-2]'],
            testCases: [
                { input: '2', expected: '2' },
                { input: '3', expected: '3' },
                { input: '5', expected: '8' },
            ],
        },
        {
            id: 'dp-2', topic: 'dp', title: 'Longest Common Subsequence', difficulty: 'medium', xp: 45,
            description: 'Given two strings text1 and text2, return the length of their longest common subsequence.',
            examples: [
                { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'LCS is "ace"' },
            ],
            starterCode: `public class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i-1) == text2.charAt(j-1)) {
                    dp[i][j] = dp[i-1][j-1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
                }
            }
        }
        return dp[m][n];
    }
}`,
            hints: ['Use a 2D DP table.', 'If characters match, dp[i][j] = dp[i-1][j-1] + 1. Otherwise, take the max of skipping either character.'],
            testCases: [
                { input: '"abcde", "ace"', expected: '3' },
                { input: '"abc", "abc"', expected: '3' },
                { input: '"abc", "def"', expected: '0' },
            ],
        },
        {
            id: 'dp-3', topic: 'dp', title: '0/1 Knapsack', difficulty: 'medium', xp: 45,
            description: 'Given weights and values of n items, put these items in a knapsack of capacity W to get the maximum total value.',
            examples: [
                { input: 'weights = [1,3,4,5], values = [1,4,5,7], W = 7', output: '9', explanation: 'Take items with weights 3 and 4 (values 4+5=9)' },
            ],
            starterCode: `public class Solution {
    public int knapsack(int[] weights, int[] values, int W) {
        // Your code here
        return 0;
    }
}`,
            solution: `public class Solution {
    public int knapsack(int[] weights, int[] values, int W) {
        int n = weights.length;
        int[][] dp = new int[n + 1][W + 1];
        for (int i = 1; i <= n; i++) {
            for (int w = 0; w <= W; w++) {
                dp[i][w] = dp[i-1][w];
                if (weights[i-1] <= w) {
                    dp[i][w] = Math.max(dp[i][w], dp[i-1][w - weights[i-1]] + values[i-1]);
                }
            }
        }
        return dp[n][W];
    }
}`,
            hints: ['For each item, decide: include it or skip it.', 'dp[i][w] = max(skip item i, include item i if weight allows).'],
            testCases: [
                { input: '[1,3,4,5], [1,4,5,7], 7', expected: '9' },
            ],
        },
        {
            id: 'dp-4', topic: 'dp', title: 'Coin Change', difficulty: 'medium', xp: 40,
            description: 'Given coins of different denominations and a total amount, return the fewest number of coins to make up that amount. Return -1 if impossible.',
            examples: [
                { input: 'coins = [1,5,10,25], amount = 30', output: '2', explanation: '25 + 5 = 30' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        // Your code here
        return -1;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
            hints: ['dp[i] = minimum coins to make amount i.', 'For each amount, try each coin and take the minimum.'],
            testCases: [
                { input: '[1,5,10,25], 30', expected: '2' },
                { input: '[2], 3', expected: '-1' },
                { input: '[1], 0', expected: '0' },
            ],
        },

        // ===== GREEDY =====
        {
            id: 'greedy-1', topic: 'greedy', title: 'Jump Game', difficulty: 'medium', xp: 35,
            description: 'Given an array where each element represents the max jump length from that position, determine if you can reach the last index.',
            examples: [
                { input: 'nums = [2,3,1,1,4]', output: 'true' },
                { input: 'nums = [3,2,1,0,4]', output: 'false' },
            ],
            starterCode: `public class Solution {
    public boolean canJump(int[] nums) {
        // Your code here
        return false;
    }
}`,
            solution: `public class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
        }
        return true;
    }
}`,
            hints: ['Track the farthest index you can reach.', 'If current index > maxReach, you\'re stuck.'],
            testCases: [
                { input: '[2,3,1,1,4]', expected: 'true' },
                { input: '[3,2,1,0,4]', expected: 'false' },
            ],
        },
        {
            id: 'greedy-2', topic: 'greedy', title: 'Activity Selection', difficulty: 'medium', xp: 35,
            description: 'Given n activities with start and end times, find the maximum number of non-overlapping activities.',
            examples: [
                { input: 'start = [1,3,0,5,8,5], end = [2,4,6,7,9,9]', output: '4' },
            ],
            starterCode: `import java.util.*;

public class Solution {
    public int maxActivities(int[] start, int[] end) {
        // Your code here
        return 0;
    }
}`,
            solution: `import java.util.*;

public class Solution {
    public int maxActivities(int[] start, int[] end) {
        int n = start.length;
        int[][] activities = new int[n][2];
        for (int i = 0; i < n; i++) {
            activities[i] = new int[]{start[i], end[i]};
        }
        Arrays.sort(activities, (a, b) -> a[1] - b[1]);
        int count = 1, lastEnd = activities[0][1];
        for (int i = 1; i < n; i++) {
            if (activities[i][0] >= lastEnd) {
                count++;
                lastEnd = activities[i][1];
            }
        }
        return count;
    }
}`,
            hints: ['Sort activities by end time.', 'Greedily pick the activity that ends earliest and doesn\'t overlap.'],
            testCases: [
                { input: '[1,3,0,5,8,5], [2,4,6,7,9,9]', expected: '4' },
            ],
        },
    ],

    /* ---------- Quiz Questions ---------- */
    quizQuestions: [
        // Data Structures
        { id: 'q1', category: 'Data Structures', question: 'What is the time complexity of accessing an element in an array by index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 0, explanation: 'Arrays provide O(1) random access because elements are stored in contiguous memory and can be accessed directly via index arithmetic.' },
        { id: 'q2', category: 'Data Structures', question: 'Which data structure uses LIFO (Last In, First Out) ordering?', options: ['Queue', 'Stack', 'Linked List', 'Array'], correct: 1, explanation: 'A Stack follows LIFO — the last element pushed is the first one popped.' },
        { id: 'q3', category: 'Data Structures', question: 'What is the worst-case time complexity of inserting into a hash table?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correct: 2, explanation: 'In the worst case (all keys hash to the same bucket), insertion degrades to O(n) due to collision chain traversal.' },
        { id: 'q4', category: 'Data Structures', question: 'In a Binary Search Tree, the left child is always:', options: ['Greater than parent', 'Less than parent', 'Equal to parent', 'None of these'], correct: 1, explanation: 'In a BST, all left subtree values are less than the parent node\'s value.' },
        { id: 'q5', category: 'Data Structures', question: 'Which data structure is best for implementing BFS?', options: ['Stack', 'Queue', 'Priority Queue', 'Array'], correct: 1, explanation: 'BFS uses a Queue to process nodes level by level in FIFO order.' },
        { id: 'q6', category: 'Data Structures', question: 'What is the maximum number of children a node in a Binary Tree can have?', options: ['1', '2', '3', 'Unlimited'], correct: 1, explanation: 'By definition, each node in a binary tree has at most 2 children (left and right).' },
        { id: 'q7', category: 'Data Structures', question: 'Which Java class implements a min-heap?', options: ['TreeSet', 'PriorityQueue', 'Stack', 'LinkedList'], correct: 1, explanation: 'Java\'s PriorityQueue is a min-heap by default — it always dequeues the smallest element.' },
        { id: 'q8', category: 'Data Structures', question: 'What is the space complexity of an adjacency matrix for a graph with V vertices?', options: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E)'], correct: 2, explanation: 'An adjacency matrix requires a V×V 2D array regardless of the number of edges.' },
        { id: 'q9', category: 'Data Structures', question: 'Which data structure would you use to check if a word exists in a dictionary most efficiently?', options: ['Array', 'Linked List', 'Trie', 'Stack'], correct: 2, explanation: 'A Trie provides O(m) lookup where m is the word length, making it ideal for dictionary operations.' },
        { id: 'q10', category: 'Data Structures', question: 'Inserting at the beginning of a singly linked list takes:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 0, explanation: 'Just create a new node, point it to the current head, and update the head reference — O(1).' },

        // Algorithms
        { id: 'q11', category: 'Algorithms', question: 'What is the time complexity of Merge Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correct: 1, explanation: 'Merge Sort divides the array in half (log n levels) and merges each level in O(n) time → O(n log n).' },
        { id: 'q12', category: 'Algorithms', question: 'Which sorting algorithm has the best average case but O(n²) worst case?', options: ['Merge Sort', 'Bubble Sort', 'Quick Sort', 'Insertion Sort'], correct: 2, explanation: 'Quick Sort averages O(n log n) but can degrade to O(n²) with poor pivot choices (e.g., already sorted data).' },
        { id: 'q13', category: 'Algorithms', question: 'What does Dijkstra\'s algorithm find?', options: ['Minimum spanning tree', 'Shortest path from source to all vertices', 'Longest path', 'All connected components'], correct: 1, explanation: 'Dijkstra\'s finds the shortest path from a single source to all other vertices in a weighted graph (non-negative weights).' },
        { id: 'q14', category: 'Algorithms', question: 'BFS finds the shortest path in:', options: ['Weighted graphs', 'Unweighted graphs', 'Both', 'Neither'], correct: 1, explanation: 'BFS guarantees shortest path only in unweighted graphs where each edge has equal cost.' },
        { id: 'q15', category: 'Algorithms', question: 'Which approach does Dynamic Programming use?', options: ['Divide and Conquer only', 'Greedy choices', 'Optimal substructure + overlapping subproblems', 'Random sampling'], correct: 2, explanation: 'DP applies when a problem has optimal substructure (optimal solution builds on optimal sub-solutions) and overlapping subproblems (same sub-problems recur).' },
        { id: 'q16', category: 'Algorithms', question: 'What is the time complexity of binary search?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correct: 2, explanation: 'Binary search halves the search space each step, resulting in O(log n) comparisons.' },
        { id: 'q17', category: 'Algorithms', question: 'Which traversal of a BST gives sorted order?', options: ['Preorder', 'Inorder', 'Postorder', 'Level order'], correct: 1, explanation: 'Inorder traversal (Left → Root → Right) of a BST visits nodes in ascending order.' },
        { id: 'q18', category: 'Algorithms', question: 'What technique does Kadane\'s Algorithm use?', options: ['Divide and Conquer', 'Dynamic Programming', 'Greedy', 'Backtracking'], correct: 1, explanation: 'Kadane\'s uses DP — at each position, it decides whether to extend the existing subarray or start a new one.' },

        // Complexity Analysis
        { id: 'q19', category: 'Complexity Analysis', question: 'What is O(1) space complexity called?', options: ['Linear space', 'Constant space', 'Logarithmic space', 'Quadratic space'], correct: 1, explanation: 'O(1) means the algorithm uses a fixed amount of extra space regardless of input size — constant space.' },
        { id: 'q20', category: 'Complexity Analysis', question: 'If an algorithm has a loop inside a loop, each going to n, what is the time complexity?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2n)'], correct: 2, explanation: 'Two nested loops each running n times = n × n = O(n²).' },
        { id: 'q21', category: 'Complexity Analysis', question: 'What is the space complexity of a recursive function with depth n?', options: ['O(1)', 'O(n)', 'O(log n)', 'Depends on the function'], correct: 3, explanation: 'The call stack depth determines space usage. It could be O(n) for linear recursion, O(log n) for balanced divide-and-conquer, etc.' },
        { id: 'q22', category: 'Complexity Analysis', question: 'Which is faster: O(n log n) or O(n²)?', options: ['O(n²)', 'O(n log n)', 'They are equal', 'Depends on n'], correct: 1, explanation: 'O(n log n) grows much slower than O(n²) for large n. For example, at n=1000: n log n ≈ 10,000 vs n² = 1,000,000.' },
        { id: 'q23', category: 'Complexity Analysis', question: 'What is the amortized time complexity of ArrayList.add() in Java?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 0, explanation: 'Although resizing occasionally costs O(n), the cost is distributed across all adds, giving O(1) amortized.' },

        // Code Output
        { id: 'q24', category: 'Code Output', question: 'What does this Java code print?\n\nint[] arr = {1, 2, 3};\nSystem.out.println(arr.length);', options: ['2', '3', '4', 'Error'], correct: 1, explanation: 'The array has 3 elements, so arr.length returns 3.' },
        { id: 'q25', category: 'Code Output', question: 'What is the output?\n\nStack<Integer> s = new Stack<>();\ns.push(1); s.push(2); s.push(3);\nSystem.out.println(s.pop());', options: ['1', '2', '3', 'Error'], correct: 2, explanation: 'Stack follows LIFO. The last pushed element (3) is the first to be popped.' },
        { id: 'q26', category: 'Code Output', question: 'What is the output?\n\nString s = "hello";\nSystem.out.println(s.charAt(1));', options: ['h', 'e', 'l', 'o'], correct: 1, explanation: 'String indexing is 0-based. charAt(1) returns the second character "e".' },
        { id: 'q27', category: 'Code Output', question: 'What does this return for n=5?\n\nint fib(int n) {\n  if (n <= 1) return n;\n  return fib(n-1) + fib(n-2);\n}', options: ['3', '5', '8', '13'], correct: 1, explanation: 'fib(5) = fib(4) + fib(3) = 3 + 2 = 5. The Fibonacci sequence: 0, 1, 1, 2, 3, 5...' },
        { id: 'q28', category: 'Code Output', question: 'What is the time complexity of this code?\n\nfor (int i = n; i > 0; i /= 2) {\n  System.out.println(i);\n}', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], correct: 2, explanation: 'The loop variable is halved each iteration, so it runs log₂(n) times → O(log n).' },
        { id: 'q29', category: 'Code Output', question: 'What does Arrays.sort() use internally for primitive arrays in Java?', options: ['Merge Sort', 'Quick Sort (Dual-Pivot)', 'Heap Sort', 'Tim Sort'], correct: 1, explanation: 'Java uses Dual-Pivot Quicksort for primitive arrays. For objects, it uses Tim Sort (a hybrid merge/insertion sort).' },
        { id: 'q30', category: 'Code Output', question: 'HashMap.get() returns what if the key doesn\'t exist?', options: ['0', 'false', 'null', 'throws Exception'], correct: 2, explanation: 'HashMap.get() returns null for missing keys. Use getOrDefault() to provide a fallback value.' },

        // More Data Structures
        { id: 'q31', category: 'Data Structures', question: 'What is the time complexity of deleting a node from the middle of a singly linked list (given the node)?', options: ['O(1)', 'O(n)', 'O(log n)', 'Not possible'], correct: 1, explanation: 'In a singly linked list, you need to traverse to find the previous node to update its pointer, making it O(n).' },
        { id: 'q32', category: 'Data Structures', question: 'A complete binary tree with n nodes has height:', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(√n)'], correct: 1, explanation: 'A complete binary tree is balanced, so its height is O(log n). Specifically, ⌊log₂(n)⌋.' },
        { id: 'q33', category: 'Algorithms', question: 'What is the best-case time complexity of Bubble Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], correct: 0, explanation: 'With an optimized flag that stops when no swaps occur, Bubble Sort on an already sorted array runs in O(n).' },
        { id: 'q34', category: 'Algorithms', question: 'Topological sort is possible only for:', options: ['Undirected graphs', 'DAGs (Directed Acyclic Graphs)', 'Cyclic graphs', 'Weighted graphs'], correct: 1, explanation: 'Topological ordering requires a DAG — cycles make it impossible to define a valid ordering.' },
        { id: 'q35', category: 'Algorithms', question: 'The two-pointer technique is most useful for:', options: ['Unordered data', 'Sorted arrays and linked lists', 'Graph problems', 'Tree traversals'], correct: 1, explanation: 'Two pointers work best on sorted data — one from start, one from end — to find pairs or segments efficiently.' },

        // More questions
        { id: 'q36', category: 'Data Structures', question: 'Which Java collection maintains insertion order and allows duplicates?', options: ['HashSet', 'ArrayList', 'TreeSet', 'HashMap'], correct: 1, explanation: 'ArrayList maintains insertion order and allows duplicate elements. Sets do not allow duplicates.' },
        { id: 'q37', category: 'Algorithms', question: 'What is memoization?', options: ['Sorting technique', 'Caching results of expensive function calls', 'Graph traversal', 'Memory allocation strategy'], correct: 1, explanation: 'Memoization stores results of expensive computations to avoid redundant calculations in recursive algorithms.' },
        { id: 'q38', category: 'Complexity Analysis', question: 'What is the space complexity of BFS on a graph?', options: ['O(1)', 'O(V)', 'O(E)', 'O(V + E)'], correct: 1, explanation: 'BFS uses a queue that in the worst case holds O(V) vertices (e.g., all vertices at the same level).' },
        { id: 'q39', category: 'Data Structures', question: 'A deque (double-ended queue) supports efficient operations at:', options: ['Front only', 'Back only', 'Both front and back', 'Middle'], correct: 2, explanation: 'A deque allows O(1) insertion and deletion at both the front and back ends.' },
        { id: 'q40', category: 'Algorithms', question: 'What strategy does a greedy algorithm use?', options: ['Explore all possibilities', 'Make locally optimal choices', 'Random decisions', 'Work backwards from the solution'], correct: 1, explanation: 'Greedy algorithms make the best local choice at each step, hoping it leads to a global optimum.' },
        { id: 'q41', category: 'Code Output', question: 'What is the output?\n\nLinkedList<Integer> list = new LinkedList<>();\nlist.add(1); list.add(2); list.addFirst(0);\nSystem.out.println(list);', options: ['[1, 2, 0]', '[0, 1, 2]', '[0, 2, 1]', 'Error'], correct: 1, explanation: 'addFirst(0) inserts 0 at the beginning. The list becomes [0, 1, 2].' },
        { id: 'q42', category: 'Algorithms', question: 'Which algorithm is used for finding the shortest path in an unweighted graph?', options: ['DFS', 'BFS', 'Dijkstra', 'Bellman-Ford'], correct: 1, explanation: 'BFS naturally finds the shortest path in unweighted graphs since it explores level by level.' },
        { id: 'q43', category: 'Complexity Analysis', question: 'What is the time complexity of inserting into a balanced BST?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correct: 2, explanation: 'In a balanced BST, the height is O(log n), and insertion follows a path from root to leaf.' },
        { id: 'q44', category: 'Data Structures', question: 'Which of these is NOT a self-balancing BST?', options: ['AVL Tree', 'Red-Black Tree', 'B-Tree', 'Binary Heap'], correct: 3, explanation: 'A Binary Heap is a complete binary tree used for priority queues — it is not a BST.' },
        { id: 'q45', category: 'Algorithms', question: 'What is the time complexity of the Euclidean algorithm for GCD?', options: ['O(n)', 'O(log(min(a,b)))', 'O(a+b)', 'O(1)'], correct: 1, explanation: 'The Euclidean algorithm has O(log(min(a,b))) time complexity due to rapid reduction through modulo.' },
        { id: 'q46', category: 'Code Output', question: 'What happens when you call Collections.sort() on a List in Java?', options: ['Sorts using QuickSort', 'Sorts using TimSort', 'Sorts using MergeSort only', 'Throws error'], correct: 1, explanation: 'Java\'s Collections.sort() and Arrays.sort() for objects use TimSort, a stable O(n log n) hybrid algorithm.' },
        { id: 'q47', category: 'Algorithms', question: 'In a min-heap, the parent node is always:', options: ['Greater than children', 'Less than or equal to children', 'Equal to children', 'Greater than left child only'], correct: 1, explanation: 'In a min-heap, every parent node has a value ≤ its children, ensuring the minimum is always at the root.' },
        { id: 'q48', category: 'Data Structures', question: 'What is the load factor in a HashMap?', options: ['Number of elements', 'Ratio of entries to capacity', 'Maximum size', 'Hash function quality'], correct: 1, explanation: 'Load factor = number of entries / capacity. Java\'s default is 0.75 — the map resizes when 75% full.' },
        { id: 'q49', category: 'Complexity Analysis', question: 'If f(n) = 3n² + 5n + 2, what is the Big-O notation?', options: ['O(3n²)', 'O(n²)', 'O(n² + n)', 'O(n)'], correct: 1, explanation: 'Big-O drops constants and lower-order terms. 3n² + 5n + 2 simplifies to O(n²).' },
        { id: 'q50', category: 'Algorithms', question: 'Which problem can be solved using a monotonic stack?', options: ['Sorting an array', 'Next Greater Element', 'Finding shortest path', 'Matrix multiplication'], correct: 1, explanation: 'A monotonic stack efficiently finds the Next Greater Element for each array element in O(n) time.' },
    ],

    /* ---------- Badges ---------- */
    badges: [
        { id: 'first_solve', name: 'First Blood', icon: '🎯', description: 'Solve your first problem' },
        { id: 'five_solver', name: 'Getting Started', icon: '🌟', description: 'Solve 5 problems' },
        { id: 'ten_solver', name: 'Problem Crusher', icon: '💪', description: 'Solve 10 problems' },
        { id: 'twenty_solver', name: 'Algorithm Warrior', icon: '⚔️', description: 'Solve 20 problems' },
        { id: 'thirty_solver', name: 'DSA Master', icon: '👑', description: 'Solve 30 problems' },
        { id: 'streak_3', name: 'On Fire', icon: '🔥', description: '3-day streak' },
        { id: 'week_warrior', name: 'Week Warrior', icon: '🗓️', description: '7-day streak' },
        { id: 'monthly_master', name: 'Monthly Master', icon: '📅', description: '30-day streak' },
        { id: 'level_5', name: 'Rising Star', icon: '⭐', description: 'Reach Level 5' },
        { id: 'level_10', name: 'Elite Coder', icon: '🏅', description: 'Reach Level 10' },
        { id: 'level_20', name: 'Legendary', icon: '🏆', description: 'Reach Level 20' },
        { id: 'quiz_starter', name: 'Quiz Beginner', icon: '🧠', description: 'Complete your first quiz' },
        { id: 'perfect_quiz', name: 'Perfect Score', icon: '💯', description: 'Get 100% on a quiz' },
        { id: 'master_arrays', name: 'Array Ace', icon: '📦', description: 'Solve all array problems' },
        { id: 'master_linked-lists', name: 'Link Master', icon: '🔗', description: 'Solve all linked list problems' },
        { id: 'master_trees', name: 'Tree Hugger', icon: '🌳', description: 'Solve all tree problems' },
        { id: 'master_graphs', name: 'Graph Navigator', icon: '🕸️', description: 'Solve all graph problems' },
        { id: 'master_dp', name: 'DP Wizard', icon: '🧩', description: 'Solve all DP problems' },
        { id: 'master_sorting', name: 'Sort Sensei', icon: '📊', description: 'Solve all sorting problems' },
        { id: 'master_stacks-queues', name: 'Stack Overflow', icon: '📚', description: 'Solve all stack/queue problems' },
        { id: 'master_searching', name: 'Search Sage', icon: '🔍', description: 'Solve all searching problems' },
    ],

    /* ---------- Motivational Quotes ---------- */
    quotes: [
        { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
        { text: "The only way to learn a new programming language is by writing programs in it.", author: "Dennis Ritchie" },
        { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
        { text: "Algorithms + Data Structures = Programs.", author: "Niklaus Wirth" },
        { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
        { text: "It's not a bug — it's an undocumented feature.", author: "Anonymous" },
        { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
        { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
        { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
        { text: "Every expert was once a beginner.", author: "Helen Hayes" },
    ],

    /* ---------- Visualizer Algorithm Info ---------- */
    algorithms: {
        sorting: {
            bubble:    { name: 'Bubble Sort',    best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
            selection: { name: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: false },
            insertion: { name: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
            merge:     { name: 'Merge Sort',     best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true },
            quick:     { name: 'Quick Sort',     best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: false },
        },
        searching: {
            linear: { name: 'Linear Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)' },
            binary: { name: 'Binary Search', best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
        },
    },
};
