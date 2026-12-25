// Auto-generated study notes & verified multi-language reference solutions
// sourced from https://github.com/doocs/leetcode (MIT / CC-BY-SA-4.0 attribution).
// Keyed by official LeetCode problem slug matching CODING_PROBLEMS[].slug.

export type DoocsLanguage = "python" | "java" | "cpp" | "sql";

export interface DoocsSolution {
  approach: string;
  summary: string;
  intuition?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  githubUrl: string;
  code: Partial<Record<DoocsLanguage, string>>;
}

export const DOOCS_SOLUTIONS: Record<string, DoocsSolution> = {
  "two-sum": {
    "approach": "Hash Table",
    "summary": "We can use a hash table d to store each element and its corresponding index. Traverse the array nums, for the current element nums[i], we first check if target - nums[i] is in the hash table d. If it is in d, it means the target value has been found, and we return the indices of target - nums[i] and i.",
    "intuition": "The first idea is a nested loop: pick x, then scan for target-x. Correct, but O(n^2). n ≤ 10^4 might pass, yet the follow-up asks for faster. The bottleneck is repeatedly searching for the complement among numbers already seen. A hash table makes that lookup expected O(1).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0001.Two%20Sum/README_EN.md",
    "code": {
      "python": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        d = {}\n        for i, x in enumerate(nums):\n            if (y := target - x) in d:\n                return [d[y], i]\n            d[x] = i",
      "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> d = new HashMap<>();\n        for (int i = 0;; ++i) {\n            int x = nums[i];\n            int y = target - x;\n            if (d.containsKey(y)) {\n                return new int[] {d.get(y), i};\n            }\n            d.put(x, i);\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> d;\n        for (int i = 0;; ++i) {\n            int x = nums[i];\n            int y = target - x;\n            if (d.contains(y)) {\n                return {d[y], i};\n            }\n            d[x] = i;\n        }\n    }\n};"
    }
  },
  "add-two-numbers": {
    "approach": "Simulation",
    "summary": "We traverse two linked lists l_1 and l_2 at the same time, and use the variable carry to indicate whether there is a carry. Each time we traverse, we take out the current bit of the corresponding linked list, calculate the sum with the carry carry, and then update the value of the carry.",
    "intuition": "The first idea is to convert both lists to integers and add. Length is at most 100, so big integers would pass, but the lists already store digits in reverse—this is column addition. Converting away from the list throws that structure away.",
    "timeComplexity": "O(max (m, n))",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0002.Add%20Two%20Numbers/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def addTwoNumbers(\n        self, l1: Optional[ListNode], l2: Optional[ListNode]\n    ) -> Optional[ListNode]:\n        dummy = ListNode()\n        carry, curr = 0, dummy\n        while l1 or l2 or carry:\n            s = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry\n            carry, val = divmod(s, 10)\n            curr.next = ListNode(val)\n            curr = curr.next\n            l1 = l1.next if l1 else None\n            l2 = l2.next if l2 else None\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0);\n        int carry = 0;\n        ListNode cur = dummy;\n        while (l1 != null || l2 != null || carry != 0) {\n            int s = (l1 == null ? 0 : l1.val) + (l2 == null ? 0 : l2.val) + carry;\n            carry = s / 10;\n            cur.next = new ListNode(s % 10);\n            cur = cur.next;\n            l1 = l1 == null ? null : l1.next;\n            l2 = l2 == null ? null : l2.next;\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n        ListNode dummy;\n        int carry = 0;\n        ListNode* cur = &dummy;\n        while (l1 || l2 || carry) {\n            int s = (l1 ? l1->val : 0) + (l2 ? l2->val : 0) + carry;\n            carry = s / 10;\n            cur->next = new ListNode(s % 10);\n            cur = cur->next;\n            l1 = l1 ? l1->next : nullptr;\n            l2 = l2 ? l2->next : nullptr;\n        }\n        return dummy.next;\n    }\n};"
    }
  },
  "longest-substring-without-repeating-characters": {
    "approach": "Sliding Window",
    "summary": "We can use two pointers l and r to maintain a sliding window that always satisfies the condition of having no repeating characters within the window. Initially, both l and r point to the first character of the string.",
    "intuition": "The first idea is to try every substring and test uniqueness. Correct, but at least O(n^2). n ≤ 10^5 will time out. The waste is overlap: once [l,r] has no repeats, adding a character c on the right only needs to fix whether c broke the window—not a full rescan.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(|Sigma|)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0003.Longest%20Substring%20Without%20Repeating%20Characters/README_EN.md",
    "code": {
      "python": "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        cnt = Counter()\n        ans = l = 0\n        for r, c in enumerate(s):\n            cnt[c] += 1\n            while cnt[c] > 1:\n                cnt[s[l]] -= 1\n                l += 1\n            ans = max(ans, r - l + 1)\n        return ans",
      "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        int[] cnt = new int[128];\n        int ans = 0, n = s.length();\n        for (int l = 0, r = 0; r < n; ++r) {\n            char c = s.charAt(r);\n            ++cnt[c];\n            while (cnt[c] > 1) {\n                --cnt[s.charAt(l++)];\n            }\n            ans = Math.max(ans, r - l + 1);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        int cnt[128]{};\n        int ans = 0, n = s.size();\n        for (int l = 0, r = 0; r < n; ++r) {\n            ++cnt[s[r]];\n            while (cnt[s[r]] > 1) {\n                --cnt[s[l++]];\n            }\n            ans = max(ans, r - l + 1);\n        }\n        return ans;\n    }\n};"
    }
  },
  "median-of-two-sorted-arrays": {
    "approach": "Divide and Conquer",
    "summary": "The problem requires the time complexity of the algorithm to be O(log (m + n)), so we cannot directly traverse the two arrays, but need to use the binary search method. If m + n is odd, then the median is the ⌊(m + n + 1/2)⌋-th number;",
    "intuition": "Merging the two sorted arrays and then reading the median is the direct approach, in O(m+n). m,n ≤ 10^3 would pass, but the problem asks for O(log(m+n)), so a linear scan is out. The bottleneck: the median only cares about the one or two middle positions after a merge. Smaller values need only be counted, not listed.",
    "timeComplexity": "O(log (m + n))",
    "spaceComplexity": "O(log(m + n))",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0004.Median%20of%20Two%20Sorted%20Arrays/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findMedianSortedArrays(self, nums1: list[int], nums2: list[int]) -> float:\n        def f(i: int, j: int, k: int) -> int:\n            if i >= m:\n                return nums2[j + k - 1]\n            if j >= n:\n                return nums1[i + k - 1]\n            if k == 1:\n                return min(nums1[i], nums2[j])\n            p = k // 2\n            x = nums1[i + p - 1] if i + p - 1 < m else inf\n            y = nums2[j + p - 1] if j + p - 1 < n else inf\n            return f(i + p, j, k - p) if x < y else f(i, j + p, k - p)\n\n        m, n = len(nums1), len(nums2)\n        a = f(0, 0, (m + n + 1) // 2)\n        b = f(0, 0, (m + n + 2) // 2)\n        return (a + b) / 2",
      "java": "class Solution {\n    private int m;\n    private int n;\n    private int[] nums1;\n    private int[] nums2;\n\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        m = nums1.length;\n        n = nums2.length;\n        this.nums1 = nums1;\n        this.nums2 = nums2;\n        int a = f(0, 0, (m + n + 1) / 2);\n        int b = f(0, 0, (m + n + 2) / 2);\n        return (a + b) / 2.0;\n    }\n\n    private int f(int i, int j, int k) {\n        if (i >= m) {\n            return nums2[j + k - 1];\n        }\n        if (j >= n) {\n            return nums1[i + k - 1];\n        }\n        if (k == 1) {\n            return Math.min(nums1[i], nums2[j]);\n        }\n        int p = k / 2;\n        int x = i + p - 1 < m ? nums1[i + p - 1] : 1 << 30;\n        int y = j + p - 1 < n ? nums2[j + p - 1] : 1 << 30;\n        return x < y ? f(i + p, j, k - p) : f(i, j + p, k - p);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        int m = nums1.size(), n = nums2.size();\n        function<int(int, int, int)> f = [&](int i, int j, int k) {\n            if (i >= m) {\n                return nums2[j + k - 1];\n            }\n            if (j >= n) {\n                return nums1[i + k - 1];\n            }\n            if (k == 1) {\n                return min(nums1[i], nums2[j]);\n            }\n            int p = k / 2;\n            int x = i + p - 1 < m ? nums1[i + p - 1] : 1 << 30;\n            int y = j + p - 1 < n ? nums2[j + p - 1] : 1 << 30;\n            return x < y ? f(i + p, j, k - p) : f(i, j + p, k - p);\n        };\n        int a = f(0, 0, (m + n + 1) / 2);\n        int b = f(0, 0, (m + n + 2) / 2);\n        return (a + b) / 2.0;\n    }\n};"
    }
  },
  "longest-palindromic-substring": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] to represent whether the string s[i..j] is a palindrome, initially f[i][j] = true. Next, we define variables k and mx, where k represents the starting position of the longest palindrome, and mx represents the length of the longest palindrome. Initially, k = 0, mx = 1.",
    "intuition": "Checking every s[i..j] from the ends is O(n^3). n ≤ 10^3 is tight and often times out. The waste is rescanning each substring. A palindrome has optimal substructure: s[i..j] is a palindrome iff the two ends match and the inner s[i+1..j-1] already is one. Single characters are palindromes for free.",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(n^2)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0005.Longest%20Palindromic%20Substring/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        n = len(s)\n        f = [[True] * n for _ in range(n)]\n        k, mx = 0, 1\n        for i in range(n - 2, -1, -1):\n            for j in range(i + 1, n):\n                f[i][j] = False\n                if s[i] == s[j]:\n                    f[i][j] = f[i + 1][j - 1]\n                    if f[i][j] and mx < j - i + 1:\n                        k, mx = i, j - i + 1\n        return s[k : k + mx]",
      "java": "class Solution {\n    public String longestPalindrome(String s) {\n        int n = s.length();\n        boolean[][] f = new boolean[n][n];\n        for (var g : f) {\n            Arrays.fill(g, true);\n        }\n        int k = 0, mx = 1;\n        for (int i = n - 2; i >= 0; --i) {\n            for (int j = i + 1; j < n; ++j) {\n                f[i][j] = false;\n                if (s.charAt(i) == s.charAt(j)) {\n                    f[i][j] = f[i + 1][j - 1];\n                    if (f[i][j] && mx < j - i + 1) {\n                        mx = j - i + 1;\n                        k = i;\n                    }\n                }\n            }\n        }\n        return s.substring(k, k + mx);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string longestPalindrome(string s) {\n        int n = s.size();\n        vector<vector<bool>> f(n, vector<bool>(n, true));\n        int k = 0, mx = 1;\n        for (int i = n - 2; ~i; --i) {\n            for (int j = i + 1; j < n; ++j) {\n                f[i][j] = false;\n                if (s[i] == s[j]) {\n                    f[i][j] = f[i + 1][j - 1];\n                    if (f[i][j] && mx < j - i + 1) {\n                        mx = j - i + 1;\n                        k = i;\n                    }\n                }\n            }\n        }\n        return s.substr(k, mx);\n    }\n};"
    }
  },
  "zigzag-conversion": {
    "approach": "Simulation",
    "summary": "We use a 2D array g to simulate the process of arranging the string in a zigzag pattern, where g[i][j] represents the character at row i and column j. Initially, i = 0. We also define a direction variable k, initially k = -1, which means moving upwards. We traverse the string s from left to right.",
    "intuition": "Drawing the 2D grid and reading by row is correct, but most cells are empty. n ≤ 10^3 would pass, yet the unused “column” dimension is wasted. Only the row of each character, and order within a row, affect the answer. The row index goes 0,1,...,numRows-1 and then back, reversing at the top or bottom.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0006.Zigzag%20Conversion/README_EN.md",
    "code": {
      "python": "class Solution:\n    def convert(self, s: str, numRows: int) -> str:\n        if numRows == 1:\n            return s\n        g = [[] for _ in range(numRows)]\n        i, k = 0, -1\n        for c in s:\n            g[i].append(c)\n            if i == 0 or i == numRows - 1:\n                k = -k\n            i += k\n        return ''.join(chain(*g))",
      "java": "class Solution {\n    public String convert(String s, int numRows) {\n        if (numRows == 1) {\n            return s;\n        }\n        StringBuilder[] g = new StringBuilder[numRows];\n        Arrays.setAll(g, k -> new StringBuilder());\n        int i = 0, k = -1;\n        for (char c : s.toCharArray()) {\n            g[i].append(c);\n            if (i == 0 || i == numRows - 1) {\n                k = -k;\n            }\n            i += k;\n        }\n        return String.join(\"\", g);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string convert(string s, int numRows) {\n        if (numRows == 1) {\n            return s;\n        }\n        vector<string> g(numRows);\n        int i = 0, k = -1;\n        for (char c : s) {\n            g[i] += c;\n            if (i == 0 || i == numRows - 1) {\n                k = -k;\n            }\n            i += k;\n        }\n        string ans;\n        for (auto& t : g) {\n            ans += t;\n        }\n        return ans;\n    }\n};"
    }
  },
  "palindrome-number": {
    "approach": "Reverse Half of the Number",
    "summary": "First, we determine special cases: - If x < 0, then x is not a palindrome, directly return `false`; - If x > 0 and the last digit of x is 0, then x is not a palindrome, directly return `false`; - If the last digit of x is not 0, then x might be a palindrome, continue the following steps.",
    "intuition": "Converting to a string and comparing with its reverse is the obvious idea; the follow-up asks us not to. Reversing the whole x and comparing would also overflow 32-bit integers. We only need half: keep appending x’s last digit onto y until y is no longer smaller than the remaining prefix.",
    "timeComplexity": "O(log_10(n))",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0009.Palindrome%20Number/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isPalindrome(self, x: int) -> bool:\n        if x < 0 or (x and x % 10 == 0):\n            return False\n        y = 0\n        while y < x:\n            y = y * 10 + x % 10\n            x //= 10\n        return x in (y, y // 10)",
      "java": "class Solution {\n    public boolean isPalindrome(int x) {\n        if (x < 0 || (x > 0 && x % 10 == 0)) {\n            return false;\n        }\n        int y = 0;\n        for (; y < x; x /= 10) {\n            y = y * 10 + x % 10;\n        }\n        return x == y || x == y / 10;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isPalindrome(int x) {\n        if (x < 0 || (x && x % 10 == 0)) {\n            return false;\n        }\n        int y = 0;\n        for (; y < x; x /= 10) {\n            y = y * 10 + x % 10;\n        }\n        return x == y || x == y / 10;\n    }\n};"
    }
  },
  "container-with-most-water": {
    "approach": "Two Pointers",
    "summary": "We use two pointers l and r to point to the left and right ends of the array, respectively, i.e., l = 0 and r = n - 1, where n is the length of the array. Next, we use a variable ans to record the maximum capacity of the container, initially set to 0. Then, we start a loop.",
    "intuition": "The first idea is to try every pair (i,j) and take min(height[i],height[j])×(j-i). Correct, but O(n^2). n ≤ 10^5 will time out. The bottleneck is treating every pair independently and ignoring that height is fixed by the shorter line.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0011.Container%20With%20Most%20Water/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxArea(self, height: list[int]) -> int:\n        l, r = 0, len(height) - 1\n        ans = 0\n        while l < r:\n            t = min(height[l], height[r]) * (r - l)\n            ans = max(ans, t)\n            if height[l] < height[r]:\n                l += 1\n            else:\n                r -= 1\n        return ans",
      "java": "class Solution {\n    public int maxArea(int[] height) {\n        int l = 0, r = height.length - 1;\n        int ans = 0;\n        while (l < r) {\n            int t = Math.min(height[l], height[r]) * (r - l);\n            ans = Math.max(ans, t);\n            if (height[l] < height[r]) {\n                ++l;\n            } else {\n                --r;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        int l = 0, r = height.size() - 1;\n        int ans = 0;\n        while (l < r) {\n            int t = min(height[l], height[r]) * (r - l);\n            ans = max(ans, t);\n            if (height[l] < height[r]) {\n                ++l;\n            } else {\n                --r;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "integer-to-roman": {
    "approach": "Greedy",
    "summary": "We can first list all possible symbols cs and their corresponding values vs, then enumerate each value vs[i] from large to small. Each time, we use as many symbols cs[i] corresponding to this value as possible, until the number num becomes 0.",
    "intuition": "The first idea is a per-place lookup (thousands, hundreds, tens, ones), with extra branches for 4 and 9. 1 ≤ num ≤ 3999, so it would pass, but the special cases are easy to miss. The mess is keeping “additive” and “subtractive” rules apart.",
    "timeComplexity": "O(m)",
    "spaceComplexity": "O(m)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0012.Integer%20to%20Roman/README_EN.md",
    "code": {
      "python": "class Solution:\n    def intToRoman(self, num: int) -> str:\n        cs = ('M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I')\n        vs = (1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1)\n        ans = []\n        for c, v in zip(cs, vs):\n            while num >= v:\n                num -= v\n                ans.append(c)\n        return ''.join(ans)",
      "java": "class Solution {\n    public String intToRoman(int num) {\n        List<String> cs\n            = List.of(\"M\", \"CM\", \"D\", \"CD\", \"C\", \"XC\", \"L\", \"XL\", \"X\", \"IX\", \"V\", \"IV\", \"I\");\n        List<Integer> vs = List.of(1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1);\n        StringBuilder ans = new StringBuilder();\n        for (int i = 0, n = cs.size(); i < n; ++i) {\n            while (num >= vs.get(i)) {\n                num -= vs.get(i);\n                ans.append(cs.get(i));\n            }\n        }\n        return ans.toString();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string intToRoman(int num) {\n        vector<string> cs = {\"M\", \"CM\", \"D\", \"CD\", \"C\", \"XC\", \"L\", \"XL\", \"X\", \"IX\", \"V\", \"IV\", \"I\"};\n        vector<int> vs = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};\n        string ans;\n        for (int i = 0; i < cs.size(); ++i) {\n            while (num >= vs[i]) {\n                num -= vs[i];\n                ans += cs[i];\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "roman-to-integer": {
    "approach": "Hash Table + Simulation",
    "summary": "First, we use a hash table d to record the numerical value corresponding to each character. Then, we traverse the string s from left to right. If the numerical value corresponding to the current character is less than the numerical value corresponding to the character on the right, we subtract the numerical value corresponding to the…",
    "intuition": "The first idea is a scan with special cases for the six subtractive pairs (IV, IX, …) and addition elsewhere. |s|≤ 15, so it would pass, but the exceptions are easy to miss. The annoyance is deciding whether the current character is added or subtracted.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(m)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0013.Roman%20to%20Integer/README_EN.md",
    "code": {
      "python": "class Solution:\n    def romanToInt(self, s: str) -> int:\n        d = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}\n        return sum((-1 if d[a] < d[b] else 1) * d[a] for a, b in pairwise(s)) + d[s[-1]]",
      "java": "class Solution {\n    public int romanToInt(String s) {\n        String cs = \"IVXLCDM\";\n        int[] vs = {1, 5, 10, 50, 100, 500, 1000};\n        Map<Character, Integer> d = new HashMap<>();\n        for (int i = 0; i < vs.length; ++i) {\n            d.put(cs.charAt(i), vs[i]);\n        }\n        int n = s.length();\n        int ans = d.get(s.charAt(n - 1));\n        for (int i = 0; i < n - 1; ++i) {\n            int sign = d.get(s.charAt(i)) < d.get(s.charAt(i + 1)) ? -1 : 1;\n            ans += sign * d.get(s.charAt(i));\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int romanToInt(string s) {\n        unordered_map<char, int> nums{\n            {'I', 1},\n            {'V', 5},\n            {'X', 10},\n            {'L', 50},\n            {'C', 100},\n            {'D', 500},\n            {'M', 1000},\n        };\n        int ans = nums[s.back()];\n        for (int i = 0; i < s.size() - 1; ++i) {\n            int sign = nums[s[i]] < nums[s[i + 1]] ? -1 : 1;\n            ans += sign * nums[s[i]];\n        }\n        return ans;\n    }\n};"
    }
  },
  "longest-common-prefix": {
    "approach": "Character Comparison",
    "summary": "We use the first string strs[0] as a benchmark, and compare whether the i-th character of the subsequent strings is the same as the i-th character of strs[0]. If they are the same, we continue to compare the next character. Otherwise, we return the first i characters of strs[0].",
    "intuition": "The first idea is to take the first string as the prefix and shrink it against each later string. n,m≤ 200, so even a triple loop would pass. A trie works too, but it is heavier than this problem needs. The prefix only ever shrinks: once a column disagrees, a longer prefix cannot exist. Align the strings vertically;",
    "timeComplexity": "O(nm)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0014.Longest%20Common%20Prefix/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestCommonPrefix(self, strs: list[str]) -> str:\n        for i in range(len(strs[0])):\n            for s in strs[1:]:\n                if len(s) <= i or s[i] != strs[0][i]:\n                    return s[:i]\n        return strs[0]",
      "java": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        int n = strs.length;\n        for (int i = 0; i < strs[0].length(); ++i) {\n            for (int j = 1; j < n; ++j) {\n                if (strs[j].length() <= i || strs[j].charAt(i) != strs[0].charAt(i)) {\n                    return strs[0].substring(0, i);\n                }\n            }\n        }\n        return strs[0];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        int n = strs.size();\n        for (int i = 0; i < strs[0].size(); ++i) {\n            for (int j = 1; j < n; ++j) {\n                if (strs[j].size() <= i || strs[j][i] != strs[0][i]) {\n                    return strs[0].substr(0, i);\n                }\n            }\n        }\n        return strs[0];\n    }\n};"
    }
  },
  "3sum": {
    "approach": "Sort + Two Pointers",
    "summary": "We notice that the problem does not require us to return the triplet in order, so we might as well sort the array first, which makes it easy to skip duplicate elements. Next, we enumerate the first element of the triplet nums[i], where 0 ≤ i lt n - 2.",
    "intuition": "The first idea is three nested loops plus a set for uniqueness. Correct, but O(n^3). n≤ 3000 will not pass. Hashing two-sum for each i reaches O(n^2), yet duplicates and extra space are messy. The bottleneck is finding two numbers that sum to the opposite of a fixed value, without repeating triplets.",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0015.3Sum/README_EN.md",
    "code": {
      "python": "class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        nums.sort()\n        n = len(nums)\n        ans = []\n        for i in range(n - 2):\n            if nums[i] > 0:\n                break\n            if i and nums[i] == nums[i - 1]:\n                continue\n            j, k = i + 1, n - 1\n            while j < k:\n                x = nums[i] + nums[j] + nums[k]\n                if x < 0:\n                    j += 1\n                elif x > 0:\n                    k -= 1\n                else:\n                    ans.append([nums[i], nums[j], nums[k]])\n                    j, k = j + 1, k - 1\n                    while j < k and nums[j] == nums[j - 1]:\n                        j += 1\n                    while j < k and nums[k] == nums[k + 1]:\n                        k -= 1\n        return ans",
      "java": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> ans = new ArrayList<>();\n        int n = nums.length;\n        for (int i = 0; i < n - 2 && nums[i] <= 0; ++i) {\n            if (i > 0 && nums[i] == nums[i - 1]) {\n                continue;\n            }\n            int j = i + 1, k = n - 1;\n            while (j < k) {\n                int x = nums[i] + nums[j] + nums[k];\n                if (x < 0) {\n                    ++j;\n                } else if (x > 0) {\n                    --k;\n                } else {\n                    ans.add(List.of(nums[i], nums[j++], nums[k--]));\n                    while (j < k && nums[j] == nums[j - 1]) {\n                        ++j;\n                    }\n                    while (j < k && nums[k] == nums[k + 1]) {\n                        --k;\n                    }\n                }\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> ans;\n        int n = nums.size();\n        for (int i = 0; i < n - 2 && nums[i] <= 0; ++i) {\n            if (i && nums[i] == nums[i - 1]) {\n                continue;\n            }\n            int j = i + 1, k = n - 1;\n            while (j < k) {\n                int x = nums[i] + nums[j] + nums[k];\n                if (x < 0) {\n                    ++j;\n                } else if (x > 0) {\n                    --k;\n                } else {\n                    ans.push_back({nums[i], nums[j++], nums[k--]});\n                    while (j < k && nums[j] == nums[j - 1]) {\n                        ++j;\n                    }\n                    while (j < k && nums[k] == nums[k + 1]) {\n                        --k;\n                    }\n                }\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "letter-combinations-of-a-phone-number": {
    "approach": "Traversal",
    "summary": "First, we use an array or hash table to store the letters corresponding to each digit. Then we traverse each digit, combine its corresponding letters with the previous results to get the new results.",
    "intuition": "n≤ 4, so at most 4^n combinations; any enumeration would pass. The problem is a Cartesian product of letter groups. Nested loops cannot be written when n is not fixed. Start from the empty string: each new digit replaces the current prefixes with every concatenation against that digit’s letters.",
    "timeComplexity": "O(4^n)",
    "spaceComplexity": "O(4^n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0017.Letter%20Combinations%20of%20a%20Phone%20Number/README_EN.md",
    "code": {
      "python": "class Solution:\n    def letterCombinations(self, digits: str) -> list[str]:\n        if not digits:\n            return []\n        d = [\"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"]\n        ans = [\"\"]\n        for i in digits:\n            s = d[int(i) - 2]\n            ans = [a + b for a in ans for b in s]\n        return ans",
      "java": "class Solution {\n    public List<String> letterCombinations(String digits) {\n        List<String> ans = new ArrayList<>();\n        if (digits.length() == 0) {\n            return ans;\n        }\n        ans.add(\"\");\n        String[] d = new String[] {\"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n        for (char i : digits.toCharArray()) {\n            String s = d[i - '2'];\n            List<String> t = new ArrayList<>();\n            for (String a : ans) {\n                for (String b : s.split(\"\")) {\n                    t.add(a + b);\n                }\n            }\n            ans = t;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        if (digits.empty()) {\n            return {};\n        }\n        vector<string> d = {\"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n        vector<string> ans = {\"\"};\n        for (auto& i : digits) {\n            string s = d[i - '2'];\n            vector<string> t;\n            for (auto& a : ans) {\n                for (auto& b : s) {\n                    t.push_back(a + b);\n                }\n            }\n            ans = move(t);\n        }\n        return ans;\n    }\n};"
    }
  },
  "remove-nth-node-from-end-of-list": {
    "approach": "Fast and Slow Pointers",
    "summary": "We define two pointers `fast` and `slow`, both initially pointing to the dummy head node of the linked list. Next, the `fast` pointer moves forward n steps first, then `fast` and `slow` pointers move forward together until the `fast` pointer reaches the end of the linked list.",
    "intuition": "The first idea is to count the length L, then walk L-n steps and delete. sz≤ 30 would pass, but the follow-up asks for one pass. Until we reach the end we do not know where the n-th node from the end is, and deletion still needs its predecessor. Give the fast pointer a head start of n steps, then move both;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0019.Remove%20Nth%20Node%20From%20End%20of%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        dummy = ListNode(next=head)\n        fast = slow = dummy\n        for _ in range(n):\n            fast = fast.next\n        while fast.next:\n            slow, fast = slow.next, fast.next\n        slow.next = slow.next.next\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0, head);\n        ListNode fast = dummy, slow = dummy;\n        while (n-- > 0) {\n            fast = fast.next;\n        }\n        while (fast.next != null) {\n            slow = slow.next;\n            fast = fast.next;\n        }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        ListNode* dummy = new ListNode(0, head);\n        ListNode* fast = dummy;\n        ListNode* slow = dummy;\n        while (n--) {\n            fast = fast->next;\n        }\n        while (fast->next) {\n            slow = slow->next;\n            fast = fast->next;\n        }\n        slow->next = slow->next->next;\n        return dummy->next;\n    }\n};"
    }
  },
  "valid-parentheses": {
    "approach": "Stack",
    "summary": "We use a hash table d to map each opening bracket to its closing bracket, and a stack stk to store closers that have not been matched yet. Scan s from left to right. When the current character is an opening bracket, push the corresponding closer from d onto stk.",
    "intuition": "Repeatedly deleting adjacent pairs (), [], and until nothing is left is correct, but each pass rescans the string. With n ≤ 10^4, deeply nested input falls to O(n^2) and can easily time out. The bottleneck is that a match is more than two neighboring characters.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0020.Valid%20Parentheses/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isValid(self, s: str) -> bool:\n        stk = []\n        d = {'(': ')', '[': ']', '{': '}'}\n        for c in s:\n            if c in d:\n                stk.append(d[c])\n            elif not stk or stk.pop() != c:\n                return False\n        return not stk",
      "java": "class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> stk = new ArrayDeque<>();\n        Map<Character, Character> d = new HashMap<>(3);\n        d.put('(', ')');\n        d.put('[', ']');\n        d.put('{', '}');\n        for (char c : s.toCharArray()) {\n            if (d.containsKey(c)) {\n                stk.push(d.get(c));\n            } else if (stk.isEmpty() || stk.pop() != c) {\n                return false;\n            }\n        }\n        return stk.isEmpty();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isValid(string s) {\n        string stk;\n        unordered_map<char, char> d{{'(', ')'}, {'[', ']'}, {'{', '}'}};\n        for (char c : s) {\n            if (d.contains(c)) {\n                stk.push_back(d[c]);\n            } else if (stk.empty() || stk.back() != c) {\n                return false;\n            } else {\n                stk.pop_back();\n            }\n        }\n        return stk.empty();\n    }\n};"
    }
  },
  "merge-two-sorted-lists": {
    "approach": "Recursion",
    "summary": "First, we judge whether the linked lists l_1 and l_2 are empty. If one of them is empty, we return the other linked list. Otherwise, we compare the head nodes of l_1 and l_2: - If the value of the head node of l_1 is less than or equal to the value of the head node of l_2, we recursively call the function mergeTwoLists(l_1.next, l_2),…",
    "intuition": "The first idea is to dump both lists into an array, sort, and rebuild. Total length is at most 100, so it would pass, but it throws away the fact that both lists are already sorted. The bottleneck is unnecessary reordering: each step only needs the smaller of the two heads.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(m + n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0021.Merge%20Two%20Sorted%20Lists/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def mergeTwoLists(\n        self, list1: Optional[ListNode], list2: Optional[ListNode]\n    ) -> Optional[ListNode]:\n        if list1 is None or list2 is None:\n            return list1 or list2\n        if list1.val <= list2.val:\n            list1.next = self.mergeTwoLists(list1.next, list2)\n            return list1\n        else:\n            list2.next = self.mergeTwoLists(list1, list2.next)\n            return list2",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        if (list1 == null) {\n            return list2;\n        }\n        if (list2 == null) {\n            return list1;\n        }\n        if (list1.val <= list2.val) {\n            list1.next = mergeTwoLists(list1.next, list2);\n            return list1;\n        } else {\n            list2.next = mergeTwoLists(list1, list2.next);\n            return list2;\n        }\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        if (!list1) return list2;\n        if (!list2) return list1;\n        if (list1->val <= list2->val) {\n            list1->next = mergeTwoLists(list1->next, list2);\n            return list1;\n        } else {\n            list2->next = mergeTwoLists(list1, list2->next);\n            return list2;\n        }\n    }\n};"
    }
  },
  "generate-parentheses": {
    "approach": "DFS + Pruning",
    "summary": "The range of n in the problem is [1, 8], so we can directly solve this problem through \"brute force search + pruning\". We design a function dfs(l, r, t), where l and r represent the number of left and right brackets respectively, and t represents the current bracket sequence.",
    "intuition": "The first idea is to enumerate every string of length 2n and keep the valid ones. n ≤ 8 gives 2^16 candidates, so it would pass, but most prefixes are already illegal. The bottleneck is generate-then-check: once a prefix has more `)` than `(`, or either count exceeds n, no suffix can save it.",
    "timeComplexity": "O(n 2^2n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0022.Generate%20Parentheses/README_EN.md",
    "code": {
      "python": "class Solution:\n    def generateParenthesis(self, n: int) -> list[str]:\n        def dfs(l: int, r: int, t: str):\n            if l > n or r > n or l < r:\n                return\n            if l == n and r == n:\n                ans.append(t)\n                return\n            dfs(l + 1, r, t + \"(\")\n            dfs(l, r + 1, t + \")\")\n\n        ans = []\n        dfs(0, 0, \"\")\n        return ans",
      "java": "class Solution {\n    private List<String> ans = new ArrayList<>();\n    private int n;\n\n    public List<String> generateParenthesis(int n) {\n        this.n = n;\n        dfs(0, 0, \"\");\n        return ans;\n    }\n\n    private void dfs(int l, int r, String t) {\n        if (l > n || r > n || l < r) {\n            return;\n        }\n        if (l == n && r == n) {\n            ans.add(t);\n            return;\n        }\n        dfs(l + 1, r, t + \"(\");\n        dfs(l, r + 1, t + \")\");\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<string> generateParenthesis(int n) {\n        vector<string> ans;\n        auto dfs = [&](this auto&& dfs, int l, int r, string t) -> void {\n            if (l > n || r > n || l < r) {\n                return;\n            }\n            if (l == n && r == n) {\n                ans.push_back(t);\n                return;\n            }\n            dfs(l + 1, r, t + \"(\");\n            dfs(l, r + 1, t + \")\");\n        };\n        dfs(0, 0, \"\");\n        return ans;\n    }\n};"
    }
  },
  "merge-k-sorted-lists": {
    "approach": "Priority Queue (Min Heap)",
    "summary": "We can create a min heap pq to maintain the head nodes of all linked lists. Each time, we take out the node with the smallest value from the min heap, add it to the end of the result linked list, and then add the next node of this node to the heap. Repeat the above steps until the heap is empty.",
    "intuition": "The first idea is pairwise merge: merge list 1 with 2, then fold in 3, and so on. With N ≤ 10^4 nodes and k ≤ 10^4 lists, the worst case is O(N × k) and can time out. Dumping every node into an array and sorting also works, but ignores that each list is already sorted.",
    "timeComplexity": "O(n log k)",
    "spaceComplexity": "O(k)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0023.Merge%20k%20Sorted%20Lists/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def mergeKLists(self, lists: list[Optional[ListNode]]) -> Optional[ListNode]:\n        setattr(ListNode, \"__lt__\", lambda a, b: a.val < b.val)\n        pq = [head for head in lists if head]\n        heapify(pq)\n        dummy = cur = ListNode()\n        while pq:\n            node = heappop(pq)\n            if node.next:\n                heappush(pq, node.next)\n            cur.next = node\n            cur = cur.next\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode head : lists) {\n            if (head != null) {\n                pq.offer(head);\n            }\n        }\n        ListNode dummy = new ListNode();\n        ListNode cur = dummy;\n        while (!pq.isEmpty()) {\n            ListNode node = pq.poll();\n            if (node.next != null) {\n                pq.offer(node.next);\n            }\n            cur.next = node;\n            cur = cur.next;\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* mergeKLists(vector<ListNode*>& lists) {\n        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };\n        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq;\n        for (auto head : lists) {\n            if (head) {\n                pq.push(head);\n            }\n        }\n        ListNode* dummy = new ListNode();\n        ListNode* cur = dummy;\n        while (!pq.empty()) {\n            ListNode* node = pq.top();\n            pq.pop();\n            if (node->next) {\n                pq.push(node->next);\n            }\n            cur->next = node;\n            cur = cur->next;\n        }\n        return dummy->next;\n    }\n};"
    }
  },
  "reverse-nodes-in-k-group": {
    "approach": "Simulation",
    "summary": "We can simulate the entire reversal process according to the problem description. First, we define a helper function reverse to reverse a linked list. Then, we define a dummy head node dummy and set its next pointer to head. Next, we traverse the linked list, processing k nodes at a time.",
    "intuition": "The first idea is recursion by groups: reverse k nodes, then recurse on the rest. n ≤ 5000 would pass, but the follow-up asks for O(1) extra space, and a recursive stack grows with the number of groups.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0025.Reverse%20Nodes%20in%20k-Group/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:\n        def reverse(head: Optional[ListNode]) -> Optional[ListNode]:\n            dummy = ListNode()\n            cur = head\n            while cur:\n                nxt = cur.next\n                cur.next = dummy.next\n                dummy.next = cur\n                cur = nxt\n            return dummy.next\n\n        dummy = pre = ListNode(next=head)\n        while pre:\n            cur = pre\n            for _ in range(k):\n                cur = cur.next\n                if cur is None:\n                    return dummy.next\n            node = pre.next\n            nxt = cur.next\n            cur.next = None\n            pre.next = reverse(node)\n            node.next = nxt\n            pre = node\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0, head);\n        dummy.next = head;\n        ListNode pre = dummy;\n        while (pre != null) {\n            ListNode cur = pre;\n            for (int i = 0; i < k; i++) {\n                cur = cur.next;\n                if (cur == null) {\n                    return dummy.next;\n                }\n            }\n            ListNode node = pre.next;\n            ListNode nxt = cur.next;\n            cur.next = null;\n            pre.next = reverse(node);\n            node.next = nxt;\n            pre = node;\n        }\n        return dummy.next;\n    }\n\n    private ListNode reverse(ListNode head) {\n        ListNode dummy = new ListNode();\n        ListNode cur = head;\n        while (cur != null) {\n            ListNode nxt = cur.next;\n            cur.next = dummy.next;\n            dummy.next = cur;\n            cur = nxt;\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseKGroup(ListNode* head, int k) {\n        ListNode* dummy = new ListNode(0, head);\n        ListNode* pre = dummy;\n\n        while (pre != nullptr) {\n            ListNode* cur = pre;\n            for (int i = 0; i < k; i++) {\n                cur = cur->next;\n                if (cur == nullptr) {\n                    return dummy->next;\n                }\n            }\n\n            ListNode* node = pre->next;\n            ListNode* nxt = cur->next;\n            cur->next = nullptr;\n            pre->next = reverse(node);\n            node->next = nxt;\n            pre = node;\n        }\n        return dummy->next;\n    }\n\nprivate:\n    ListNode* reverse(ListNode* head) {\n        ListNode* dummy = new ListNode();\n        ListNode* cur = head;\n        while (cur != nullptr) {\n            ListNode* nxt = cur->next;\n            cur->next = dummy->next;\n            dummy->next = cur;\n            cur = nxt;\n        }\n        return dummy->next;\n    }\n};"
    }
  },
  "remove-duplicates-from-sorted-array": {
    "approach": "Single Pass",
    "summary": "We use a variable k to record the current length of the processed array. Initially, k=0 represents an empty array. Then we traverse the array from left to right. For each element x we encounter, if k=0 or x ≠ nums[k-1], we place x in the position of nums[k], and then increment k by 1.",
    "intuition": "The first idea is a hash set of seen values, then write them back. n ≤ 3× 10^4 would pass, but the problem wants an in-place rewrite, so the extra table is wasteful. The bottleneck is the \"have we seen this\" query. The array is non-decreasing, so equals sit next to each other and a global lookup is unnecessary.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0026.Remove%20Duplicates%20from%20Sorted%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def removeDuplicates(self, nums: list[int]) -> int:\n        k = 0\n        for x in nums:\n            if k == 0 or x != nums[k - 1]:\n                nums[k] = x\n                k += 1\n        return k",
      "java": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        int k = 0;\n        for (int x : nums) {\n            if (k == 0 || x != nums[k - 1]) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        int k = 0;\n        for (int x : nums) {\n            if (k == 0 || x != nums[k - 1]) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n};"
    }
  },
  "remove-element": {
    "approach": "One Pass",
    "summary": "We use the variable k to record the number of elements that are not equal to val. Traverse the array nums, if the current element x is not equal to val, then assign x to nums[k], and increment k by 1. Finally, return k.",
    "intuition": "The first idea is a fresh array of everything not equal to val. n ≤ 100 would pass, but the problem asks for an in-place rewrite, so the extra allocation is unnecessary. The bottleneck is \"deleting\" with something like erase: later elements shift again and again, worst case O(n^2).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0027.Remove%20Element/README_EN.md",
    "code": {
      "python": "class Solution:\n    def removeElement(self, nums: list[int], val: int) -> int:\n        k = 0\n        for x in nums:\n            if x != val:\n                nums[k] = x\n                k += 1\n        return k",
      "java": "class Solution {\n    public int removeElement(int[] nums, int val) {\n        int k = 0;\n        for (int x : nums) {\n            if (x != val) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int removeElement(vector<int>& nums, int val) {\n        int k = 0;\n        for (int x : nums) {\n            if (x != val) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n};"
    }
  },
  "find-the-index-of-the-first-occurrence-in-a-string": {
    "approach": "Traversal",
    "summary": "We compare the string needle with each character of the string haystack as the starting point. If we find a matching index, we return it directly. Assuming the length of the string haystack is n and the length of the string needle is m, the time complexity is O((n-m)m), and the space complexity is O(1).",
    "intuition": "The first idea is to try every start i in haystack and test whether the length-m slice equals needle. With n,m ≤ 10^4, the worst case O((n-m)m) is about 10^8 and usually passes. The bottleneck is paying m character comparisons at many near-matches.",
    "timeComplexity": "O((n-m)m)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0028.Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def strStr(self, haystack: str, needle: str) -> int:\n        n, m = len(haystack), len(needle)\n        for i in range(n - m + 1):\n            if haystack[i : i + m] == needle:\n                return i\n        return -1",
      "java": "class Solution {\n    public int strStr(String haystack, String needle) {\n        int n = haystack.length(), m = needle.length();\n        for (int i = 0; i + m <= n; ++i) {\n            if (haystack.substring(i, i + m).equals(needle)) {\n                return i;\n            }\n        }\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        int n = haystack.size(), m = needle.size();\n        for (int i = 0; i + m <= n; ++i) {\n            if (haystack.substr(i, m) == needle) {\n                return i;\n            }\n        }\n        return -1;\n    }\n};"
    }
  },
  "substring-with-concatenation-of-all-words": {
    "approach": "Hash Table + Sliding Window",
    "summary": "We use a hash table cnt to count the number of times each word appears in words, and use a hash table cnt1 to count the number of times each word appears in the current sliding window. We denote the length of the string s as m, the number of words in the string array words as n, and the length of each word as k.",
    "intuition": "The first idea is to try every start and test whether the length-n· k window is some permutation of words. With m ≤ 10^4, n ≤ 5000, k ≤ 30, slicing n words per start is worst-case O(mnk) and will not pass. The bottleneck is recounting heavily overlapping windows from scratch.",
    "timeComplexity": "O(mk)",
    "spaceComplexity": "O(nk)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0030.Substring%20with%20Concatenation%20of%20All%20Words/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findSubstring(self, s: str, words: list[str]) -> list[int]:\n        cnt = Counter(words)\n        m, n = len(s), len(words)\n        k = len(words[0])\n        ans = []\n        for i in range(k):\n            l = r = i\n            cnt1 = Counter()\n            while r + k <= m:\n                t = s[r : r + k]\n                r += k\n                if cnt[t] == 0:\n                    l = r\n                    cnt1.clear()\n                    continue\n                cnt1[t] += 1\n                while cnt1[t] > cnt[t]:\n                    rem = s[l : l + k]\n                    l += k\n                    cnt1[rem] -= 1\n                if r - l == n * k:\n                    ans.append(l)\n        return ans",
      "java": "class Solution {\n    public List<Integer> findSubstring(String s, String[] words) {\n        Map<String, Integer> cnt = new HashMap<>();\n        for (var w : words) {\n            cnt.merge(w, 1, Integer::sum);\n        }\n        List<Integer> ans = new ArrayList<>();\n        int m = s.length(), n = words.length, k = words[0].length();\n        for (int i = 0; i < k; ++i) {\n            int l = i, r = i;\n            Map<String, Integer> cnt1 = new HashMap<>();\n            while (r + k <= m) {\n                var t = s.substring(r, r + k);\n                r += k;\n                if (!cnt.containsKey(t)) {\n                    cnt1.clear();\n                    l = r;\n                    continue;\n                }\n                cnt1.merge(t, 1, Integer::sum);\n                while (cnt1.get(t) > cnt.get(t)) {\n                    String w = s.substring(l, l + k);\n                    if (cnt1.merge(w, -1, Integer::sum) == 0) {\n                        cnt1.remove(w);\n                    }\n                    l += k;\n                }\n                if (r - l == n * k) {\n                    ans.add(l);\n                }\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> findSubstring(string s, vector<string>& words) {\n        unordered_map<string, int> cnt;\n        for (const auto& w : words) {\n            cnt[w]++;\n        }\n\n        vector<int> ans;\n        int m = s.length(), n = words.size(), k = words[0].length();\n\n        for (int i = 0; i < k; ++i) {\n            int l = i, r = i;\n            unordered_map<string, int> cnt1;\n            while (r + k <= m) {\n                string t = s.substr(r, k);\n                r += k;\n\n                if (!cnt.contains(t)) {\n                    cnt1.clear();\n                    l = r;\n                    continue;\n                }\n\n                cnt1[t]++;\n\n                while (cnt1[t] > cnt[t]) {\n                    string w = s.substr(l, k);\n                    if (--cnt1[w] == 0) {\n                        cnt1.erase(w);\n                    }\n                    l += k;\n                }\n\n                if (r - l == n * k) {\n                    ans.push_back(l);\n                }\n            }\n        }\n\n        return ans;\n    }\n};"
    }
  },
  "search-in-rotated-sorted-array": {
    "approach": "Binary Search",
    "summary": "We use binary search to divide the array into two parts, [left,.. mid] and [mid + 1,.. right]. At this point, we can find that one part must be sorted. Therefore, we can determine whether target is in this part based on the sorted part: - If the elements in the range [0,..",
    "intuition": "The first idea is a left-to-right scan. Correct, but n ≤ 5000 and the problem requires O(log n). After the rotation the array is no longer fully sorted, so ordinary binary search cannot tell which half holds target. The key is that any cut leaves at least one half monotonic.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0033.Search%20in%20Rotated%20Sorted%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        n = len(nums)\n        left, right = 0, n - 1\n        while left < right:\n            mid = (left + right) >> 1\n            if nums[0] <= nums[mid]:\n                if nums[0] <= target <= nums[mid]:\n                    right = mid\n                else:\n                    left = mid + 1\n            else:\n                if nums[mid] < target <= nums[n - 1]:\n                    left = mid + 1\n                else:\n                    right = mid\n        return left if nums[left] == target else -1",
      "java": "class Solution {\n    public int search(int[] nums, int target) {\n        int n = nums.length;\n        int left = 0, right = n - 1;\n        while (left < right) {\n            int mid = (left + right) >> 1;\n            if (nums[0] <= nums[mid]) {\n                if (nums[0] <= target && target <= nums[mid]) {\n                    right = mid;\n                } else {\n                    left = mid + 1;\n                }\n            } else {\n                if (nums[mid] < target && target <= nums[n - 1]) {\n                    left = mid + 1;\n                } else {\n                    right = mid;\n                }\n            }\n        }\n        return nums[left] == target ? left : -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int n = nums.size();\n        int left = 0, right = n - 1;\n        while (left < right) {\n            int mid = (left + right) >> 1;\n            if (nums[0] <= nums[mid]) {\n                if (nums[0] <= target && target <= nums[mid])\n                    right = mid;\n                else\n                    left = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[n - 1])\n                    left = mid + 1;\n                else\n                    right = mid;\n            }\n        }\n        return nums[left] == target ? left : -1;\n    }\n};"
    }
  },
  "find-first-and-last-position-of-element-in-sorted-array": {
    "approach": "Binary Search",
    "summary": "We can perform two binary searches to find the left boundary and the right boundary.",
    "intuition": "The first idea is a linear scan that records the first and last hits. Correct, but n ≤ 10^5 and the problem requires O(log n). Expanding outward from one match is still O(n) in the worst case. The array is non-decreasing, so the two endpoints are separate binary-search questions; we need not find both in one pass.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0034.Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def searchRange(self, nums: list[int], target: int) -> list[int]:\n        l = bisect_left(nums, target)\n        r = bisect_left(nums, target + 1)\n        return [-1, -1] if l == r else [l, r - 1]",
      "java": "class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        int l = search(nums, target);\n        int r = search(nums, target + 1);\n        return l == r ? new int[] {-1, -1} : new int[] {l, r - 1};\n    }\n\n    private int search(int[] nums, int x) {\n        int left = 0, right = nums.length;\n        while (left < right) {\n            int mid = (left + right) >>> 1;\n            if (nums[mid] >= x) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return left;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        int l = lower_bound(nums.begin(), nums.end(), target) - nums.begin();\n        int r = lower_bound(nums.begin(), nums.end(), target + 1) - nums.begin();\n        if (l == r) {\n            return {-1, -1};\n        }\n        return {l, r - 1};\n    }\n};"
    }
  },
  "search-insert-position": {
    "approach": "Binary Search",
    "summary": "Since the array nums is already sorted, we can use the binary search method to find the insertion position of the target value target.",
    "intuition": "The first idea is to scan left to right until the first index ≥ target. Correct, and n ≤ 10^4 would pass, but the array is strictly increasing, so a linear scan wastes the order. The insertion point is exactly the first index not smaller than target — a standard lower bound.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0035.Search%20Insert%20Position/README_EN.md",
    "code": {
      "python": "class Solution:\n    def searchInsert(self, nums: list[int], target: int) -> int:\n        l, r = 0, len(nums)\n        while l < r:\n            mid = (l + r) >> 1\n            if nums[mid] >= target:\n                r = mid\n            else:\n                l = mid + 1\n        return l",
      "java": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        int l = 0, r = nums.length;\n        while (l < r) {\n            int mid = (l + r) >>> 1;\n            if (nums[mid] >= target) {\n                r = mid;\n            } else {\n                l = mid + 1;\n            }\n        }\n        return l;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        int l = 0, r = nums.size();\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            if (nums[mid] >= target) {\n                r = mid;\n            } else {\n                l = mid + 1;\n            }\n        }\n        return l;\n    }\n};"
    }
  },
  "valid-sudoku": {
    "approach": "Traversal once",
    "summary": "The valid sudoku satisfies the following three conditions: - The digits are not repeated in each row; - The digits are not repeated in each column; - The digits are not repeated in each 3 × 3 box. Traverse the sudoku, for each digit, check whether the row, column and 3 × 3 box it is in have appeared the digit. If it is, return `false`.",
    "intuition": "The first idea is, for each filled digit, to rescan its row, column, and box. The board is only 9 × 9, so that would pass. The bottleneck is rescanning the same row, column, and box. We only need to remember whether digit v has already appeared in that unit.",
    "timeComplexity": "O(C)",
    "spaceComplexity": "O(C)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0036.Valid%20Sudoku/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isValidSudoku(self, board: list[list[str]]) -> bool:\n        row = [[False] * 9 for _ in range(9)]\n        col = [[False] * 9 for _ in range(9)]\n        sub = [[False] * 9 for _ in range(9)]\n        for i in range(9):\n            for j in range(9):\n                c = board[i][j]\n                if c == '.':\n                    continue\n                num = int(c) - 1\n                k = i // 3 * 3 + j // 3\n                if row[i][num] or col[j][num] or sub[k][num]:\n                    return False\n                row[i][num] = True\n                col[j][num] = True\n                sub[k][num] = True\n        return True",
      "java": "class Solution {\n    public boolean isValidSudoku(char[][] board) {\n        boolean[][] row = new boolean[9][9];\n        boolean[][] col = new boolean[9][9];\n        boolean[][] sub = new boolean[9][9];\n        for (int i = 0; i < 9; ++i) {\n            for (int j = 0; j < 9; ++j) {\n                char c = board[i][j];\n                if (c == '.') {\n                    continue;\n                }\n                int num = c - '0' - 1;\n                int k = i / 3 * 3 + j / 3;\n                if (row[i][num] || col[j][num] || sub[k][num]) {\n                    return false;\n                }\n                row[i][num] = true;\n                col[j][num] = true;\n                sub[k][num] = true;\n            }\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isValidSudoku(vector<vector<char>>& board) {\n        vector<vector<bool>> row(9, vector<bool>(9, false));\n        vector<vector<bool>> col(9, vector<bool>(9, false));\n        vector<vector<bool>> sub(9, vector<bool>(9, false));\n        for (int i = 0; i < 9; ++i) {\n            for (int j = 0; j < 9; ++j) {\n                char c = board[i][j];\n                if (c == '.') continue;\n                int num = c - '0' - 1;\n                int k = i / 3 * 3 + j / 3;\n                if (row[i][num] || col[j][num] || sub[k][num]) {\n                    return false;\n                }\n                row[i][num] = true;\n                col[j][num] = true;\n                sub[k][num] = true;\n            }\n        }\n        return true;\n    }\n};"
    }
  },
  "combination-sum": {
    "approach": "Sorting + Pruning + Backtracking",
    "summary": "We can first sort the array to facilitate pruning. Next, we design a function dfs(i, s), which means starting the search from index i with a remaining target value of s. Here, i and s are both non-negative integers, the current search path is t, and the answer is ans. In the function dfs(i, s), we first check whether s is 0.",
    "intuition": "The first idea is to use each number any number of times and collect every sequence that sums to target. With n ≤ 30 and target ≤ 40, an unpruned search wastes paths that already exceed the target, and different orders of the same multiset would be counted twice.",
    "timeComplexity": "O(2^n n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README_EN.md",
    "code": {
      "python": "class Solution:\n    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:\n        def dfs(i: int, s: int):\n            if s == 0:\n                ans.append(t[:])\n                return\n            if s < candidates[i]:\n                return\n            for j in range(i, len(candidates)):\n                t.append(candidates[j])\n                dfs(j, s - candidates[j])\n                t.pop()\n\n        candidates.sort()\n        t = []\n        ans = []\n        dfs(0, target)\n        return ans",
      "java": "class Solution {\n    private List<List<Integer>> ans = new ArrayList<>();\n    private List<Integer> t = new ArrayList<>();\n    private int[] candidates;\n\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        Arrays.sort(candidates);\n        this.candidates = candidates;\n        dfs(0, target);\n        return ans;\n    }\n\n    private void dfs(int i, int s) {\n        if (s == 0) {\n            ans.add(new ArrayList(t));\n            return;\n        }\n        if (s < candidates[i]) {\n            return;\n        }\n        for (int j = i; j < candidates.length; ++j) {\n            t.add(candidates[j]);\n            dfs(j, s - candidates[j]);\n            t.remove(t.size() - 1);\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> ans;\n        vector<int> t;\n        function<void(int, int)> dfs = [&](int i, int s) {\n            if (s == 0) {\n                ans.emplace_back(t);\n                return;\n            }\n            if (s < candidates[i]) {\n                return;\n            }\n            for (int j = i; j < candidates.size(); ++j) {\n                t.push_back(candidates[j]);\n                dfs(j, s - candidates[j]);\n                t.pop_back();\n            }\n        };\n        dfs(0, target);\n        return ans;\n    }\n};"
    }
  },
  "trapping-rain-water": {
    "approach": "Dynamic Programming",
    "summary": "We define left[i] as the height of the highest bar to the left of and including the position at index i, and right[i] as the height of the highest bar to the right of and including the position at index i. Therefore, the amount of rainwater that can be trapped at index i is min(left[i], right[i]) - height[i].",
    "intuition": "The first idea is, for each i, scan left and right for the tallest bars; water is min(leftMax, rightMax) - height[i]. Correct, but O(n^2). n ≤ 2 × 10^4 can time out. The bottleneck is recomputing left/right maxima at every i. Those maxima only depend on one side and can be precomputed in linear time.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0042.Trapping%20Rain%20Water/README_EN.md",
    "code": {
      "python": "class Solution:\n    def trap(self, height: list[int]) -> int:\n        n = len(height)\n        left = [height[0]] * n\n        right = [height[-1]] * n\n        for i in range(1, n):\n            left[i] = max(left[i - 1], height[i])\n            right[n - i - 1] = max(right[n - i], height[n - i - 1])\n        return sum(min(l, r) - h for l, r, h in zip(left, right, height))",
      "java": "class Solution {\n    public int trap(int[] height) {\n        int n = height.length;\n        int[] left = new int[n];\n        int[] right = new int[n];\n        left[0] = height[0];\n        right[n - 1] = height[n - 1];\n        for (int i = 1; i < n; ++i) {\n            left[i] = Math.max(left[i - 1], height[i]);\n            right[n - i - 1] = Math.max(right[n - i], height[n - i - 1]);\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans += Math.min(left[i], right[i]) - height[i];\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int trap(vector<int>& height) {\n        int n = height.size();\n        int left[n], right[n];\n        left[0] = height[0];\n        right[n - 1] = height[n - 1];\n        for (int i = 1; i < n; ++i) {\n            left[i] = max(left[i - 1], height[i]);\n            right[n - i - 1] = max(right[n - i], height[n - i - 1]);\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans += min(left[i], right[i]) - height[i];\n        }\n        return ans;\n    }\n};"
    }
  },
  "jump-game-ii": {
    "approach": "Greedy Algorithm",
    "summary": "We can use a variable mx to record the farthest position that can be reached from the current position, a variable last to record the position of the last jump, and a variable ans to record the number of jumps. Next, we traverse each position i in [0,..n - 2].",
    "intuition": "The first idea is DP: f[i] is the fewest jumps to i, and from i we relax i+1..i+nums[i]. Correct, worst-case O(n^2). n ≤ 10^4 may pass, but we only need the end, not a value at every index. The bottleneck is maintaining exact min jumps per position. Jump k covers a contiguous range;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def jump(self, nums: list[int]) -> int:\n        ans = mx = last = 0\n        for i, x in enumerate(nums[:-1]):\n            mx = max(mx, i + x)\n            if last == i:\n                ans += 1\n                last = mx\n        return ans",
      "java": "class Solution {\n    public int jump(int[] nums) {\n        int ans = 0, mx = 0, last = 0;\n        for (int i = 0; i < nums.length - 1; ++i) {\n            mx = Math.max(mx, i + nums[i]);\n            if (last == i) {\n                ++ans;\n                last = mx;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        int ans = 0, mx = 0, last = 0;\n        for (int i = 0; i < nums.size() - 1; ++i) {\n            mx = max(mx, i + nums[i]);\n            if (last == i) {\n                ++ans;\n                last = mx;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "permutations": {
    "approach": "DFS (Backtracking)",
    "summary": "We design a function dfs(i) to represent that the first i positions have been filled, and now we need to fill the i+1 position. We enumerate all possible numbers, if this number has not been filled, we fill in this number, and then continue to fill the next position, until all positions are filled. Similar problems: - 47. Permutations II",
    "intuition": "The first idea is a language builtin or nested loops. n ≤ 6 so n! fits, but n is not fixed — we cannot hard-code loop depth. Generating every permutation means “pick an unused number for this position”. Reusing a number breaks the permutation, so we must mark.",
    "timeComplexity": "O(nn!)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0046.Permutations/README_EN.md",
    "code": {
      "python": "class Solution:\n    def permute(self, nums: list[int]) -> list[list[int]]:\n        def dfs(i: int):\n            if i >= n:\n                ans.append(t[:])\n                return\n            for j, x in enumerate(nums):\n                if not vis[j]:\n                    vis[j] = True\n                    t[i] = x\n                    dfs(i + 1)\n                    vis[j] = False\n\n        n = len(nums)\n        vis = [False] * n\n        t = [0] * n\n        ans = []\n        dfs(0)\n        return ans",
      "java": "class Solution {\n    private List<List<Integer>> ans = new ArrayList<>();\n    private List<Integer> t = new ArrayList<>();\n    private boolean[] vis;\n    private int[] nums;\n\n    public List<List<Integer>> permute(int[] nums) {\n        this.nums = nums;\n        vis = new boolean[nums.length];\n        dfs(0);\n        return ans;\n    }\n\n    private void dfs(int i) {\n        if (i == nums.length) {\n            ans.add(new ArrayList<>(t));\n            return;\n        }\n        for (int j = 0; j < nums.length; ++j) {\n            if (!vis[j]) {\n                vis[j] = true;\n                t.add(nums[j]);\n                dfs(i + 1);\n                t.remove(t.size() - 1);\n                vis[j] = false;\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        int n = nums.size();\n        vector<vector<int>> ans;\n        vector<int> t(n);\n        vector<bool> vis(n);\n        auto dfs = [&](this auto&& dfs, int i) -> void {\n            if (i == n) {\n                ans.emplace_back(t);\n                return;\n            }\n            for (int j = 0; j < n; ++j) {\n                if (!vis[j]) {\n                    vis[j] = true;\n                    t[i] = nums[j];\n                    dfs(i + 1);\n                    vis[j] = false;\n                }\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};"
    }
  },
  "rotate-image": {
    "approach": "In-place Rotation",
    "summary": "According to the problem requirements, we need to rotate matrix[i][j] to matrix[j][n - i - 1]. We can first flip the matrix upside down, i.e., swap matrix[i][j] with matrix[n - i - 1][j], and then flip the matrix along the main diagonal, i.e., swap matrix[i][j] with matrix[j][i].",
    "intuition": "The first idea is a new matrix with matrix[j][n-1-i] ≥ts matrix[i][j]. Correct, O(n^2) time and space. n ≤ 20 fits, but the problem requires in-place. The extra matrix is the bottleneck. A 90^circ clockwise turn factors into two in-place flips: reverse upside-down, then transpose across the main diagonal.",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0048.Rotate%20Image/README_EN.md",
    "code": {
      "python": "class Solution:\n    def rotate(self, matrix: list[list[int]]) -> None:\n        n = len(matrix)\n        for i in range(n >> 1):\n            for j in range(n):\n                matrix[i][j], matrix[n - i - 1][j] = matrix[n - i - 1][j], matrix[i][j]\n        for i in range(n):\n            for j in range(i):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]",
      "java": "class Solution {\n    public void rotate(int[][] matrix) {\n        int n = matrix.length;\n        for (int i = 0; i < n >> 1; ++i) {\n            for (int j = 0; j < n; ++j) {\n                int t = matrix[i][j];\n                matrix[i][j] = matrix[n - i - 1][j];\n                matrix[n - i - 1][j] = t;\n            }\n        }\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                int t = matrix[i][j];\n                matrix[i][j] = matrix[j][i];\n                matrix[j][i] = t;\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        int n = matrix.size();\n        for (int i = 0; i < n >> 1; ++i) {\n            for (int j = 0; j < n; ++j) {\n                swap(matrix[i][j], matrix[n - i - 1][j]);\n            }\n        }\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                swap(matrix[i][j], matrix[j][i]);\n            }\n        }\n    }\n};"
    }
  },
  "group-anagrams": {
    "approach": "Hash Table",
    "summary": "1. Traverse the string array, sort each string in character dictionary order to get a new string. 2. Use the new string as `key` and `[str]` as `value`, and store them in the hash table (`HashMap<String, List<String>>`). 3. When encountering the same `key` during subsequent traversal, add it to the corresponding `value`.",
    "intuition": "The first idea is pairwise anagram checks: sort each string and compare. Correct, but n ≤ 10^4 and k ≤ 100 make O(n^2k log k) too slow. Pairwise comparison is the bottleneck. Anagrams share one sorted form — that string is the group id. Use the sorted string as key and a list of originals as value.",
    "timeComplexity": "O(nk log k)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0049.Group%20Anagrams/README_EN.md",
    "code": {
      "python": "class Solution:\n    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:\n        d = defaultdict(list)\n        for s in strs:\n            k = ''.join(sorted(s))\n            d[k].append(s)\n        return list(d.values())",
      "java": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> d = new HashMap<>();\n        for (String s : strs) {\n            char[] t = s.toCharArray();\n            Arrays.sort(t);\n            String k = String.valueOf(t);\n            d.computeIfAbsent(k, key -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(d.values());\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        unordered_map<string, vector<string>> d;\n        for (auto& s : strs) {\n            string k = s;\n            sort(k.begin(), k.end());\n            d[k].emplace_back(s);\n        }\n        vector<vector<string>> ans;\n        for (auto& [_, v] : d) ans.emplace_back(v);\n        return ans;\n    }\n};"
    }
  },
  "powx-n": {
    "approach": "Mathematics (Fast Powering)",
    "summary": "The core idea of the fast powering algorithm is to decompose the exponent n into the sum of 1s on several binary bits, and then transform the nth power of x into the product of several powers of x.",
    "intuition": "The first idea is multiply x by itself |n| times. |n| reaches 2^31, so a linear loop times out; negative n also needs a reciprocal. The bottleneck is multiplying by one x at a time. x^2k = (x^k)^2 and x^2k+1 = x · (x^k)^2 — the exponent halves each step.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0050.Pow(x%2C%20n)/README_EN.md",
    "code": {
      "python": "class Solution:\n    def myPow(self, x: float, n: int) -> float:\n        def qpow(a: float, n: int) -> float:\n            ans = 1\n            while n:\n                if n & 1:\n                    ans *= a\n                a *= a\n                n >>= 1\n            return ans\n\n        return qpow(x, n) if n >= 0 else 1 / qpow(x, -n)",
      "java": "class Solution {\n    public double myPow(double x, int n) {\n        return n >= 0 ? qpow(x, n) : 1 / qpow(x, -(long) n);\n    }\n\n    private double qpow(double a, long n) {\n        double ans = 1;\n        for (; n > 0; n >>= 1) {\n            if ((n & 1) == 1) {\n                ans = ans * a;\n            }\n            a = a * a;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    double myPow(double x, int n) {\n        auto qpow = [](double a, long long n) {\n            double ans = 1;\n            for (; n; n >>= 1) {\n                if (n & 1) {\n                    ans *= a;\n                }\n                a *= a;\n            }\n            return ans;\n        };\n        return n >= 0 ? qpow(x, n) : 1 / qpow(x, -(long long) n);\n    }\n};"
    }
  },
  "n-queens-ii": {
    "approach": "Backtracking",
    "summary": "We design a function dfs(i), which represents starting the search from the ith row, and the results of the search are added to the answer. In the ith row, we enumerate each column of the ith row.",
    "intuition": "The first idea is to generate every board as in N-Queens and count them. n ≤ 9 would pass, but this problem only wants the count—building strings and copying the grid is wasted work. The waste is drawing the solutions. The constraints match N-Queens: one per row, no shared column or diagonal.",
    "timeComplexity": "O(n!)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0052.N-Queens%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def totalNQueens(self, n: int) -> int:\n        def dfs(i: int):\n            if i == n:\n                nonlocal ans\n                ans += 1\n                return\n            for j in range(n):\n                a, b = i + j, i - j + n\n                if cols[j] or dg[a] or udg[b]:\n                    continue\n                cols[j] = dg[a] = udg[b] = True\n                dfs(i + 1)\n                cols[j] = dg[a] = udg[b] = False\n\n        cols = [False] * 10\n        dg = [False] * 20\n        udg = [False] * 20\n        ans = 0\n        dfs(0)\n        return ans",
      "java": "class Solution {\n    private int n;\n    private int ans;\n    private boolean[] cols = new boolean[10];\n    private boolean[] dg = new boolean[20];\n    private boolean[] udg = new boolean[20];\n\n    public int totalNQueens(int n) {\n        this.n = n;\n        dfs(0);\n        return ans;\n    }\n\n    private void dfs(int i) {\n        if (i == n) {\n            ++ans;\n            return;\n        }\n        for (int j = 0; j < n; ++j) {\n            int a = i + j, b = i - j + n;\n            if (cols[j] || dg[a] || udg[b]) {\n                continue;\n            }\n            cols[j] = true;\n            dg[a] = true;\n            udg[b] = true;\n            dfs(i + 1);\n            cols[j] = false;\n            dg[a] = false;\n            udg[b] = false;\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int totalNQueens(int n) {\n        bitset<10> cols;\n        bitset<20> dg;\n        bitset<20> udg;\n        int ans = 0;\n        function<void(int)> dfs = [&](int i) {\n            if (i == n) {\n                ++ans;\n                return;\n            }\n            for (int j = 0; j < n; ++j) {\n                int a = i + j, b = i - j + n;\n                if (cols[j] || dg[a] || udg[b]) continue;\n                cols[j] = dg[a] = udg[b] = 1;\n                dfs(i + 1);\n                cols[j] = dg[a] = udg[b] = 0;\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};"
    }
  },
  "maximum-subarray": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i] to represent the maximum sum of a contiguous subarray ending at element nums[i]. Initially, f[0] = nums[0]. The final answer we seek is max_0 ≤ i < n f[i]. Consider f[i] for i ≥ 1.",
    "intuition": "The first idea is to enumerate every pair of endpoints and sum, in O(n^2) or O(n^3). n ≤ 10^5 will time out. The waste is recomputing overlapping subarrays. With the right endpoint fixed at i, the best left end either continues the previous segment (if its sum is positive) or starts over at i.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0053.Maximum%20Subarray/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        ans = f = nums[0]\n        for x in nums[1:]:\n            f = max(f, 0) + x\n            ans = max(ans, f)\n        return ans",
      "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int ans = nums[0];\n        for (int i = 1, f = nums[0]; i < nums.length; ++i) {\n            f = Math.max(f, 0) + nums[i];\n            ans = Math.max(ans, f);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        int ans = nums[0], f = nums[0];\n        for (int i = 1; i < nums.size(); ++i) {\n            f = max(f, 0) + nums[i];\n            ans = max(ans, f);\n        }\n        return ans;\n    }\n};"
    }
  },
  "spiral-matrix": {
    "approach": "Simulation",
    "summary": "We can simulate the entire traversal process. We use i and j to represent the row and column of the current element being visited, and k to represent the current direction. We use an array or hash table vis to record whether each element has been visited.",
    "intuition": "The first idea is to peel layers: four loops per layer for top, right, bottom, left, then shrink the bounds. m, n ≤ 10 would pass, but a leftover single row or column is easy to get wrong. The waste is hand-managing four edges.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0054.Spiral%20Matrix/README_EN.md",
    "code": {
      "python": "class Solution:\n    def spiralOrder(self, matrix: list[list[int]]) -> list[int]:\n        m, n = len(matrix), len(matrix[0])\n        dirs = (0, 1, 0, -1, 0)\n        vis = [[False] * n for _ in range(m)]\n        i = j = k = 0\n        ans = []\n        for _ in range(m * n):\n            ans.append(matrix[i][j])\n            vis[i][j] = True\n            x, y = i + dirs[k], j + dirs[k + 1]\n            if x < 0 or x >= m or y < 0 or y >= n or vis[x][y]:\n                k = (k + 1) % 4\n            i += dirs[k]\n            j += dirs[k + 1]\n        return ans",
      "java": "class Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        int m = matrix.length, n = matrix[0].length;\n        int[] dirs = {0, 1, 0, -1, 0};\n        int i = 0, j = 0, k = 0;\n        List<Integer> ans = new ArrayList<>();\n        boolean[][] vis = new boolean[m][n];\n        for (int h = m * n; h > 0; --h) {\n            ans.add(matrix[i][j]);\n            vis[i][j] = true;\n            int x = i + dirs[k], y = j + dirs[k + 1];\n            if (x < 0 || x >= m || y < 0 || y >= n || vis[x][y]) {\n                k = (k + 1) % 4;\n            }\n            i += dirs[k];\n            j += dirs[k + 1];\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        int dirs[5] = {0, 1, 0, -1, 0};\n        int i = 0, j = 0, k = 0;\n        vector<int> ans;\n        bool vis[m][n];\n        memset(vis, false, sizeof(vis));\n        for (int h = m * n; h; --h) {\n            ans.push_back(matrix[i][j]);\n            vis[i][j] = true;\n            int x = i + dirs[k], y = j + dirs[k + 1];\n            if (x < 0 || x >= m || y < 0 || y >= n || vis[x][y]) {\n                k = (k + 1) % 4;\n            }\n            i += dirs[k];\n            j += dirs[k + 1];\n        }\n        return ans;\n    }\n};"
    }
  },
  "jump-game": {
    "approach": "Greedy",
    "summary": "We use a variable mx to maintain the farthest index that can currently be reached, initially mx = 0. We traverse the array from left to right. For each position i we traverse, if mx < i, it means that the current position cannot be reached, so we directly return `false`.",
    "intuition": "The first idea is DFS/BFS over reachable indices, or DP for whether each index is reachable. Correct, but worst-case O(n^2). n ≤ 10^4 is tight, and we only care about the last index, not the path. The waste is expanding every jump. Reachable indices form a prefix: maintain the farthest reachable mx;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canJump(self, nums: list[int]) -> bool:\n        mx = 0\n        for i, x in enumerate(nums):\n            if mx < i:\n                return False\n            mx = max(mx, i + x)\n        return True",
      "java": "class Solution {\n    public boolean canJump(int[] nums) {\n        int mx = 0;\n        for (int i = 0; i < nums.length; ++i) {\n            if (mx < i) {\n                return false;\n            }\n            mx = Math.max(mx, i + nums[i]);\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        int mx = 0;\n        for (int i = 0; i < nums.size(); ++i) {\n            if (mx < i) {\n                return false;\n            }\n            mx = max(mx, i + nums[i]);\n        }\n        return true;\n    }\n};"
    }
  },
  "merge-intervals": {
    "approach": "Sorting + One-pass Traversal",
    "summary": "We can sort the intervals in ascending order by the left endpoint, and then traverse the intervals for merging operations. The specific merging operation is as follows. First, we add the first interval to the answer.",
