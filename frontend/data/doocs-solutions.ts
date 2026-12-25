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
    "intuition": "The first idea is to pick an interval and scan the rest for overlaps, merging until nothing changes. Correct, but worst-case O(n^2) with a messy merge order. n ≤ 10^4 is tight. The waste is locating overlaps in unsorted input.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0056.Merge%20Intervals/README_EN.md",
    "code": {
      "python": "class Solution:\n    def merge(self, intervals: list[list[int]]) -> list[list[int]]:\n        intervals.sort()\n        ans = []\n        st, ed = intervals[0]\n        for s, e in intervals[1:]:\n            if ed < s:\n                ans.append([st, ed])\n                st, ed = s, e\n            else:\n                ed = max(ed, e)\n        ans.append([st, ed])\n        return ans",
      "java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, Comparator.comparingInt(a -> a[0]));\n        int st = intervals[0][0], ed = intervals[0][1];\n        List<int[]> ans = new ArrayList<>();\n        for (int i = 1; i < intervals.length; ++i) {\n            int s = intervals[i][0], e = intervals[i][1];\n            if (ed < s) {\n                ans.add(new int[] {st, ed});\n                st = s;\n                ed = e;\n            } else {\n                ed = Math.max(ed, e);\n            }\n        }\n        ans.add(new int[] {st, ed});\n        return ans.toArray(new int[ans.size()][]);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end());\n        int st = intervals[0][0], ed = intervals[0][1];\n        vector<vector<int>> ans;\n        for (int i = 1; i < intervals.size(); ++i) {\n            if (ed < intervals[i][0]) {\n                ans.push_back({st, ed});\n                st = intervals[i][0];\n                ed = intervals[i][1];\n            } else {\n                ed = max(ed, intervals[i][1]);\n            }\n        }\n        ans.push_back({st, ed});\n        return ans;\n    }\n};"
    }
  },
  "insert-interval": {
    "approach": "Sorting + Interval Merging",
    "summary": "We can first add the new interval newInterval to the interval list `intervals`, and then merge according to the regular method of interval merging.",
    "intuition": "The first idea is to insert newInterval into the list and reuse ordinary interval merging. n ≤ 10^4, so an O(n log n) sort will pass. The list is already sorted and non-overlapping, but reusing merge-intervals is the least extra code: append, sort, merge. Correct; it just ignores the given order.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0057.Insert%20Interval/README_EN.md",
    "code": {
      "python": "class Solution:\n    def insert(\n        self, intervals: list[list[int]], newInterval: list[int]\n    ) -> list[list[int]]:\n        def merge(intervals: list[list[int]]) -> list[list[int]]:\n            intervals.sort()\n            ans = [intervals[0]]\n            for s, e in intervals[1:]:\n                if ans[-1][1] < s:\n                    ans.append([s, e])\n                else:\n                    ans[-1][1] = max(ans[-1][1], e)\n            return ans\n\n        intervals.append(newInterval)\n        return merge(intervals)",
      "java": "class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        int[][] newIntervals = new int[intervals.length + 1][2];\n        for (int i = 0; i < intervals.length; ++i) {\n            newIntervals[i] = intervals[i];\n        }\n        newIntervals[intervals.length] = newInterval;\n        return merge(newIntervals);\n    }\n\n    private int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n        List<int[]> ans = new ArrayList<>();\n        ans.add(intervals[0]);\n        for (int i = 1; i < intervals.length; ++i) {\n            int s = intervals[i][0], e = intervals[i][1];\n            if (ans.get(ans.size() - 1)[1] < s) {\n                ans.add(intervals[i]);\n            } else {\n                ans.get(ans.size() - 1)[1] = Math.max(ans.get(ans.size() - 1)[1], e);\n            }\n        }\n        return ans.toArray(new int[ans.size()][]);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        intervals.emplace_back(newInterval);\n        return merge(intervals);\n    }\n\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end());\n        vector<vector<int>> ans;\n        ans.emplace_back(intervals[0]);\n        for (int i = 1; i < intervals.size(); ++i) {\n            if (ans.back()[1] < intervals[i][0]) {\n                ans.emplace_back(intervals[i]);\n            } else {\n                ans.back()[1] = max(ans.back()[1], intervals[i][1]);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "length-of-last-word": {
    "approach": "Reverse Traversal + Two Pointers",
    "summary": "We start traversing from the end of the string s, find the first character that is not a space, which is the last character of the last word, and mark the index as i. Then continue to traverse forward, find the first character that is a space, which is the character before the first character of the last word, and mark it as j.",
    "intuition": "The first idea is to split on spaces and take the last token. n ≤ 10^4 would pass, but we scan the whole string and allocate substrings. The waste is every earlier word. The last word sits at the end (possibly behind trailing spaces).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0058.Length%20of%20Last%20Word/README_EN.md",
    "code": {
      "python": "class Solution:\n    def lengthOfLastWord(self, s: str) -> int:\n        i = len(s) - 1\n        while i >= 0 and s[i] == ' ':\n            i -= 1\n        j = i\n        while j >= 0 and s[j] != ' ':\n            j -= 1\n        return i - j",
      "java": "class Solution {\n    public int lengthOfLastWord(String s) {\n        int i = s.length() - 1;\n        while (i >= 0 && s.charAt(i) == ' ') {\n            --i;\n        }\n        int j = i;\n        while (j >= 0 && s.charAt(j) != ' ') {\n            --j;\n        }\n        return i - j;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int lengthOfLastWord(string s) {\n        int i = s.size() - 1;\n        while (~i && s[i] == ' ') {\n            --i;\n        }\n        int j = i;\n        while (~j && s[j] != ' ') {\n            --j;\n        }\n        return i - j;\n    }\n};"
    }
  },
  "rotate-list": {
    "approach": "Fast and Slow Pointers + Link List Concatenation",
    "summary": "First, we check whether the number of nodes in the linked list is less than 2. If so, we directly return head. Otherwise, we first count the number of nodes n in the linked list, and then take the modulus of k by n to get the effective value of k.",
    "intuition": "The first idea is to dump the list into an array, rotate, and rebuild. n ≤ 500 is fine, but k can be 2 × 10^9, so we cannot rotate one step at a time. The bottleneck is both the huge k and locating the new head without random access. Right-rotating k times equals rotating k mod n times;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0061.Rotate%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:\n        if head is None or head.next is None:\n            return head\n        cur, n = head, 0\n        while cur:\n            n += 1\n            cur = cur.next\n        k %= n\n        if k == 0:\n            return head\n        fast = slow = head\n        for _ in range(k):\n            fast = fast.next\n        while fast.next:\n            fast, slow = fast.next, slow.next\n\n        ans = slow.next\n        slow.next = None\n        fast.next = head\n        return ans",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode rotateRight(ListNode head, int k) {\n        if (head == null || head.next == null) {\n            return head;\n        }\n        ListNode cur = head;\n        int n = 0;\n        for (; cur != null; cur = cur.next) {\n            n++;\n        }\n        k %= n;\n        if (k == 0) {\n            return head;\n        }\n        ListNode fast = head;\n        ListNode slow = head;\n        while (k-- > 0) {\n            fast = fast.next;\n        }\n        while (fast.next != null) {\n            fast = fast.next;\n            slow = slow.next;\n        }\n        ListNode ans = slow.next;\n        slow.next = null;\n        fast.next = head;\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* rotateRight(ListNode* head, int k) {\n        if (!head || !head->next) {\n            return head;\n        }\n        ListNode* cur = head;\n        int n = 0;\n        while (cur) {\n            ++n;\n            cur = cur->next;\n        }\n        k %= n;\n        if (k == 0) {\n            return head;\n        }\n        ListNode* fast = head;\n        ListNode* slow = head;\n        while (k--) {\n            fast = fast->next;\n        }\n        while (fast->next) {\n            fast = fast->next;\n            slow = slow->next;\n        }\n        ListNode* ans = slow->next;\n        slow->next = nullptr;\n        fast->next = head;\n        return ans;\n    }\n};"
    }
  },
  "unique-paths": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] to represent the number of paths from the top left corner to (i, j), initially f[0][0] = 1, and the answer is f[m - 1][n - 1]. Consider f[i][j]: - If i > 0, then f[i][j] can be reached by taking one step from f[i - 1][j], so f[i][j] = f[i][j] + f[i - 1][j];",
    "intuition": "The first idea is to search: only right or down, enumerate every path. With m, n ≤ 100, the path count is combinatorial, so a raw search explodes. The bottleneck is revisiting the same cell. Paths into (i, j) come only from above or the left and do not overlap, so the subproblems add.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0062.Unique%20Paths/README_EN.md",
    "code": {
      "python": "class Solution:\n    def uniquePaths(self, m: int, n: int) -> int:\n        f = [[0] * n for _ in range(m)]\n        f[0][0] = 1\n        for i in range(m):\n            for j in range(n):\n                if i:\n                    f[i][j] += f[i - 1][j]\n                if j:\n                    f[i][j] += f[i][j - 1]\n        return f[-1][-1]",
      "java": "class Solution {\n    public int uniquePaths(int m, int n) {\n        var f = new int[m][n];\n        f[0][0] = 1;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (i > 0) {\n                    f[i][j] += f[i - 1][j];\n                }\n                if (j > 0) {\n                    f[i][j] += f[i][j - 1];\n                }\n            }\n        }\n        return f[m - 1][n - 1];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<vector<int>> f(m, vector<int>(n));\n        f[0][0] = 1;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (i) {\n                    f[i][j] += f[i - 1][j];\n                }\n                if (j) {\n                    f[i][j] += f[i][j - 1];\n                }\n            }\n        }\n        return f[m - 1][n - 1];\n    }\n};"
    }
  },
  "unique-paths-ii": {
    "approach": "Memoization Search",
    "summary": "We design a function dfs(i, j) to represent the number of paths from the grid (i, j) to the grid (m - 1, n - 1). Here, m and n are the number of rows and columns of the grid, respectively. The execution process of the function dfs(i, j) is as follows: - If i ≥ m or j ≥ n, or obstacleGrid[i][j] = 1, the number of paths is 0;",
    "intuition": "As in Unique Paths, a raw search that only moves down or right explodes: m, n ≤ 100. Obstacles also break the “first row and column are all 1” shortcut. The bottleneck is expanding the same cell (i, j) many times. From here, out-of-bounds or an obstacle is 0, the destination is 1, otherwise the two branches add.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0063.Unique%20Paths%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def uniquePathsWithObstacles(self, obstacleGrid: list[list[int]]) -> int:\n        @cache\n        def dfs(i: int, j: int) -> int:\n            if i >= m or j >= n or obstacleGrid[i][j]:\n                return 0\n            if i == m - 1 and j == n - 1:\n                return 1\n            return dfs(i + 1, j) + dfs(i, j + 1)\n\n        m, n = len(obstacleGrid), len(obstacleGrid[0])\n        return dfs(0, 0)",
      "java": "class Solution {\n    private Integer[][] f;\n    private int[][] obstacleGrid;\n    private int m;\n    private int n;\n\n    public int uniquePathsWithObstacles(int[][] obstacleGrid) {\n        m = obstacleGrid.length;\n        n = obstacleGrid[0].length;\n        this.obstacleGrid = obstacleGrid;\n        f = new Integer[m][n];\n        return dfs(0, 0);\n    }\n\n    private int dfs(int i, int j) {\n        if (i >= m || j >= n || obstacleGrid[i][j] == 1) {\n            return 0;\n        }\n        if (i == m - 1 && j == n - 1) {\n            return 1;\n        }\n        if (f[i][j] == null) {\n            f[i][j] = dfs(i + 1, j) + dfs(i, j + 1);\n        }\n        return f[i][j];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int uniquePathsWithObstacles(vector<vector<int>>& obstacleGrid) {\n        int m = obstacleGrid.size(), n = obstacleGrid[0].size();\n        vector<vector<int>> f(m, vector<int>(n, -1));\n        auto dfs = [&](this auto&& dfs, int i, int j) {\n            if (i >= m || j >= n || obstacleGrid[i][j]) {\n                return 0;\n            }\n            if (i == m - 1 && j == n - 1) {\n                return 1;\n            }\n            if (f[i][j] == -1) {\n                f[i][j] = dfs(i + 1, j) + dfs(i, j + 1);\n            }\n            return f[i][j];\n        };\n        return dfs(0, 0);\n    }\n};"
    }
  },
  "minimum-path-sum": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] to represent the minimum path sum from the top left corner to (i, j). Initially, f[0][0] = grid[0][0], and the answer is f[m - 1][n - 1]. Consider f[i][j]: - If j = 0, then f[i][j] = f[i - 1][j] + grid[i][j]; - If i = 0, then f[i][j] = f[i][j - 1] + grid[i][j];",
    "intuition": "The first idea is to enumerate every path from the top left to the bottom right and take the smallest sum. m, n ≤ 200, so the number of paths is exponential. The bottleneck is recomputing overlapping prefixes.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0064.Minimum%20Path%20Sum/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minPathSum(self, grid: list[list[int]]) -> int:\n        m, n = len(grid), len(grid[0])\n        f = [[0] * n for _ in range(m)]\n        f[0][0] = grid[0][0]\n        for i in range(1, m):\n            f[i][0] = f[i - 1][0] + grid[i][0]\n        for j in range(1, n):\n            f[0][j] = f[0][j - 1] + grid[0][j]\n        for i in range(1, m):\n            for j in range(1, n):\n                f[i][j] = min(f[i - 1][j], f[i][j - 1]) + grid[i][j]\n        return f[-1][-1]",
      "java": "class Solution {\n    public int minPathSum(int[][] grid) {\n        int m = grid.length, n = grid[0].length;\n        int[][] f = new int[m][n];\n        f[0][0] = grid[0][0];\n        for (int i = 1; i < m; ++i) {\n            f[i][0] = f[i - 1][0] + grid[i][0];\n        }\n        for (int j = 1; j < n; ++j) {\n            f[0][j] = f[0][j - 1] + grid[0][j];\n        }\n        for (int i = 1; i < m; ++i) {\n            for (int j = 1; j < n; ++j) {\n                f[i][j] = Math.min(f[i - 1][j], f[i][j - 1]) + grid[i][j];\n            }\n        }\n        return f[m - 1][n - 1];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        int f[m][n];\n        f[0][0] = grid[0][0];\n        for (int i = 1; i < m; ++i) {\n            f[i][0] = f[i - 1][0] + grid[i][0];\n        }\n        for (int j = 1; j < n; ++j) {\n            f[0][j] = f[0][j - 1] + grid[0][j];\n        }\n        for (int i = 1; i < m; ++i) {\n            for (int j = 1; j < n; ++j) {\n                f[i][j] = min(f[i - 1][j], f[i][j - 1]) + grid[i][j];\n            }\n        }\n        return f[m - 1][n - 1];\n    }\n};"
    }
  },
  "plus-one": {
    "approach": "Simulation",
    "summary": "We start traversing from the last element of the array, add one to the current element, and then take the modulus by 10. If the result is not 0, it means that there is no carry for the current element, and we can directly return the array. Otherwise, the current element is 0 and needs to be carried over.",
    "intuition": "The first idea is to join the digits into an integer and add one. n ≤ 100, so the value overflows ordinary integer types. The bottleneck is a carry that may run all the way to the most significant digit. Adding one never produces a carry other than 1: walk from the least significant digit;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0066.Plus%20One/README_EN.md",
    "code": {
      "python": "class Solution:\n    def plusOne(self, digits: list[int]) -> list[int]:\n        n = len(digits)\n        for i in range(n - 1, -1, -1):\n            digits[i] += 1\n            digits[i] %= 10\n            if digits[i] != 0:\n                return digits\n        return [1] + digits",
      "java": "class Solution {\n    public int[] plusOne(int[] digits) {\n        int n = digits.length;\n        for (int i = n - 1; i >= 0; --i) {\n            ++digits[i];\n            digits[i] %= 10;\n            if (digits[i] != 0) {\n                return digits;\n            }\n        }\n        digits = new int[n + 1];\n        digits[0] = 1;\n        return digits;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> plusOne(vector<int>& digits) {\n        for (int i = digits.size() - 1; i >= 0; --i) {\n            ++digits[i];\n            digits[i] %= 10;\n            if (digits[i] != 0) return digits;\n        }\n        digits.insert(digits.begin(), 1);\n        return digits;\n    }\n};"
    }
  },
  "add-binary": {
    "approach": "Simulation",
    "summary": "We use a variable carry to record the current carry, and two pointers i and j to point to the end of a and b respectively, and add them bit by bit from the end to the beginning.",
    "intuition": "The first idea is to convert both binary strings to integers, add, and convert back. Lengths go up to 10^4, which overflows ordinary integer types. The bottleneck is unequal lengths and a possible extra high carry. This is the same grade-school addition as in decimal: align from the low end and keep a carry.",
    "timeComplexity": "O(max(m, n))",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0067.Add%20Binary/README_EN.md",
    "code": {
      "python": "class Solution:\n    def addBinary(self, a: str, b: str) -> str:\n        ans = []\n        i, j, carry = len(a) - 1, len(b) - 1, 0\n        while i >= 0 or j >= 0 or carry:\n            carry += (0 if i < 0 else int(a[i])) + (0 if j < 0 else int(b[j]))\n            carry, v = divmod(carry, 2)\n            ans.append(str(v))\n            i, j = i - 1, j - 1\n        return \"\".join(ans[::-1])",
      "java": "class Solution {\n    public String addBinary(String a, String b) {\n        var sb = new StringBuilder();\n        int i = a.length() - 1, j = b.length() - 1;\n        for (int carry = 0; i >= 0 || j >= 0 || carry > 0; --i, --j) {\n            carry += (i >= 0 ? a.charAt(i) - '0' : 0) + (j >= 0 ? b.charAt(j) - '0' : 0);\n            sb.append(carry % 2);\n            carry /= 2;\n        }\n        return sb.reverse().toString();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string addBinary(string a, string b) {\n        string ans;\n        int i = a.size() - 1, j = b.size() - 1;\n        for (int carry = 0; i >= 0 || j >= 0 || carry; --i, --j) {\n            carry += (i >= 0 ? a[i] - '0' : 0) + (j >= 0 ? b[j] - '0' : 0);\n            ans.push_back((carry % 2) + '0');\n            carry /= 2;\n        }\n        reverse(ans.begin(), ans.end());\n        return ans;\n    }\n};"
    }
  },
  "text-justification": {
    "approach": "Simulation",
    "summary": "We can simulate the process according to the problem's requirements. Note that if it is the last line, or if there is only one word in the line, then we should align to the left. Otherwise, we should distribute the spaces evenly.",
    "intuition": "The first idea is to pack as many words as possible into a line, then pad with spaces. There are at most 300 words and the width is at most 100, so a linear scan is enough; no backtracking. The bottleneck is not runtime but the spacing rules: the last line and a one-word line must be left-aligned;",
    "timeComplexity": "O(L)",
    "spaceComplexity": "O(L)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0068.Text%20Justification/README_EN.md",
    "code": {
      "python": "class Solution:\n    def fullJustify(self, words: list[str], maxWidth: int) -> list[str]:\n        ans = []\n        i, n = 0, len(words)\n        while i < n:\n            t = []\n            cnt = len(words[i])\n            t.append(words[i])\n            i += 1\n            while i < n and cnt + 1 + len(words[i]) <= maxWidth:\n                cnt += 1 + len(words[i])\n                t.append(words[i])\n                i += 1\n            if i == n or len(t) == 1:\n                left = ' '.join(t)\n                right = ' ' * (maxWidth - len(left))\n                ans.append(left + right)\n                continue\n            space_width = maxWidth - (cnt - len(t) + 1)\n            w, m = divmod(space_width, len(t) - 1)\n            row = []\n            for j, s in enumerate(t[:-1]):\n                row.append(s)\n                row.append(' ' * (w + (1 if j < m else 0)))\n            row.append(t[-1])\n            ans.append(''.join(row))\n        return ans",
      "java": "class Solution {\n    public List<String> fullJustify(String[] words, int maxWidth) {\n        List<String> ans = new ArrayList<>();\n        for (int i = 0, n = words.length; i < n;) {\n            List<String> t = new ArrayList<>();\n            t.add(words[i]);\n            int cnt = words[i].length();\n            ++i;\n            while (i < n && cnt + 1 + words[i].length() <= maxWidth) {\n                cnt += 1 + words[i].length();\n                t.add(words[i++]);\n            }\n            if (i == n || t.size() == 1) {\n                String left = String.join(\" \", t);\n                String right = \" \".repeat(maxWidth - left.length());\n                ans.add(left + right);\n                continue;\n            }\n            int spaceWidth = maxWidth - (cnt - t.size() + 1);\n            int w = spaceWidth / (t.size() - 1);\n            int m = spaceWidth % (t.size() - 1);\n            StringBuilder row = new StringBuilder();\n            for (int j = 0; j < t.size() - 1; ++j) {\n                row.append(t.get(j));\n                row.append(\" \".repeat(w + (j < m ? 1 : 0)));\n            }\n            row.append(t.get(t.size() - 1));\n            ans.add(row.toString());\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<string> fullJustify(vector<string>& words, int maxWidth) {\n        vector<string> ans;\n        for (int i = 0, n = words.size(); i < n;) {\n            vector<string> t = {words[i]};\n            int cnt = words[i].size();\n            ++i;\n            while (i < n && cnt + 1 + words[i].size() <= maxWidth) {\n                cnt += 1 + words[i].size();\n                t.emplace_back(words[i++]);\n            }\n            if (i == n || t.size() == 1) {\n                string left = t[0];\n                for (int j = 1; j < t.size(); ++j) {\n                    left += \" \" + t[j];\n                }\n                string right = string(maxWidth - left.size(), ' ');\n                ans.emplace_back(left + right);\n                continue;\n            }\n            int spaceWidth = maxWidth - (cnt - t.size() + 1);\n            int w = spaceWidth / (t.size() - 1);\n            int m = spaceWidth % (t.size() - 1);\n            string row;\n            for (int j = 0; j < t.size() - 1; ++j) {\n                row += t[j] + string(w + (j < m ? 1 : 0), ' ');\n            }\n            row += t.back();\n            ans.emplace_back(row);\n        }\n        return ans;\n    }\n};"
    }
  },
  "sqrtx": {
    "approach": "Binary Search",
    "summary": "We define the left boundary of the binary search as l = 0 and the right boundary as r = x, then we search for the square root within the range [l, r]. In each step of the search, we find the middle value mid = (l + r + 1) / 2. If mid > x / mid, it means the square root is within the range [l, mid - 1], so we set r = mid - 1.",
    "intuition": "The first idea is to scan i from 0 to x and keep the largest i with i^2 ≤ x. x can be 2^31-1, so a linear scan is too slow, i^2 overflows easily, and `pow` is forbidden. The answer is monotone: if mid^2 ≤ x, a larger candidate might still work; otherwise we must go left. So we binary-search [0, x].",
    "timeComplexity": "O(log x)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0069.Sqrt(x)/README_EN.md",
    "code": {
      "python": "class Solution:\n    def mySqrt(self, x: int) -> int:\n        l, r = 0, x\n        while l < r:\n            mid = (l + r + 1) >> 1\n            if mid > x // mid:\n                r = mid - 1\n            else:\n                l = mid\n        return l",
      "java": "class Solution {\n    public int mySqrt(int x) {\n        int l = 0, r = x;\n        while (l < r) {\n            int mid = (l + r + 1) >>> 1;\n            if (mid > x / mid) {\n                r = mid - 1;\n            } else {\n                l = mid;\n            }\n        }\n        return l;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int mySqrt(int x) {\n        int l = 0, r = x;\n        while (l < r) {\n            int mid = (l + r + 1ll) >> 1;\n            if (mid > x / mid) {\n                r = mid - 1;\n            } else {\n                l = mid;\n            }\n        }\n        return l;\n    }\n};"
    }
  },
  "climbing-stairs": {
    "approach": "Recursion",
    "summary": "We define f[i] to represent the number of ways to climb to the i-th step, then f[i] can be transferred from f[i - 1] and f[i - 2], that is: f[i] = f[i - 1] + f[i - 2] The initial conditions are f[0] = 1 and f[1] = 1, that is, the number of ways to climb to the 0th step is 1, and the number of ways to climb to the 1st step is also 1.",
    "intuition": "The first idea is recursion: the last step is 1 or 2, so f(n) = f(n-1) + f(n-2). n ≤ 45, and a naive recursion re-expands the same subproblems, which explodes. The bottleneck is overlap. This is the Fibonacci sequence, so we can compute it bottom-up.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0070.Climbing%20Stairs/README_EN.md",
    "code": {
      "python": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        a, b = 0, 1\n        for _ in range(n):\n            a, b = b, a + b\n        return b",
      "java": "class Solution {\n    public int climbStairs(int n) {\n        int a = 0, b = 1;\n        for (int i = 0; i < n; ++i) {\n            int c = a + b;\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n        int a = 0, b = 1;\n        for (int i = 0; i < n; ++i) {\n            int c = a + b;\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n};"
    }
  },
  "simplify-path": {
    "approach": "Stack",
    "summary": "We first split the path into a number of substrings split by `'/'`. Then, we traverse each substring and perform the following operations based on the content of the substring: - If the substring is empty or `'.'`, no operation is performed because `'.'` represents the current directory.",
    "intuition": "The first idea is repeated string replace of `'//'`, `'/./'`, and `'/../'`. n ≤ 3000 might pass, but stacked slashes and `'..'` interact, so the replace order is hard to get right. What we need is undo: a valid name must be erasable by `'..'`, while empty segments and `'.'` do not move us.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0071.Simplify%20Path/README_EN.md",
    "code": {
      "python": "class Solution:\n    def simplifyPath(self, path: str) -> str:\n        stk = []\n        for s in path.split('/'):\n            if not s or s == '.':\n                continue\n            if s == '..':\n                if stk:\n                    stk.pop()\n            else:\n                stk.append(s)\n        return '/' + '/'.join(stk)",
      "java": "class Solution {\n    public String simplifyPath(String path) {\n        Deque<String> stk = new ArrayDeque<>();\n        for (String s : path.split(\"/\")) {\n            if (\"\".equals(s) || \".\".equals(s)) {\n                continue;\n            }\n            if (\"..\".equals(s)) {\n                stk.pollLast();\n            } else {\n                stk.offerLast(s);\n            }\n        }\n        return \"/\" + String.join(\"/\", stk);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string simplifyPath(string path) {\n        deque<string> stk;\n        stringstream ss(path);\n        string t;\n        while (getline(ss, t, '/')) {\n            if (t == \"\" || t == \".\") {\n                continue;\n            }\n            if (t == \"..\") {\n                if (!stk.empty()) {\n                    stk.pop_back();\n                }\n            } else {\n                stk.push_back(t);\n            }\n        }\n        if (stk.empty()) {\n            return \"/\";\n        }\n        string ans;\n        for (auto& s : stk) {\n            ans += \"/\" + s;\n        }\n        return ans;\n    }\n};"
    }
  },
  "edit-distance": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] as the minimum number of operations to convert word1 of length i to word2 of length j. f[i][0] = i, f[0][j] = j, i ∈ [1, m], j ∈ [0, n]. We consider f[i][j]: - If word1[i - 1] = word2[j - 1], then we only need to consider the minimum number of operations to convert word1 of length i - 1 to word2 of length j - 1, so…",
    "intuition": "The first idea is recursion: at each position of word1 try insert, delete, or replace, then take the best. Correct, but exponential. m,n ≤ 500 needs a polynomial. The bottleneck is overlapping subproblems — converting prefix i into prefix j is solved many times. Let f[i][j] be that minimum.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0072.Edit%20Distance/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minDistance(self, word1: str, word2: str) -> int:\n        m, n = len(word1), len(word2)\n        f = [[0] * (n + 1) for _ in range(m + 1)]\n        for j in range(1, n + 1):\n            f[0][j] = j\n        for i, a in enumerate(word1, 1):\n            f[i][0] = i\n            for j, b in enumerate(word2, 1):\n                if a == b:\n                    f[i][j] = f[i - 1][j - 1]\n                else:\n                    f[i][j] = min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1\n        return f[m][n]",
      "java": "class Solution {\n    public int minDistance(String word1, String word2) {\n        int m = word1.length(), n = word2.length();\n        int[][] f = new int[m + 1][n + 1];\n        for (int j = 1; j <= n; ++j) {\n            f[0][j] = j;\n        }\n        for (int i = 1; i <= m; ++i) {\n            f[i][0] = i;\n            for (int j = 1; j <= n; ++j) {\n                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {\n                    f[i][j] = f[i - 1][j - 1];\n                } else {\n                    f[i][j] = Math.min(f[i - 1][j], Math.min(f[i][j - 1], f[i - 1][j - 1])) + 1;\n                }\n            }\n        }\n        return f[m][n];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        int m = word1.size(), n = word2.size();\n        int f[m + 1][n + 1];\n        for (int j = 0; j <= n; ++j) {\n            f[0][j] = j;\n        }\n        for (int i = 1; i <= m; ++i) {\n            f[i][0] = i;\n            for (int j = 1; j <= n; ++j) {\n                if (word1[i - 1] == word2[j - 1]) {\n                    f[i][j] = f[i - 1][j - 1];\n                } else {\n                    f[i][j] = min({f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]}) + 1;\n                }\n            }\n        }\n        return f[m][n];\n    }\n};"
    }
  },
  "set-matrix-zeroes": {
    "approach": "Array Mark",
    "summary": "We use arrays `rows` and `cols` to mark the rows and columns to be cleared. Then traverse the matrix again, and clear the elements in the rows and columns marked in `rows` and `cols`.",
    "intuition": "Zeroing a whole row and column as soon as we see a 0 wipes zeros we have not scanned yet, and we cannot tell original zeros from new ones. Copying an O(mn) matrix works, but the follow-up rejects that space. m,n ≤ 200, so two scans are fine. Record which rows and columns must be zeroed, then rewrite.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(m+n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0073.Set%20Matrix%20Zeroes/README_EN.md",
    "code": {
      "python": "class Solution:\n    def setZeroes(self, matrix: list[list[int]]) -> None:\n        m, n = len(matrix), len(matrix[0])\n        row = [False] * m\n        col = [False] * n\n        for i in range(m):\n            for j in range(n):\n                if matrix[i][j] == 0:\n                    row[i] = col[j] = True\n        for i in range(m):\n            for j in range(n):\n                if row[i] or col[j]:\n                    matrix[i][j] = 0",
      "java": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        int m = matrix.length, n = matrix[0].length;\n        boolean[] row = new boolean[m];\n        boolean[] col = new boolean[n];\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (matrix[i][j] == 0) {\n                    row[i] = col[j] = true;\n                }\n            }\n        }\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (row[i] || col[j]) {\n                    matrix[i][j] = 0;\n                }\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        vector<bool> row(m);\n        vector<bool> col(n);\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (matrix[i][j] == 0) {\n                    row[i] = col[j] = true;\n                }\n            }\n        }\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (row[i] || col[j]) {\n                    matrix[i][j] = 0;\n                }\n            }\n        }\n    }\n};"
    }
  },
  "search-a-2d-matrix": {
    "approach": "Binary Search",
    "summary": "We can logically unfold the two-dimensional matrix and then perform binary search.",
    "intuition": "A full scan is O(mn). m,n ≤ 100 would pass, but the problem asks for O(log(mn)). Two dimensions hide a single binary search. Each row increases, and the last of row i is less than the first of row i+1, so concatenating rows is a sorted array of length mn.",
    "timeComplexity": "O(log(mn))",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0074.Search%20a%202D%20Matrix/README_EN.md",
    "code": {
      "python": "class Solution:\n    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:\n        m, n = len(matrix), len(matrix[0])\n        left, right = 0, m * n - 1\n        while left < right:\n            mid = (left + right) >> 1\n            x, y = divmod(mid, n)\n            if matrix[x][y] >= target:\n                right = mid\n            else:\n                left = mid + 1\n        return matrix[left // n][left % n] == target",
      "java": "class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int m = matrix.length, n = matrix[0].length;\n        int left = 0, right = m * n - 1;\n        while (left < right) {\n            int mid = (left + right) >> 1;\n            int x = mid / n, y = mid % n;\n            if (matrix[x][y] >= target) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return matrix[left / n][left % n] == target;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool searchMatrix(vector<vector<int>>& matrix, int target) {\n        int m = matrix.size(), n = matrix[0].size();\n        int left = 0, right = m * n - 1;\n        while (left < right) {\n            int mid = left + right >> 1;\n            int x = mid / n, y = mid % n;\n            if (matrix[x][y] >= target) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return matrix[left / n][left % n] == target;\n    }\n};"
    }
  },
  "minimum-window-substring": {
    "approach": "Counting + Two Pointers",
    "summary": "We use a hash table or array need to count the occurrences of each character in string t, and another hash table or array window to count the occurrences of each character in the sliding window.",
    "intuition": "Enumerate every substring of s and test coverage of t: O(m^2) windows, m ≤ 10^5 will TLE. The follow-up wants O(m+n). Once a window covers, extra characters on the left can go; if it does not cover, only the right end can grow.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(|Sigma|)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0076.Minimum%20Window%20Substring/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        need = Counter(t)\n        window = Counter()\n        cnt = l = 0\n        k, mi = -1, inf\n        for r, c in enumerate(s):\n            window[c] += 1\n            if need[c] >= window[c]:\n                cnt += 1\n            while cnt == len(t):\n                if r - l + 1 < mi:\n                    mi = r - l + 1\n                    k = l\n                if need[s[l]] >= window[s[l]]:\n                    cnt -= 1\n                window[s[l]] -= 1\n                l += 1\n        return \"\" if k < 0 else s[k : k + mi]",
      "java": "class Solution {\n    public String minWindow(String s, String t) {\n        int[] need = new int[128];\n        int[] window = new int[128];\n        for (char c : t.toCharArray()) {\n            ++need[c];\n        }\n        int m = s.length(), n = t.length();\n        int k = -1, mi = m + 1, cnt = 0;\n        for (int l = 0, r = 0; r < m; ++r) {\n            char c = s.charAt(r);\n            if (++window[c] <= need[c]) {\n                ++cnt;\n            }\n            while (cnt == n) {\n                if (r - l + 1 < mi) {\n                    mi = r - l + 1;\n                    k = l;\n                }\n                c = s.charAt(l);\n                if (window[c] <= need[c]) {\n                    --cnt;\n                }\n                --window[c];\n                ++l;\n            }\n        }\n        return k < 0 ? \"\" : s.substring(k, k + mi);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string minWindow(string s, string t) {\n        vector<int> need(128, 0);\n        vector<int> window(128, 0);\n        for (char c : t) {\n            ++need[c];\n        }\n\n        int m = s.length(), n = t.length();\n        int k = -1, mi = m + 1, cnt = 0;\n\n        for (int l = 0, r = 0; r < m; ++r) {\n            char c = s[r];\n            if (++window[c] <= need[c]) {\n                ++cnt;\n            }\n\n            while (cnt == n) {\n                if (r - l + 1 < mi) {\n                    mi = r - l + 1;\n                    k = l;\n                }\n\n                c = s[l];\n                if (window[c] <= need[c]) {\n                    --cnt;\n                }\n                --window[c];\n                ++l;\n            }\n        }\n\n        return k < 0 ? \"\" : s.substr(k, mi);\n    }\n};"
    }
  },
  "combinations": {
    "approach": "Backtracking (Two Ways)",
    "summary": "We design a function dfs(i), which represents starting the search from number i, with the current search path as t, and the answer as ans. The execution logic of the function dfs(i) is as follows: - If the length of the current search path t equals k, then add the current search path to the answer and return.",
    "intuition": "The first idea is all 2^n subsets of 1,...,n, keep those of length k. n ≤ 20 might pass, but most subsets have the wrong size. Order does not matter; each number is in or out, and we can stop a path once its length is k. So dfs(i) handles i: push, recurse i+1, pop, then skip.",
    "timeComplexity": "O(k × C_n^k)",
    "spaceComplexity": "O(k)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0077.Combinations/README_EN.md",
    "code": {
      "python": "class Solution:\n    def combine(self, n: int, k: int) -> list[list[int]]:\n        def dfs(i: int):\n            if len(t) == k:\n                ans.append(t[:])\n                return\n            if i > n:\n                return\n            t.append(i)\n            dfs(i + 1)\n            t.pop()\n            dfs(i + 1)\n\n        ans = []\n        t = []\n        dfs(1)\n        return ans",
      "java": "class Solution {\n    private List<List<Integer>> ans = new ArrayList<>();\n    private List<Integer> t = new ArrayList<>();\n    private int n;\n    private int k;\n\n    public List<List<Integer>> combine(int n, int k) {\n        this.n = n;\n        this.k = k;\n        dfs(1);\n        return ans;\n    }\n\n    private void dfs(int i) {\n        if (t.size() == k) {\n            ans.add(new ArrayList<>(t));\n            return;\n        }\n        if (i > n) {\n            return;\n        }\n        t.add(i);\n        dfs(i + 1);\n        t.remove(t.size() - 1);\n        dfs(i + 1);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> combine(int n, int k) {\n        vector<vector<int>> ans;\n        vector<int> t;\n        function<void(int)> dfs = [&](int i) {\n            if (t.size() == k) {\n                ans.emplace_back(t);\n                return;\n            }\n            if (i > n) {\n                return;\n            }\n            t.emplace_back(i);\n            dfs(i + 1);\n            t.pop_back();\n            dfs(i + 1);\n        };\n        dfs(1);\n        return ans;\n    }\n};"
    }
  },
  "word-search": {
    "approach": "DFS (Backtracking)",
    "summary": "We can enumerate each position (i, j) in the grid as the starting point of the search, and then start a depth-first search from the starting point. If we can search to the end of the word, it means the word exists, otherwise, it means the word does not exist.",
    "intuition": "From every cell, walk length-|word| paths and compare. At most 36 cells and |word| ≤ 15, unpruned search explodes. Match while walking, abort on mismatch, and never reuse a cell. Enumerate starts; dfs(i,j,k) means (i,j) should match word[k].",
    "timeComplexity": "O(mn 3^k)",
    "spaceComplexity": "O(min(mn, k))",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0079.Word%20Search/README_EN.md",
    "code": {
      "python": "class Solution:\n    def exist(self, board: list[list[str]], word: str) -> bool:\n        def dfs(i: int, j: int, k: int) -> bool:\n            if k == len(word) - 1:\n                return board[i][j] == word[k]\n            if board[i][j] != word[k]:\n                return False\n            c = board[i][j]\n            board[i][j] = \"0\"\n            for a, b in pairwise((-1, 0, 1, 0, -1)):\n                x, y = i + a, j + b\n                ok = 0 <= x < m and 0 <= y < n and board[x][y] != \"0\"\n                if ok and dfs(x, y, k + 1):\n                    return True\n            board[i][j] = c\n            return False\n\n        m, n = len(board), len(board[0])\n        return any(dfs(i, j, 0) for i in range(m) for j in range(n))",
      "java": "class Solution {\n    private int m;\n    private int n;\n    private String word;\n    private char[][] board;\n\n    public boolean exist(char[][] board, String word) {\n        m = board.length;\n        n = board[0].length;\n        this.word = word;\n        this.board = board;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (dfs(i, j, 0)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    }\n\n    private boolean dfs(int i, int j, int k) {\n        if (k == word.length() - 1) {\n            return board[i][j] == word.charAt(k);\n        }\n        if (board[i][j] != word.charAt(k)) {\n            return false;\n        }\n        char c = board[i][j];\n        board[i][j] = '0';\n        int[] dirs = {-1, 0, 1, 0, -1};\n        for (int u = 0; u < 4; ++u) {\n            int x = i + dirs[u], y = j + dirs[u + 1];\n            if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '0' && dfs(x, y, k + 1)) {\n                return true;\n            }\n        }\n        board[i][j] = c;\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        int m = board.size(), n = board[0].size();\n        int dirs[5] = {-1, 0, 1, 0, -1};\n        function<bool(int, int, int)> dfs = [&](int i, int j, int k) -> bool {\n            if (k == word.size() - 1) {\n                return board[i][j] == word[k];\n            }\n            if (board[i][j] != word[k]) {\n                return false;\n            }\n            char c = board[i][j];\n            board[i][j] = '0';\n            for (int u = 0; u < 4; ++u) {\n                int x = i + dirs[u], y = j + dirs[u + 1];\n                if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '0' && dfs(x, y, k + 1)) {\n                    return true;\n                }\n            }\n            board[i][j] = c;\n            return false;\n        };\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (dfs(i, j, 0)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    }\n};"
    }
  },
  "remove-duplicates-from-sorted-array-ii": {
    "approach": "Single Pass",
    "summary": "We use a variable k to record the current length of the array that has been processed. Initially, k=0, representing an empty array. Then we traverse the array from left to right. For each element x we traverse, if k < 2 or x ≠ nums[k-2], we put x in the position of nums[k], and then increment k by 1.",
    "intuition": "Copy into a new array, at most two of each value: correct, but the problem wants in-place O(1) extra space. n ≤ 3× 10^4, so one pass. Sorted runs are contiguous; problem 26 keeps one copy, here we keep two.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0080.Remove%20Duplicates%20from%20Sorted%20Array%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def removeDuplicates(self, nums: list[int]) -> int:\n        k = 0\n        for x in nums:\n            if k < 2 or x != nums[k - 2]:\n                nums[k] = x\n                k += 1\n        return k",
      "java": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        int k = 0;\n        for (int x : nums) {\n            if (k < 2 || x != nums[k - 2]) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        int k = 0;\n        for (int x : nums) {\n            if (k < 2 || x != nums[k - 2]) {\n                nums[k++] = x;\n            }\n        }\n        return k;\n    }\n};"
    }
  },
  "remove-duplicates-from-sorted-list-ii": {
    "approach": "Single Pass",
    "summary": "First, we create a dummy head node dummy, and set dummy.next = head. Then we create a pointer pre pointing to dummy, and a pointer cur pointing to head, and start traversing the linked list.",
    "intuition": "The first idea is count frequencies, then rebuild a list of values that appear once. Correct, and n ≤ 300 is tiny, but that wastes “already sorted, so duplicates are adjacent” and uses extra O(n) space. The bottleneck is not using adjacency. Equal values form a contiguous run;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0082.Remove%20Duplicates%20from%20Sorted%20List%20II/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        dummy = pre = ListNode(next=head)\n        cur = head\n        while cur:\n            while cur.next and cur.next.val == cur.val:\n                cur = cur.next\n            if pre.next == cur:\n                pre = cur\n            else:\n                pre.next = cur.next\n            cur = cur.next\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode deleteDuplicates(ListNode head) {\n        ListNode dummy = new ListNode(0, head);\n        ListNode pre = dummy;\n        ListNode cur = head;\n        while (cur != null) {\n            while (cur.next != null && cur.next.val == cur.val) {\n                cur = cur.next;\n            }\n            if (pre.next == cur) {\n                pre = cur;\n            } else {\n                pre.next = cur.next;\n            }\n            cur = cur.next;\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* deleteDuplicates(ListNode* head) {\n        ListNode* dummy = new ListNode(0, head);\n        ListNode* pre = dummy;\n        ListNode* cur = head;\n        while (cur) {\n            while (cur->next && cur->next->val == cur->val) {\n                cur = cur->next;\n            }\n            if (pre->next == cur) {\n                pre = cur;\n            } else {\n                pre->next = cur->next;\n            }\n            cur = cur->next;\n        }\n        return dummy->next;\n    }\n};"
    }
  },
  "partition-list": {
    "approach": "Simulation",
    "summary": "We create two linked lists l and r, one to store nodes less than x and the other to store nodes greater than or equal to x. Then we concatenate them.",
    "intuition": "The first idea is two scans: collect nodes < x, then the rest, and rebuild. Correct, and n ≤ 200 is tiny, but that copies nodes or walks twice, and it is easy to scramble relative order. The bottleneck is splitting and reassembling instead of one pass.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0086.Partition%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:\n        l = ListNode()\n        r = ListNode()\n        tl, tr = l, r\n        while head:\n            if head.val < x:\n                tl.next = head\n                tl = tl.next\n            else:\n                tr.next = head\n                tr = tr.next\n            head = head.next\n        tr.next = None\n        tl.next = r.next\n        return l.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode partition(ListNode head, int x) {\n        ListNode l = new ListNode();\n        ListNode r = new ListNode();\n        ListNode tl = l, tr = r;\n        for (; head != null; head = head.next) {\n            if (head.val < x) {\n                tl.next = head;\n                tl = tl.next;\n            } else {\n                tr.next = head;\n                tr = tr.next;\n            }\n        }\n        tr.next = null;\n        tl.next = r.next;\n        return l.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* partition(ListNode* head, int x) {\n        ListNode* l = new ListNode();\n        ListNode* r = new ListNode();\n        ListNode* tl = l;\n        ListNode* tr = r;\n        for (; head; head = head->next) {\n            if (head->val < x) {\n                tl->next = head;\n                tl = tl->next;\n            } else {\n                tr->next = head;\n                tr = tr->next;\n            }\n        }\n        tr->next = nullptr;\n        tl->next = r->next;\n        return l->next;\n    }\n};"
    }
  },
  "merge-sorted-array": {
    "approach": "Two Pointers",
    "summary": "We use two pointers i and j pointing to the end of two arrays, and a pointer k pointing to the end of the merged array. Every time we compare the two elements at the end of the two arrays, and move the larger one to the end of the merged array.",
    "intuition": "The first idea is allocate another array, merge from the front, copy back into nums1. Correct, and m + n ≤ 200 is tiny, but that uses O(m + n) extra space and is not in-place. The bottleneck is writing from the left: it overwrites values in nums1 we have not consumed. The spare slots sit at the tail.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0088.Merge%20Sorted%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:\n        k = m + n - 1\n        i, j = m - 1, n - 1\n        while j >= 0:\n            if i >= 0 and nums1[i] > nums2[j]:\n                nums1[k] = nums1[i]\n                i -= 1\n            else:\n                nums1[k] = nums2[j]\n                j -= 1\n            k -= 1",
      "java": "class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        for (int i = m - 1, j = n - 1, k = m + n - 1; j >= 0; --k) {\n            nums1[k] = i >= 0 && nums1[i] > nums2[j] ? nums1[i--] : nums2[j--];\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        for (int i = m - 1, j = n - 1, k = m + n - 1; ~j; --k) {\n            nums1[k] = i >= 0 && nums1[i] > nums2[j] ? nums1[i--] : nums2[j--];\n        }\n    }\n};"
    }
  },
  "reverse-linked-list-ii": {
    "approach": "Simulation",
    "summary": "Define a dummy head node `dummy`, pointing to the head node `head` of the linked list. Then define a pointer `pre` pointing to `dummy`. Start traversing the linked list from the dummy head node. When you traverse to the left node, point `pre` to this node.",
    "intuition": "We could cut out [left,right], reverse it, and splice it back, but left=1 replaces the head and we have to remember several cut points. The follow-up asks for one pass. The key: head-insert each node of the range right after the predecessor of left. That reverses in place. A dummy node covers left=1.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0092.Reverse%20Linked%20List%20II/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def reverseBetween(\n        self, head: Optional[ListNode], left: int, right: int\n    ) -> Optional[ListNode]:\n        if head.next is None or left == right:\n            return head\n        dummy = ListNode(0, head)\n        pre = dummy\n        for _ in range(left - 1):\n            pre = pre.next\n        p, q = pre, pre.next\n        cur = q\n        for _ in range(right - left + 1):\n            t = cur.next\n            cur.next = pre\n            pre, cur = cur, t\n        p.next = pre\n        q.next = cur\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode reverseBetween(ListNode head, int left, int right) {\n        if (head.next == null || left == right) {\n            return head;\n        }\n        ListNode dummy = new ListNode(0, head);\n        ListNode pre = dummy;\n        for (int i = 0; i < left - 1; ++i) {\n            pre = pre.next;\n        }\n        ListNode p = pre;\n        ListNode q = pre.next;\n        ListNode cur = q;\n        for (int i = 0; i < right - left + 1; ++i) {\n            ListNode t = cur.next;\n            cur.next = pre;\n            pre = cur;\n            cur = t;\n        }\n        p.next = pre;\n        q.next = cur;\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseBetween(ListNode* head, int left, int right) {\n        if (!head->next || left == right) {\n            return head;\n        }\n        ListNode* dummy = new ListNode(0, head);\n        ListNode* pre = dummy;\n        for (int i = 0; i < left - 1; ++i) {\n            pre = pre->next;\n        }\n        ListNode *p = pre, *q = pre->next;\n        ListNode* cur = q;\n        for (int i = 0; i < right - left + 1; ++i) {\n            ListNode* t = cur->next;\n            cur->next = pre;\n            pre = cur;\n            cur = t;\n        }\n        p->next = pre;\n        q->next = cur;\n        return dummy->next;\n    }\n};"
    }
  },
  "interleaving-string": {
    "approach": "Memoization Search",
    "summary": "Let's denote the length of string s_1 as m and the length of string s_2 as n. If m + n ≠ |s_3|, then s_3 is definitely not an interleaving string of s_1 and s_2, so we return `false`. Next, we design a function dfs(i, j), which represents whether the remaining part of s_3 can be interleaved from the ith character of s_1 and the jth…",
    "intuition": "An interleaving keeps the relative order of s_1 and s_2, so lengths must match first. Brute force chooses the next char from s_1 or s_2 at every step and explodes. The state is only “how much of s_1 and s_2 we have used”: s_3’s index is k=i+j. A choice is legal iff s_1[i] or s_2[j] equals s_3[k].",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0097.Interleaving%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:\n        @cache\n        def dfs(i: int, j: int) -> bool:\n            if i >= m and j >= n:\n                return True\n            k = i + j\n            if i < m and s1[i] == s3[k] and dfs(i + 1, j):\n                return True\n            if j < n and s2[j] == s3[k] and dfs(i, j + 1):\n                return True\n            return False\n\n        m, n = len(s1), len(s2)\n        if m + n != len(s3):\n            return False\n        return dfs(0, 0)",
      "java": "class Solution {\n    private Map<List<Integer>, Boolean> f = new HashMap<>();\n    private String s1;\n    private String s2;\n    private String s3;\n    private int m;\n    private int n;\n\n    public boolean isInterleave(String s1, String s2, String s3) {\n        m = s1.length();\n        n = s2.length();\n        if (m + n != s3.length()) {\n            return false;\n        }\n        this.s1 = s1;\n        this.s2 = s2;\n        this.s3 = s3;\n        return dfs(0, 0);\n    }\n\n    private boolean dfs(int i, int j) {\n        if (i >= m && j >= n) {\n            return true;\n        }\n        var key = List.of(i, j);\n        if (f.containsKey(key)) {\n            return f.get(key);\n        }\n        int k = i + j;\n        boolean ans = false;\n        if (i < m && s1.charAt(i) == s3.charAt(k) && dfs(i + 1, j)) {\n            ans = true;\n        }\n        if (!ans && j < n && s2.charAt(j) == s3.charAt(k) && dfs(i, j + 1)) {\n            ans = true;\n        }\n        f.put(key, ans);\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isInterleave(string s1, string s2, string s3) {\n        int m = s1.size(), n = s2.size();\n        if (m + n != s3.size()) {\n            return false;\n        }\n        vector<vector<int>> f(m + 1, vector<int>(n + 1, -1));\n        function<bool(int, int)> dfs = [&](int i, int j) {\n            if (i >= m && j >= n) {\n                return true;\n            }\n            if (f[i][j] != -1) {\n                return f[i][j] == 1;\n            }\n            f[i][j] = 0;\n            int k = i + j;\n            if (i < m && s1[i] == s3[k] && dfs(i + 1, j)) {\n                f[i][j] = 1;\n            }\n            if (!f[i][j] && j < n && s2[j] == s3[k] && dfs(i, j + 1)) {\n                f[i][j] = 1;\n            }\n            return f[i][j] == 1;\n        };\n        return dfs(0, 0);\n    }\n};"
    }
  },
  "validate-binary-search-tree": {
    "approach": "Recursion",
    "summary": "We can perform a recursive in-order traversal on the binary tree. If the result of the traversal is strictly ascending, then this tree is a binary search tree. Therefore, we use a variable `prev` to save the last node we traversed. Initially, `prev = -∞`. Then we recursively traverse the left subtree.",
    "intuition": "Checking only “left < root < right” is not enough: the maximum in the left subtree must also be less than the root. We can pass an allowed range, or use the BST fact that inorder is strictly increasing. During inorder, remember the previous value; the current one must be larger.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0098.Validate%20Binary%20Search%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def isValidBST(self, root: Optional[TreeNode]) -> bool:\n        def dfs(root: Optional[TreeNode]) -> bool:\n            if root is None:\n                return True\n            if not dfs(root.left):\n                return False\n            nonlocal prev\n            if prev >= root.val:\n                return False\n            prev = root.val\n            return dfs(root.right)\n\n        prev = -inf\n        return dfs(root)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private TreeNode prev;\n\n    public boolean isValidBST(TreeNode root) {\n        return dfs(root);\n    }\n\n    private boolean dfs(TreeNode root) {\n        if (root == null) {\n            return true;\n        }\n        if (!dfs(root.left)) {\n            return false;\n        }\n        if (prev != null && prev.val >= root.val) {\n            return false;\n        }\n        prev = root;\n        return dfs(root.right);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        TreeNode* prev = nullptr;\n        function<bool(TreeNode*)> dfs = [&](TreeNode* root) {\n            if (!root) {\n                return true;\n            }\n            if (!dfs(root->left)) {\n                return false;\n            }\n            if (prev && prev->val >= root->val) {\n                return false;\n            }\n            prev = root;\n            return dfs(root->right);\n        };\n        return dfs(root);\n    }\n};"
    }
  },
  "same-tree": {
    "approach": "DFS",
    "summary": "We can use the DFS recursive method to solve this problem. First, determine whether the root nodes of the two binary trees are the same. If both root nodes are null, then the two binary trees are the same. If only one of the root nodes is null, then the two binary trees are definitely different.",
    "intuition": "Whether two trees are the same depends on matching structure and values at every corresponding position. Collecting both traversals and comparing sequences still needs a sentinel encoding for missing children. n ≤ 100, so recursion is fine.",
    "timeComplexity": "O(min(m, n))",
    "spaceComplexity": "O(min(m, n))",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0100.Same%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n        if p == q:\n            return True\n        if p is None or q is None or p.val != q.val:\n            return False\n        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        if (p == q) return true;\n        if (p == null || q == null || p.val != q.val) return false;\n        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    bool isSameTree(TreeNode* p, TreeNode* q) {\n        if (p == q) return true;\n        if (!p || !q || p->val != q->val) return false;\n        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);\n    }\n};"
    }
  },
  "symmetric-tree": {
    "approach": "Recursion",
    "summary": "We design a function dfs(root1, root2) to determine whether two binary trees are symmetric. The answer is dfs(root.left, root.right). The logic of the function dfs(root1, root2) is as follows: - If both root1 and root2 are null, the two binary trees are symmetric, and we return `true`;",
    "intuition": "Symmetry means the left subtree mirrors the right, not that each subtree matches itself. The follow-up asks for both recursion and iteration; n ≤ 1000, so one pass is enough. A pair of nodes is symmetric iff their values match and the left child of one mirrors the right child of the other (and vice versa).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0101.Symmetric%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def isSymmetric(self, root: Optional[TreeNode]) -> bool:\n        def dfs(root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:\n            if root1 == root2:\n                return True\n            if root1 is None or root2 is None or root1.val != root2.val:\n                return False\n            return dfs(root1.left, root2.right) and dfs(root1.right, root2.left)\n\n        return dfs(root.left, root.right)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean isSymmetric(TreeNode root) {\n        return dfs(root.left, root.right);\n    }\n\n    private boolean dfs(TreeNode root1, TreeNode root2) {\n        if (root1 == root2) {\n            return true;\n        }\n        if (root1 == null || root2 == null || root1.val != root2.val) {\n            return false;\n        }\n        return dfs(root1.left, root2.right) && dfs(root1.right, root2.left);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    bool isSymmetric(TreeNode* root) {\n        auto dfs = [&](this auto&& dfs, TreeNode* root1, TreeNode* root2) -> bool {\n            if (root1 == root2) {\n                return true;\n            }\n            if (!root1 || !root2 || root1->val != root2->val) {\n                return false;\n            }\n            return dfs(root1->left, root2->right) && dfs(root1->right, root2->left);\n        };\n        return dfs(root->left, root->right);\n    }\n};"
    }
  },
  "binary-tree-level-order-traversal": {
    "approach": "BFS",
    "summary": "We can use the BFS method to solve this problem. First, enqueue the root node, then continuously perform the following operations until the queue is empty: - Traverse all nodes in the current queue, store their values in a temporary array t, and then enqueue their child nodes. - Store the temporary array t in the answer array.",
    "intuition": "We must emit values level by level. DFS can record depth and group later, but then left-to-right order needs extra work. n ≤ 2000, and a level holds at most O(n) nodes. BFS expands by level: the nodes currently in the queue are exactly one level.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0102.Binary%20Tree%20Level%20Order%20Traversal/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def levelOrder(self, root: Optional[TreeNode]) -> list[list[int]]:\n        ans = []\n        if root is None:\n            return ans\n        q = deque([root])\n        while q:\n            t = []\n            for _ in range(len(q)):\n                node = q.popleft()\n                t.append(node.val)\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(t)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> ans = new ArrayList<>();\n        if (root == null) {\n            return ans;\n        }\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            List<Integer> t = new ArrayList<>();\n            for (int n = q.size(); n > 0; --n) {\n                TreeNode node = q.poll();\n                t.add(node.val);\n                if (node.left != null) {\n                    q.offer(node.left);\n                }\n                if (node.right != null) {\n                    q.offer(node.right);\n                }\n            }\n            ans.add(t);\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        vector<vector<int>> ans;\n        if (!root) return ans;\n        queue<TreeNode*> q{{root}};\n        while (!q.empty()) {\n            vector<int> t;\n            for (int n = q.size(); n; --n) {\n                auto node = q.front();\n                q.pop();\n                t.push_back(node->val);\n                if (node->left) {\n                    q.push(node->left);\n                }\n                if (node->right) {\n                    q.push(node->right);\n                }\n            }\n            ans.push_back(t);\n        }\n        return ans;\n    }\n};"
    }
  },
  "binary-tree-zigzag-level-order-traversal": {
    "approach": "BFS",
    "summary": "To implement zigzag level order traversal, we need to add a flag `left` on the basis of level order traversal. This flag is used to mark the order of the node values in the current level. If `left` is `true`, the node values of the current level are stored in the result array `ans` from left to right.",
    "intuition": "Unlike ordinary level order, odd levels stay left-to-right and even levels go right-to-left. Building each level and reversing some of them is still O(n). n ≤ 2000 is fine. We keep BFS and add a direction flag. After a level is collected, reverse it when the flag says right-to-left, then flip the flag.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0103.Binary%20Tree%20Zigzag%20Level%20Order%20Traversal/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> list[list[int]]:\n        ans = []\n        if root is None:\n            return ans\n        q = deque([root])\n        ans = []\n        left = 1\n        while q:\n            t = []\n            for _ in range(len(q)):\n                node = q.popleft()\n                t.append(node.val)\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(t if left else t[::-1])\n            left ^= 1\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {\n        List<List<Integer>> ans = new ArrayList<>();\n        if (root == null) {\n            return ans;\n        }\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        boolean left = true;\n        while (!q.isEmpty()) {\n            List<Integer> t = new ArrayList<>();\n            for (int n = q.size(); n > 0; --n) {\n                TreeNode node = q.poll();\n                t.add(node.val);\n                if (node.left != null) {\n                    q.offer(node.left);\n                }\n                if (node.right != null) {\n                    q.offer(node.right);\n                }\n            }\n            if (!left) {\n                Collections.reverse(t);\n            }\n            ans.add(t);\n            left = !left;\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {\n        vector<vector<int>> ans;\n        if (!root) {\n            return ans;\n        }\n        queue<TreeNode*> q{{root}};\n        int left = 1;\n        while (!q.empty()) {\n            vector<int> t;\n            for (int n = q.size(); n; --n) {\n                auto node = q.front();\n                q.pop();\n                t.emplace_back(node->val);\n                if (node->left) {\n                    q.push(node->left);\n                }\n                if (node->right) {\n                    q.push(node->right);\n                }\n            }\n            if (!left) {\n                reverse(t.begin(), t.end());\n            }\n            ans.emplace_back(t);\n            left ^= 1;\n        }\n        return ans;\n    }\n};"
    }
  },
  "maximum-depth-of-binary-tree": {
    "approach": "Recursion",
    "summary": "Recursively traverse the left and right subtrees, calculate the maximum depth of the left and right subtrees, and then take the maximum value plus 1.",
    "intuition": "Depth is the number of nodes on the longest root-to-leaf path. Level-order counting of layers works, and n ≤ 10^4 is fine. A tree is recursive: the depth is one plus the larger of the two subtree depths, and the empty tree has depth 0. Recurse on both children and take the max.",
    "timeComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0104.Maximum%20Depth%20of%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def maxDepth(self, root: TreeNode) -> int:\n        if root is None:\n            return 0\n        l, r = self.maxDepth(root.left), self.maxDepth(root.right)\n        return 1 + max(l, r)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) {\n            return 0;\n        }\n        int l = maxDepth(root.left);\n        int r = maxDepth(root.right);\n        return 1 + Math.max(l, r);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        if (!root) return 0;\n        int l = maxDepth(root->left), r = maxDepth(root->right);\n        return 1 + max(l, r);\n    }\n};"
    }
  },
  "construct-binary-tree-from-preorder-and-inorder-traversal": {
    "approach": "Hash Table + Recursion",
    "summary": "The first node preorder[0] in the pre-order sequence is the root node. We find the position k of the root node in the in-order sequence, which can divide the in-order sequence into the left subtree inorder[0..k] and the right subtree inorder[k+1..].",
    "intuition": "Preorder gives the root order; inorder splits each root into left and right subtrees. Scanning inorder for the root every time can cost O(n^2); n ≤ 3000 is tight. Values are unique, so we map each inorder value to its index once. The first value of the current preorder slice is the root;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0105.Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def buildTree(self, preorder: list[int], inorder: list[int]) -> Optional[TreeNode]:\n        def dfs(i: int, j: int, n: int) -> Optional[TreeNode]:\n            if n <= 0:\n                return None\n            v = preorder[i]\n            k = d[v]\n            l = dfs(i + 1, j, k - j)\n            r = dfs(i + 1 + k - j, k + 1, n - k + j - 1)\n            return TreeNode(v, l, r)\n\n        d = {v: i for i, v in enumerate(inorder)}\n        return dfs(0, 0, len(preorder))",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private int[] preorder;\n    private Map<Integer, Integer> d = new HashMap<>();\n\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        int n = preorder.length;\n        this.preorder = preorder;\n        for (int i = 0; i < n; ++i) {\n            d.put(inorder[i], i);\n        }\n        return dfs(0, 0, n);\n    }\n\n    private TreeNode dfs(int i, int j, int n) {\n        if (n <= 0) {\n            return null;\n        }\n        int v = preorder[i];\n        int k = d.get(v);\n        TreeNode l = dfs(i + 1, j, k - j);\n        TreeNode r = dfs(i + 1 + k - j, k + 1, n - 1 - (k - j));\n        return new TreeNode(v, l, r);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {\n        int n = preorder.size();\n        unordered_map<int, int> d;\n        for (int i = 0; i < n; ++i) {\n            d[inorder[i]] = i;\n        }\n        function<TreeNode*(int, int, int)> dfs = [&](int i, int j, int n) -> TreeNode* {\n            if (n <= 0) {\n                return nullptr;\n            }\n            int v = preorder[i];\n            int k = d[v];\n            TreeNode* l = dfs(i + 1, j, k - j);\n            TreeNode* r = dfs(i + 1 + k - j, k + 1, n - 1 - (k - j));\n            return new TreeNode(v, l, r);\n        };\n        return dfs(0, 0, n);\n    }\n};"
    }
  },
  "construct-binary-tree-from-inorder-and-postorder-traversal": {
    "approach": "Hash Table + Recursion",
    "summary": "The last node in the post-order traversal is the root node. We can find the position of the root node in the in-order traversal, and then recursively construct the left and right subtrees. Specifically, we first use a hash table d to store the position of each node in the in-order traversal.",
    "intuition": "The last postorder value is the root; inorder again splits left and right. Linear search for the root each time can be O(n^2). Values are unique, so we index inorder first. The last value of the current postorder slice is the root;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0106.Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def buildTree(self, inorder: list[int], postorder: list[int]) -> Optional[TreeNode]:\n        def dfs(i: int, j: int, n: int) -> Optional[TreeNode]:\n            if n <= 0:\n                return None\n            v = postorder[j + n - 1]\n            k = d[v]\n            l = dfs(i, j, k - i)\n            r = dfs(k + 1, j + k - i, n - k + i - 1)\n            return TreeNode(v, l, r)\n\n        d = {v: i for i, v in enumerate(inorder)}\n        return dfs(0, 0, len(inorder))",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private Map<Integer, Integer> d = new HashMap<>();\n    private int[] postorder;\n\n    public TreeNode buildTree(int[] inorder, int[] postorder) {\n        this.postorder = postorder;\n        int n = inorder.length;\n        for (int i = 0; i < n; ++i) {\n            d.put(inorder[i], i);\n        }\n        return dfs(0, 0, n);\n    }\n\n    private TreeNode dfs(int i, int j, int n) {\n        if (n <= 0) {\n            return null;\n        }\n        int v = postorder[j + n - 1];\n        int k = d.get(v);\n        TreeNode l = dfs(i, j, k - i);\n        TreeNode r = dfs(k + 1, j + k - i, n - k + i - 1);\n        return new TreeNode(v, l, r);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) {\n        unordered_map<int, int> d;\n        int n = inorder.size();\n        for (int i = 0; i < n; ++i) {\n            d[inorder[i]] = i;\n        }\n        function<TreeNode*(int, int, int)> dfs = [&](int i, int j, int n) -> TreeNode* {\n            if (n <= 0) {\n                return nullptr;\n            }\n            int v = postorder[j + n - 1];\n            int k = d[v];\n            auto l = dfs(i, j, k - i);\n            auto r = dfs(k + 1, j + k - i, n - k + i - 1);\n            return new TreeNode(v, l, r);\n        };\n        return dfs(0, 0, n);\n    }\n};"
    }
  },
  "convert-sorted-array-to-binary-search-tree": {
    "approach": "Binary Search + Recursion",
    "summary": "We design a recursive function dfs(l, r), which represents that the values of the nodes to be constructed in the current binary search tree are within the index range [l, r] of the array nums. This function returns the root node of the constructed binary search tree. The execution process of the function dfs(l, r) is as follows: 1.",
    "intuition": "A sorted array is already the inorder sequence of some BST. Always picking the leftmost or rightmost value as the root yields a chain of height n, which is not height-balanced. n ≤ 10^4. The midpoint of an interval leaves the two sides differing by at most one element, so the height stays balanced.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0108.Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def sortedArrayToBST(self, nums: list[int]) -> Optional[TreeNode]:\n        def dfs(l: int, r: int) -> Optional[TreeNode]:\n            if l > r:\n                return None\n            mid = (l + r) >> 1\n            return TreeNode(nums[mid], dfs(l, mid - 1), dfs(mid + 1, r))\n\n        return dfs(0, len(nums) - 1)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private int[] nums;\n\n    public TreeNode sortedArrayToBST(int[] nums) {\n        this.nums = nums;\n        return dfs(0, nums.length - 1);\n    }\n\n    private TreeNode dfs(int l, int r) {\n        if (l > r) {\n            return null;\n        }\n        int mid = (l + r) >> 1;\n        return new TreeNode(nums[mid], dfs(l, mid - 1), dfs(mid + 1, r));\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* sortedArrayToBST(vector<int>& nums) {\n        auto dfs = [&](this auto&& dfs, int l, int r) -> TreeNode* {\n            if (l > r) {\n                return nullptr;\n            }\n            int mid = (l + r) >> 1;\n            return new TreeNode(nums[mid], dfs(l, mid - 1), dfs(mid + 1, r));\n        };\n        return dfs(0, nums.size() - 1);\n    }\n};"
    }
  },
  "path-sum": {
    "approach": "Recursion",
    "summary": "Starting from the root node, recursively traverse the tree and update the value of the node to the path sum from the root node to that node. When you traverse to a leaf node, determine whether this path sum is equal to the target value. If it is equal, return `true`, otherwise return `false`.",
    "intuition": "We need a root-to-leaf path whose values sum to the target. Enumerating every path works for n ≤ 5000, but copying paths is extra work. Accumulate the running sum on the way down and test it only at a leaf. Either child succeeding is enough; the full path need not be stored.",
    "timeComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0112.Path%20Sum/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:\n        def dfs(root, s):\n            if root is None:\n                return False\n            s += root.val\n            if root.left is None and root.right is None and s == targetSum:\n                return True\n            return dfs(root.left, s) or dfs(root.right, s)\n\n        return dfs(root, 0)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean hasPathSum(TreeNode root, int targetSum) {\n        return dfs(root, targetSum);\n    }\n\n    private boolean dfs(TreeNode root, int s) {\n        if (root == null) {\n            return false;\n        }\n        s -= root.val;\n        if (root.left == null && root.right == null && s == 0) {\n            return true;\n        }\n        return dfs(root.left, s) || dfs(root.right, s);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        function<bool(TreeNode*, int)> dfs = [&](TreeNode* root, int s) -> int {\n            if (!root) return false;\n            s += root->val;\n            if (!root->left && !root->right && s == targetSum) return true;\n            return dfs(root->left, s) || dfs(root->right, s);\n        };\n        return dfs(root, 0);\n    }\n};"
    }
  },
  "flatten-binary-tree-to-linked-list": {
    "approach": "Find Predecessor Node",
    "summary": "The visit order of preorder traversal is \"root, left subtree, right subtree\". After the last node of the left subtree is visited, the right subtree node of the root node will be visited next.",
    "intuition": "A preorder flatten can build a new list with recursion or a stack, but the follow-up asks for O(1) extra space in place. n ≤ 2000. After the left subtree in preorder comes the original right subtree.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0114.Flatten%20Binary%20Tree%20to%20Linked%20List/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def flatten(self, root: Optional[TreeNode]) -> None:\n        \"\"\"\n        Do not return anything, modify root in-place instead.\n        \"\"\"\n        while root:\n            if root.left:\n                pre = root.left\n                while pre.right:\n                    pre = pre.right\n                pre.right = root.right\n                root.right = root.left\n                root.left = None\n            root = root.right",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public void flatten(TreeNode root) {\n        while (root != null) {\n            if (root.left != null) {\n                TreeNode pre = root.left;\n                while (pre.right != null) {\n                    pre = pre.right;\n                }\n\n                pre.right = root.right;\n\n                root.right = root.left;\n                root.left = null;\n            }\n            root = root.right;\n        }\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    void flatten(TreeNode* root) {\n        while (root) {\n            if (root->left) {\n                TreeNode* pre = root->left;\n                while (pre->right) {\n                    pre = pre->right;\n                }\n                pre->right = root->right;\n                root->right = root->left;\n                root->left = nullptr;\n            }\n            root = root->right;\n        }\n    }\n};"
    }
  },
  "populating-next-right-pointers-in-each-node-ii": {
    "approach": "BFS",
    "summary": "We use a queue q for level order traversal. Each time we traverse a level, we connect the nodes of the current level in order.",
    "intuition": "Unlike the previous problem, the tree need not be perfect, so a left child does not always connect to a right child. Level-order is still correct: dequeue a level and link neighbors. n ≤ 6000.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0117.Populating%20Next%20Right%20Pointers%20in%20Each%20Node%20II/README_EN.md",
    "code": {
      "python": "\"\"\"\n# Definition for a Node.\nclass Node:\n    def __init__(self, val: int = 0, left: 'Node' = None, right: 'Node' = None, next: 'Node' = None):\n        self.val = val\n        self.left = left\n        self.right = right\n        self.next = next\n\"\"\"\n\n\nclass Solution:\n    def connect(self, root: \"Node\") -> \"Node\":\n        if root is None:\n            return root\n        q = deque([root])\n        while q:\n            p = None\n            for _ in range(len(q)):\n                node = q.popleft()\n                if p:\n                    p.next = node\n                p = node\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n        return root",
      "java": "/*\n// Definition for a Node.\nclass Node {\n    public int val;\n    public Node left;\n    public Node right;\n    public Node next;\n\n    public Node() {}\n\n    public Node(int _val) {\n        val = _val;\n    }\n\n    public Node(int _val, Node _left, Node _right, Node _next) {\n        val = _val;\n        left = _left;\n        right = _right;\n        next = _next;\n    }\n};\n*/\n\nclass Solution {\n    public Node connect(Node root) {\n        if (root == null) {\n            return root;\n        }\n        Deque<Node> q = new ArrayDeque<>();\n        q.offerLast(root);\n        while (!q.isEmpty()) {\n            Node p = null;\n            for (int n = q.size(); n > 0; --n) {\n                Node node = q.pollFirst();\n                if (p != null) {\n                    p.next = node;\n                }\n                p = node;\n                if (node.left != null) {\n                    q.offerLast(node.left);\n                }\n                if (node.right != null) {\n                    q.offerLast(node.right);\n                }\n            }\n        }\n        return root;\n    }\n}",
      "cpp": "/*\n// Definition for a Node.\nclass Node {\npublic:\n    int val;\n    Node* left;\n    Node* right;\n    Node* next;\n\n    Node() : val(0), left(NULL), right(NULL), next(NULL) {}\n\n    Node(int _val) : val(_val), left(NULL), right(NULL), next(NULL) {}\n\n    Node(int _val, Node* _left, Node* _right, Node* _next)\n        : val(_val), left(_left), right(_right), next(_next) {}\n};\n*/\n\nclass Solution {\npublic:\n    Node* connect(Node* root) {\n        if (!root) {\n            return root;\n        }\n        queue<Node*> q{{root}};\n        while (!q.empty()) {\n            Node* p = nullptr;\n            for (int n = q.size(); n; --n) {\n                Node* node = q.front();\n                q.pop();\n                if (p) {\n                    p->next = node;\n                }\n                p = node;\n                if (node->left) {\n                    q.push(node->left);\n                }\n                if (node->right) {\n                    q.push(node->right);\n                }\n            }\n        }\n        return root;\n    }\n};"
    }
  },
  "triangle": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] as the minimum path sum from the bottom of the triangle to position (i, j). Here, position (i, j) refers to the position in row i and column j of the triangle (both indexed from 0). We have the following state transition equation: f[i][j] = min(f[i + 1][j], f[i + 1][j + 1]) + triangle[i][j] The answer is f[0][0].",
    "intuition": "Each step may only move to an adjacent cell on the next row; enumerating paths grows exponentially with the number of rows. Subproblems overlap: the best path from a cell depends only on the two cells below. Define f[i][j] bottom-up as the min path from that cell to the last row.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0120.Triangle/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minimumTotal(self, triangle: list[list[int]]) -> int:\n        n = len(triangle)\n        f = [[0] * (n + 1) for _ in range(n + 1)]\n        for i in range(n - 1, -1, -1):\n            for j in range(i + 1):\n                f[i][j] = min(f[i + 1][j], f[i + 1][j + 1]) + triangle[i][j]\n        return f[0][0]",
      "java": "class Solution {\n    public int minimumTotal(List<List<Integer>> triangle) {\n        int n = triangle.size();\n        int[][] f = new int[n + 1][n + 1];\n        for (int i = n - 1; i >= 0; --i) {\n            for (int j = 0; j <= i; ++j) {\n                f[i][j] = Math.min(f[i + 1][j], f[i + 1][j + 1]) + triangle.get(i).get(j);\n            }\n        }\n        return f[0][0];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minimumTotal(vector<vector<int>>& triangle) {\n        int n = triangle.size();\n        vector<vector<int>> f(n + 1, vector<int>(n + 1, 0));\n        for (int i = n - 1; i >= 0; --i) {\n            for (int j = 0; j <= i; ++j) {\n                f[i][j] = min(f[i + 1][j], f[i + 1][j + 1]) + triangle[i][j];\n            }\n        }\n        return f[0][0];\n    }\n};"
    }
  },
  "best-time-to-buy-and-sell-stock": {
    "approach": "Enumerate + Maintain the Minimum Value of the Prefix",
    "summary": "We can enumerate each element of the array nums as the selling price. Then we need to find a minimum value in front of it as the purchase price to maximize the profit. Therefore, we use a variable mi to maintain the prefix minimum value of the array nums.",
    "intuition": "One buy and one sell; trying every pair is O(n^2) and n can reach 10^5. For a fixed sell day the best buy is the minimum price before it. Scan while keeping the prefix minimum, update the answer by today's price minus that minimum, then fold today into the prefix.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0121.Best%20Time%20to%20Buy%20and%20Sell%20Stock/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        ans, mi = 0, inf\n        for v in prices:\n            ans = max(ans, v - mi)\n            mi = min(mi, v)\n        return ans",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        int ans = 0, mi = prices[0];\n        for (int v : prices) {\n            ans = Math.max(ans, v - mi);\n            mi = Math.min(mi, v);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int ans = 0, mi = prices[0];\n        for (int& v : prices) {\n            ans = max(ans, v - mi);\n            mi = min(mi, v);\n        }\n        return ans;\n    }\n};"
    }
  },
  "best-time-to-buy-and-sell-stock-ii": {
    "approach": "Greedy Algorithm",
    "summary": "Starting from the second day, if the stock price is higher than the previous day, buy on the previous day and sell on the current day to make a profit. If the stock price is lower than the previous day, do not buy or sell. In other words, buy and sell on all rising trading days, and do not trade on all falling trading days.",
    "intuition": "We may trade as often as we like, but cannot hold two shares. Summing every adjacent uptick equals buying each valley and selling the next peak. n ≤ 3× 10^4. Walk consecutive days and add positive differences only.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0122.Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        return sum(max(0, b - a) for a, b in pairwise(prices))",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        int ans = 0;\n        for (int i = 1; i < prices.length; ++i) {\n            ans += Math.max(0, prices[i] - prices[i - 1]);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int ans = 0;\n        for (int i = 1; i < prices.size(); ++i) ans += max(0, prices[i] - prices[i - 1]);\n        return ans;\n    }\n};"
    }
  },
  "best-time-to-buy-and-sell-stock-iii": {
    "approach": "Dynamic Programming",
    "summary": "We define the following variables: - `f1` represents the maximum profit after the first purchase of the stock; - `f2` represents the maximum profit after the first sale of the stock; - `f3` represents the maximum profit after the second purchase of the stock; - `f4` represents the maximum profit after the second sale of the stock.",
    "intuition": "At most two transactions, so the unlimited-trade state of the previous problem is not enough. A 3D DP over day, trades finished, and hold is heavier than we need. The legal order is buy1, sell1, buy2, sell2. Four variables update in that order, each day using the previous stage.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0123.Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        f1, f2, f3, f4 = -prices[0], 0, -prices[0], 0\n        for price in prices[1:]:\n            f1 = max(f1, -price)\n            f2 = max(f2, f1 + price)\n            f3 = max(f3, f2 - price)\n            f4 = max(f4, f3 + price)\n        return f4",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        int f1 = -prices[0], f2 = 0, f3 = -prices[0], f4 = 0;\n        for (int i = 1; i < prices.length; ++i) {\n            f1 = Math.max(f1, -prices[i]);\n            f2 = Math.max(f2, f1 + prices[i]);\n            f3 = Math.max(f3, f2 - prices[i]);\n            f4 = Math.max(f4, f3 + prices[i]);\n        }\n        return f4;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int f1 = -prices[0], f2 = 0, f3 = -prices[0], f4 = 0;\n        for (int i = 1; i < prices.size(); ++i) {\n            f1 = max(f1, -prices[i]);\n            f2 = max(f2, f1 + prices[i]);\n            f3 = max(f3, f2 - prices[i]);\n            f4 = max(f4, f3 + prices[i]);\n        }\n        return f4;\n    }\n};"
    }
  },
  "binary-tree-maximum-path-sum": {
    "approach": "Recursion",
    "summary": "When thinking about the classic routine of recursion problems in binary trees, we consider: 1. Termination condition (when to terminate recursion) 2. Recursively process the left and right subtrees 3.",
    "intuition": "A path may start anywhere, need not pass the root, and may bend at a node to take both children. Enumerating paths is impossible at n ≤ 3× 10^4. The value a node can pass upward is its value plus the better non-negative child chain. The sum that uses both children only updates the global answer and cannot propagate.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0124.Binary%20Tree%20Maximum%20Path%20Sum/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def maxPathSum(self, root: Optional[TreeNode]) -> int:\n        def dfs(root: Optional[TreeNode]) -> int:\n            if root is None:\n                return 0\n            left = max(0, dfs(root.left))\n            right = max(0, dfs(root.right))\n            nonlocal ans\n            ans = max(ans, root.val + left + right)\n            return root.val + max(left, right)\n\n        ans = -inf\n        dfs(root)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private int ans = -1001;\n\n    public int maxPathSum(TreeNode root) {\n        dfs(root);\n        return ans;\n    }\n\n    private int dfs(TreeNode root) {\n        if (root == null) {\n            return 0;\n        }\n        int left = Math.max(0, dfs(root.left));\n        int right = Math.max(0, dfs(root.right));\n        ans = Math.max(ans, root.val + left + right);\n        return root.val + Math.max(left, right);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int maxPathSum(TreeNode* root) {\n        int ans = -1001;\n        function<int(TreeNode*)> dfs = [&](TreeNode* root) {\n            if (!root) {\n                return 0;\n            }\n            int left = max(0, dfs(root->left));\n            int right = max(0, dfs(root->right));\n            ans = max(ans, left + right + root->val);\n            return root->val + max(left, right);\n        };\n        dfs(root);\n        return ans;\n    }\n};"
    }
  },
  "valid-palindrome": {
    "approach": "Two Pointers",
    "summary": "We use two pointers i and j to point to the two ends of the string s, and then loop through the following process until i ≥ j: 1. If s[i] is not a letter or a number, move the pointer i one step to the right and continue to the next loop. 2.",
    "intuition": "Check whether the string is a palindrome after ignoring case and non-alphanumeric characters. Filtering into a new string and reversing works at n ≤ 2× 10^5, but uses O(n) extra space. A palindrome only needs matching pairs. Two pointers walk inward: skip illegal characters, compare legal ones case-insensitively.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0125.Valid%20Palindrome/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        i, j = 0, len(s) - 1\n        while i < j:\n            if not s[i].isalnum():\n                i += 1\n            elif not s[j].isalnum():\n                j -= 1\n            elif s[i].lower() != s[j].lower():\n                return False\n            else:\n                i, j = i + 1, j - 1\n        return True",
      "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        int i = 0, j = s.length() - 1;\n        while (i < j) {\n            if (!Character.isLetterOrDigit(s.charAt(i))) {\n                ++i;\n            } else if (!Character.isLetterOrDigit(s.charAt(j))) {\n                --j;\n            } else if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(j))) {\n                return false;\n            } else {\n                ++i;\n                --j;\n            }\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isPalindrome(string s) {\n        int i = 0, j = s.size() - 1;\n        while (i < j) {\n            if (!isalnum(s[i])) {\n                ++i;\n            } else if (!isalnum(s[j])) {\n                --j;\n            } else if (tolower(s[i]) != tolower(s[j])) {\n                return false;\n            } else {\n                ++i;\n                --j;\n            }\n        }\n        return true;\n    }\n};"
    }
  },
  "word-ladder": {
    "approach": "BFS",
    "summary": "BFS minimum step model. This problem can be solved with naive BFS, or it can be optimized with bidirectional BFS to reduce the search space and improve efficiency. Bidirectional BFS is a common optimization method for BFS, with the main implementation ideas as follows: 1.",
    "intuition": "Find the shortest transformation; each step changes one letter and must stay in the word list. With up to 5000 words of length 10, enumerating paths is impossible. Unweighted shortest paths are BFS: try 26 letters at each position, enqueue hits, and remove them from the set so they are not visited twice.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0127.Word%20Ladder/README_EN.md",
    "code": {
      "python": "class Solution:\n    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:\n        words = set(wordList)\n        q = deque([beginWord])\n        ans = 1\n        while q:\n            ans += 1\n            for _ in range(len(q)):\n                s = q.popleft()\n                s = list(s)\n                for i in range(len(s)):\n                    ch = s[i]\n                    for j in range(26):\n                        s[i] = chr(ord('a') + j)\n                        t = ''.join(s)\n                        if t not in words:\n                            continue\n                        if t == endWord:\n                            return ans\n                        q.append(t)\n                        words.remove(t)\n                    s[i] = ch\n        return 0",
      "java": "class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        Set<String> words = new HashSet<>(wordList);\n        Queue<String> q = new ArrayDeque<>();\n        q.offer(beginWord);\n        int ans = 1;\n        while (!q.isEmpty()) {\n            ++ans;\n            for (int i = q.size(); i > 0; --i) {\n                String s = q.poll();\n                char[] chars = s.toCharArray();\n                for (int j = 0; j < chars.length; ++j) {\n                    char ch = chars[j];\n                    for (char k = 'a'; k <= 'z'; ++k) {\n                        chars[j] = k;\n                        String t = new String(chars);\n                        if (!words.contains(t)) {\n                            continue;\n                        }\n                        if (endWord.equals(t)) {\n                            return ans;\n                        }\n                        q.offer(t);\n                        words.remove(t);\n                    }\n                    chars[j] = ch;\n                }\n            }\n        }\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        unordered_set<string> words(wordList.begin(), wordList.end());\n        queue<string> q{{beginWord}};\n        int ans = 1;\n        while (!q.empty()) {\n            ++ans;\n            for (int i = q.size(); i > 0; --i) {\n                string s = q.front();\n                q.pop();\n                for (int j = 0; j < s.size(); ++j) {\n                    char ch = s[j];\n                    for (char k = 'a'; k <= 'z'; ++k) {\n                        s[j] = k;\n                        if (!words.count(s)) continue;\n                        if (s == endWord) return ans;\n                        q.push(s);\n                        words.erase(s);\n                    }\n                    s[j] = ch;\n                }\n            }\n        }\n        return 0;\n    }\n};"
    }
  },
  "longest-consecutive-sequence": {
    "approach": "Hash Table",
    "summary": "We can use a hash table s to store all the elements in the array, a variable ans to record the length of the longest consecutive sequence, and a hash table d to record the length of the consecutive sequence each element x belongs to.",
    "intuition": "Sorting and scanning runs is O(n log n); the problem asks for O(n). n ≤ 10^5. Put the values in a hash set. From each x still in the set, walk right until the run breaks, store that length at the start, and let earlier starts concatenate. Each number enters and leaves the set once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0128.Longest%20Consecutive%20Sequence/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestConsecutive(self, nums: list[int]) -> int:\n        s = set(nums)\n        ans = 0\n        d = defaultdict(int)\n        for x in nums:\n            y = x\n            while y in s:\n                s.remove(y)\n                y += 1\n            d[x] = d[y] + y - x\n            ans = max(ans, d[x])\n        return ans",
      "java": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> s = new HashSet<>();\n        for (int x : nums) {\n            s.add(x);\n        }\n        int ans = 0;\n        Map<Integer, Integer> d = new HashMap<>();\n        for (int x : nums) {\n            int y = x;\n            while (s.contains(y)) {\n                s.remove(y++);\n            }\n            d.put(x, d.getOrDefault(y, 0) + y - x);\n            ans = Math.max(ans, d.get(x));\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        unordered_set<int> s(nums.begin(), nums.end());\n        int ans = 0;\n        unordered_map<int, int> d;\n        for (int x : nums) {\n            int y = x;\n            while (s.contains(y)) {\n                s.erase(y++);\n            }\n            d[x] = (d.contains(y) ? d[y] : 0) + y - x;\n            ans = max(ans, d[x]);\n        }\n        return ans;\n    }\n};"
    }
  },
  "sum-root-to-leaf-numbers": {
    "approach": "DFS",
    "summary": "We can design a function dfs(root, s), which represents the sum of all path numbers from the current node root to the leaf nodes, given that the current path number is s. The answer is dfs(root, 0). The calculation of the function dfs(root, s) is as follows: - If the current node root is null, return 0.",
    "intuition": "Each root-to-leaf path is an integer; we want their sum. Depth is at most 10, so there are few paths, but we need not build strings. Walking down, accumulate s × 10 + val. At a leaf that number is the contribution; add the two subtrees.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0129.Sum%20Root%20to%20Leaf%20Numbers/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def sumNumbers(self, root: Optional[TreeNode]) -> int:\n        def dfs(root, s):\n            if root is None:\n                return 0\n            s = s * 10 + root.val\n            if root.left is None and root.right is None:\n                return s\n            return dfs(root.left, s) + dfs(root.right, s)\n\n        return dfs(root, 0)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int sumNumbers(TreeNode root) {\n        return dfs(root, 0);\n    }\n\n    private int dfs(TreeNode root, int s) {\n        if (root == null) {\n            return 0;\n        }\n        s = s * 10 + root.val;\n        if (root.left == null && root.right == null) {\n            return s;\n        }\n        return dfs(root.left, s) + dfs(root.right, s);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int sumNumbers(TreeNode* root) {\n        function<int(TreeNode*, int)> dfs = [&](TreeNode* root, int s) -> int {\n            if (!root) return 0;\n            s = s * 10 + root->val;\n            if (!root->left && !root->right) return s;\n            return dfs(root->left, s) + dfs(root->right, s);\n        };\n        return dfs(root, 0);\n    }\n};"
    }
  },
  "surrounded-regions": {
    "approach": "Depth-First Search (DFS)",
    "summary": "We can start from the boundary of the matrix, taking each 'O' on the matrix boundary as a starting point, and perform depth-first search. All 'O's found in the search are replaced with '.'. Then we traverse the matrix again, for each position: - If it is '.', replace it with 'O'; - Otherwise, if it is 'O', replace it with 'X'.",
    "intuition": "Surrounded `'O'`s become `'X'`; those connected to the border stay. m,n≤ 200. Starting from interior cells to ask “am I surrounded?” must flood a whole component and is easy to get wrong on the border. Mark the unsurrounded cells instead.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0130.Surrounded%20Regions/README_EN.md",
    "code": {
      "python": "class Solution:\n    def solve(self, board: list[list[str]]) -> None:\n        def dfs(i: int, j: int):\n            if not (0 <= i < m and 0 <= j < n and board[i][j] == \"O\"):\n                return\n            board[i][j] = \".\"\n            for a, b in pairwise((-1, 0, 1, 0, -1)):\n                dfs(i + a, j + b)\n\n        m, n = len(board), len(board[0])\n        for i in range(m):\n            dfs(i, 0)\n            dfs(i, n - 1)\n        for j in range(n):\n            dfs(0, j)\n            dfs(m - 1, j)\n        for i in range(m):\n            for j in range(n):\n                if board[i][j] == \".\":\n                    board[i][j] = \"O\"\n                elif board[i][j] == \"O\":\n                    board[i][j] = \"X\"",
      "java": "class Solution {\n    private final int[] dirs = {-1, 0, 1, 0, -1};\n    private char[][] board;\n    private int m;\n    private int n;\n\n    public void solve(char[][] board) {\n        m = board.length;\n        n = board[0].length;\n        this.board = board;\n        for (int i = 0; i < m; ++i) {\n            dfs(i, 0);\n            dfs(i, n - 1);\n        }\n        for (int j = 0; j < n; ++j) {\n            dfs(0, j);\n            dfs(m - 1, j);\n        }\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (board[i][j] == '.') {\n                    board[i][j] = 'O';\n                } else if (board[i][j] == 'O') {\n                    board[i][j] = 'X';\n                }\n            }\n        }\n    }\n\n    private void dfs(int i, int j) {\n        if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] != 'O') {\n            return;\n        }\n        board[i][j] = '.';\n        for (int k = 0; k < 4; ++k) {\n            dfs(i + dirs[k], j + dirs[k + 1]);\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void solve(vector<vector<char>>& board) {\n        int m = board.size(), n = board[0].size();\n        int dirs[5] = {-1, 0, 1, 0, -1};\n        function<void(int, int)> dfs = [&](int i, int j) {\n            if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] != 'O') {\n                return;\n            }\n            board[i][j] = '.';\n            for (int k = 0; k < 4; ++k) {\n                dfs(i + dirs[k], j + dirs[k + 1]);\n            }\n        };\n        for (int i = 0; i < m; ++i) {\n            dfs(i, 0);\n            dfs(i, n - 1);\n        }\n        for (int j = 1; j < n - 1; ++j) {\n            dfs(0, j);\n            dfs(m - 1, j);\n        }\n        for (auto& row : board) {\n            for (auto& c : row) {\n                if (c == '.') {\n                    c = 'O';\n                } else if (c == 'O') {\n                    c = 'X';\n                }\n            }\n        }\n    }\n};"
    }
  },
  "clone-graph": {
    "approach": "Hash Table + DFS",
    "summary": "We use a hash table g to record the correspondence between each node in the original graph and its copy, and then perform depth-first search. We define the function dfs(node), which returns the copy of the node. The process of dfs(node) is as follows: - If node is null, then the return value of dfs(node) is null.",
    "intuition": "Deep-copy a connected undirected graph; values are unique and n≤ 100. Copying values is not enough: neighbor pointers must refer to the new nodes, and cycles would loop if we recurse blindly. A map from original node to clone does it. On the first visit we create the clone and recurse on neighbors;",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0133.Clone%20Graph/README_EN.md",
    "code": {
      "python": "\"\"\"\n# Definition for a Node.\nclass Node:\n    def __init__(self, val = 0, neighbors = None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\"\"\"\n\nfrom typing import Optional\n\n\nclass Solution:\n    def cloneGraph(self, node: Optional[\"Node\"]) -> Optional[\"Node\"]:\n        def dfs(node):\n            if node is None:\n                return None\n            if node in g:\n                return g[node]\n            cloned = Node(node.val)\n            g[node] = cloned\n            for nxt in node.neighbors:\n                cloned.neighbors.append(dfs(nxt))\n            return cloned\n\n        g = defaultdict()\n        return dfs(node)",
      "java": "/*\n// Definition for a Node.\nclass Node {\n    public int val;\n    public List<Node> neighbors;\n    public Node() {\n        val = 0;\n        neighbors = new ArrayList<Node>();\n    }\n    public Node(int _val) {\n        val = _val;\n        neighbors = new ArrayList<Node>();\n    }\n    public Node(int _val, ArrayList<Node> _neighbors) {\n        val = _val;\n        neighbors = _neighbors;\n    }\n}\n*/\n\nclass Solution {\n    private Map<Node, Node> g = new HashMap<>();\n\n    public Node cloneGraph(Node node) {\n        return dfs(node);\n    }\n\n    private Node dfs(Node node) {\n        if (node == null) {\n            return null;\n        }\n        Node cloned = g.get(node);\n        if (cloned == null) {\n            cloned = new Node(node.val);\n            g.put(node, cloned);\n            for (Node nxt : node.neighbors) {\n                cloned.neighbors.add(dfs(nxt));\n            }\n        }\n        return cloned;\n    }\n}",
      "cpp": "/*\n// Definition for a Node.\nclass Node {\npublic:\n    int val;\n    vector<Node*> neighbors;\n    Node() {\n        val = 0;\n        neighbors = vector<Node*>();\n    }\n    Node(int _val) {\n        val = _val;\n        neighbors = vector<Node*>();\n    }\n    Node(int _val, vector<Node*> _neighbors) {\n        val = _val;\n        neighbors = _neighbors;\n    }\n};\n*/\n\nclass Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        unordered_map<Node*, Node*> g;\n        auto dfs = [&](this auto&& dfs, Node* node) -> Node* {\n            if (!node) {\n                return nullptr;\n            }\n            if (g.contains(node)) {\n                return g[node];\n            }\n            Node* cloned = new Node(node->val);\n            g[node] = cloned;\n            for (auto& nxt : node->neighbors) {\n                cloned->neighbors.push_back(dfs(nxt));\n            }\n            return cloned;\n        };\n        return dfs(node);\n    }\n};"
    }
  },
  "gas-station": {
    "approach": "Optimal Approach",
    "summary": "We need a starting station that completes the loop, if any. n≤ 10^5, so simulating from every start is O(n^2). If total gas is less than total cost there is no answer. A negative tank means the start must move earlier to cover that deficit.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0134.Gas%20Station/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:\n        n = len(gas)\n        i = j = n - 1\n        cnt = s = 0\n        while cnt < n:\n            s += gas[j] - cost[j]\n            cnt += 1\n            j = (j + 1) % n\n            while s < 0 and cnt < n:\n                i -= 1\n                s += gas[i] - cost[i]\n                cnt += 1\n        return -1 if s < 0 else i",
      "java": "class Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        int n = gas.length;\n        int i = n - 1, j = n - 1;\n        int cnt = 0, s = 0;\n        while (cnt < n) {\n            s += gas[j] - cost[j];\n            ++cnt;\n            j = (j + 1) % n;\n            while (s < 0 && cnt < n) {\n                --i;\n                s += gas[i] - cost[i];\n                ++cnt;\n            }\n        }\n        return s < 0 ? -1 : i;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        int n = gas.size();\n        int i = n - 1, j = n - 1;\n        int cnt = 0, s = 0;\n        while (cnt < n) {\n            s += gas[j] - cost[j];\n            ++cnt;\n            j = (j + 1) % n;\n            while (s < 0 && cnt < n) {\n                --i;\n                s += gas[i] - cost[i];\n                ++cnt;\n            }\n        }\n        return s < 0 ? -1 : i;\n    }\n};"
    }
  },
  "candy": {
    "approach": "Two traversals",
    "summary": "We initialize two arrays left and right, where left[i] represents the minimum number of candies the current child should get when the current child's score is higher than the left child's score, and right[i] represents the minimum number of candies the current child should get when the current child's score is higher than the right…",
    "intuition": "A higher-rated child must get more candy than a neighbor; minimize the total. n≤ 5× 10^4. Sorting by rating can work but equal ratings are fiddly. The left and right constraints are independent: a left-to-right pass enforces “more than the left neighbor”, a right-to-left pass enforces the right, and each child takes…",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0135.Candy/README_EN.md",
    "code": {
      "python": "class Solution:\n    def candy(self, ratings: list[int]) -> int:\n        n = len(ratings)\n        left = [1] * n\n        right = [1] * n\n        for i in range(1, n):\n            if ratings[i] > ratings[i - 1]:\n                left[i] = left[i - 1] + 1\n        for i in range(n - 2, -1, -1):\n            if ratings[i] > ratings[i + 1]:\n                right[i] = right[i + 1] + 1\n        return sum(max(a, b) for a, b in zip(left, right))",
      "java": "class Solution {\n    public int candy(int[] ratings) {\n        int n = ratings.length;\n        int[] left = new int[n];\n        int[] right = new int[n];\n        Arrays.fill(left, 1);\n        Arrays.fill(right, 1);\n        for (int i = 1; i < n; ++i) {\n            if (ratings[i] > ratings[i - 1]) {\n                left[i] = left[i - 1] + 1;\n            }\n        }\n        for (int i = n - 2; i >= 0; --i) {\n            if (ratings[i] > ratings[i + 1]) {\n                right[i] = right[i + 1] + 1;\n            }\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans += Math.max(left[i], right[i]);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        int n = ratings.size();\n        vector<int> left(n, 1);\n        vector<int> right(n, 1);\n        for (int i = 1; i < n; ++i) {\n            if (ratings[i] > ratings[i - 1]) {\n                left[i] = left[i - 1] + 1;\n            }\n        }\n        for (int i = n - 2; ~i; --i) {\n            if (ratings[i] > ratings[i + 1]) {\n                right[i] = right[i + 1] + 1;\n            }\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans += max(left[i], right[i]);\n        }\n        return ans;\n    }\n};"
    }
  },
  "single-number": {
    "approach": "Bitwise Operation",
    "summary": "The XOR operation has the following properties: - Any number XOR 0 is still the original number, i.e., x ⊕ 0 = x; - Any number XOR itself is 0, i.e., x ⊕ x = 0; Performing XOR operation on all elements in the array will result in the number that only appears once.",
    "intuition": "Every number appears twice except one; we need linear time and constant space. A frequency map uses O(n) space. XOR has x⊕ x=0, x⊕ 0=x, and is commutative, so pairing cancels and the leftover is the unique number.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0136.Single%20Number/README_EN.md",
    "code": {
      "python": "class Solution:\n    def singleNumber(self, nums: list[int]) -> int:\n        return reduce(xor, nums)",
      "java": "class Solution {\n    public int singleNumber(int[] nums) {\n        int ans = 0;\n        for (int v : nums) {\n            ans ^= v;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int ans = 0;\n        for (int v : nums) {\n            ans ^= v;\n        }\n        return ans;\n    }\n};"
    }
  },
  "single-number-ii": {
    "approach": "Bitwise Operation",
    "summary": "We can enumerate each binary bit i, and for each binary bit, we calculate the sum of all numbers on that bit. If the sum of the numbers on that bit can be divided by 3, then the number that only appears once on that bit is 0, otherwise it is 1.",
    "intuition": "Numbers appear three times except one; XOR is no longer enough because x⊕ x⊕ x=x. The follow-up still wants constant space. Count 1s per bit modulo 3: bits from the triples vanish, and the remainder is the answer. The sign bit is handled separately to avoid overflow.",
    "timeComplexity": "O(n log M)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0137.Single%20Number%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def singleNumber(self, nums: list[int]) -> int:\n        ans = 0\n        for i in range(32):\n            cnt = sum(num >> i & 1 for num in nums)\n            if cnt % 3:\n                if i == 31:\n                    ans -= 1 << i\n                else:\n                    ans |= 1 << i\n        return ans",
      "java": "class Solution {\n    public int singleNumber(int[] nums) {\n        int ans = 0;\n        for (int i = 0; i < 32; i++) {\n            int cnt = 0;\n            for (int num : nums) {\n                cnt += num >> i & 1;\n            }\n            cnt %= 3;\n            ans |= cnt << i;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int ans = 0;\n        for (int i = 0; i < 32; ++i) {\n            int cnt = 0;\n            for (int num : nums) {\n                cnt += ((num >> i) & 1);\n            }\n            cnt %= 3;\n            if (cnt) {\n                if (i == 31) {\n                    ans = INT_MIN + ans;\n                } else {\n                    ans |= cnt << i;\n                }\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "copy-list-with-random-pointer": {
    "approach": "Hash Table",
    "summary": "We can define a dummy head node dummy and use a pointer tail to point to the dummy head node. Then, we traverse the linked list, copying each node and storing the mapping between each node and its copy in a hash table d, while also connecting the next pointers of the copied nodes.",
    "intuition": "Copy a list whose random pointer may refer to any node or null. If we copy next first, the random target may not exist yet. n≤ 1000. A first pass builds the new list along next and maps each original node to its copy; a second pass wires random through that map.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0138.Copy%20List%20with%20Random%20Pointer/README_EN.md",
    "code": {
      "python": "\"\"\"\n# Definition for a Node.\nclass Node:\n    def __init__(self, x: int, next: 'Node' = None, random: 'Node' = None):\n        self.val = int(x)\n        self.next = next\n        self.random = random\n\"\"\"\n\n\nclass Solution:\n    def copyRandomList(self, head: \"Optional[Node]\") -> \"Optional[Node]\":\n        d = {}\n        dummy = tail = Node(0)\n        cur = head\n        while cur:\n            node = Node(cur.val)\n            tail.next = node\n            tail = tail.next\n            d[cur] = node\n            cur = cur.next\n        cur = head\n        while cur:\n            d[cur].random = d[cur.random] if cur.random else None\n            cur = cur.next\n        return dummy.next",
      "java": "/*\n// Definition for a Node.\nclass Node {\n    int val;\n    Node next;\n    Node random;\n\n    public Node(int val) {\n        this.val = val;\n        this.next = null;\n        this.random = null;\n    }\n}\n*/\n\nclass Solution {\n    public Node copyRandomList(Node head) {\n        Map<Node, Node> d = new HashMap<>();\n        Node dummy = new Node(0);\n        Node tail = dummy;\n        for (Node cur = head; cur != null; cur = cur.next) {\n            Node node = new Node(cur.val);\n            tail.next = node;\n            tail = node;\n            d.put(cur, node);\n        }\n        for (Node cur = head; cur != null; cur = cur.next) {\n            d.get(cur).random = cur.random == null ? null : d.get(cur.random);\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/*\n// Definition for a Node.\nclass Node {\npublic:\n    int val;\n    Node* next;\n    Node* random;\n\n    Node(int _val) {\n        val = _val;\n        next = NULL;\n        random = NULL;\n    }\n};\n*/\n\nclass Solution {\npublic:\n    Node* copyRandomList(Node* head) {\n        Node* dummy = new Node(0);\n        Node* tail = dummy;\n        unordered_map<Node*, Node*> d;\n        for (Node* cur = head; cur; cur = cur->next) {\n            Node* node = new Node(cur->val);\n            tail->next = node;\n            tail = node;\n            d[cur] = node;\n        }\n        for (Node* cur = head; cur; cur = cur->next) {\n            d[cur]->random = cur->random ? d[cur->random] : nullptr;\n        }\n        return dummy->next;\n    }\n};"
    }
  },
  "word-break": {
    "approach": "Optimal Approach",
    "summary": "Can s be segmented into dictionary words? |s|≤ 300; backtracking repeats the same suffixes. f[i] means the prefix s[0..i) can be split: try a cut j where f[j] is true and s[j..i) is in the dictionary. A hash set makes the membership test expected O(1).",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0139.Word%20Break/README_EN.md",
    "code": {
      "python": "class Solution:\n    def wordBreak(self, s: str, wordDict: list[str]) -> bool:\n        words = set(wordDict)\n        n = len(s)\n        f = [True] + [False] * n\n        for i in range(1, n + 1):\n            f[i] = any(f[j] and s[j:i] in words for j in range(i))\n        return f[n]",
      "java": "class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        Set<String> words = new HashSet<>(wordDict);\n        int n = s.length();\n        boolean[] f = new boolean[n + 1];\n        f[0] = true;\n        for (int i = 1; i <= n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (f[j] && words.contains(s.substring(j, i))) {\n                    f[i] = true;\n                    break;\n                }\n            }\n        }\n        return f[n];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> words(wordDict.begin(), wordDict.end());\n        int n = s.size();\n        bool f[n + 1];\n        memset(f, false, sizeof(f));\n        f[0] = true;\n        for (int i = 1; i <= n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (f[j] && words.count(s.substr(j, i - j))) {\n                    f[i] = true;\n                    break;\n                }\n            }\n        }\n        return f[n];\n    }\n};"
    }
  },
  "linked-list-cycle": {
    "approach": "Hash Table",
    "summary": "We can traverse the linked list and use a hash table s to record each node. When a node appears for the second time, it indicates that there is a cycle, and we directly return `true`. Otherwise, when the linked list traversal ends, we return `false`.",
    "intuition": "Detect a cycle. n≤ 10^4. Store visited nodes in a set; a repeat means a cycle, null means none. Simple, O(n) space. The follow-up asks for constant space.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0141.Linked%20List%20Cycle/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, x):\n#         self.val = x\n#         self.next = None\n\n\nclass Solution:\n    def hasCycle(self, head: Optional[ListNode]) -> bool:\n        s = set()\n        while head:\n            if head in s:\n                return True\n            s.add(head)\n            head = head.next\n        return False",
      "java": "/**\n * Definition for singly-linked list.\n * class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode(int x) {\n *         val = x;\n *         next = null;\n *     }\n * }\n */\npublic class Solution {\n    public boolean hasCycle(ListNode head) {\n        Set<ListNode> s = new HashSet<>();\n        for (; head != null; head = head.next) {\n            if (!s.add(head)) {\n                return true;\n            }\n        }\n        return false;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode(int x) : val(x), next(NULL) {}\n * };\n */\nclass Solution {\npublic:\n    bool hasCycle(ListNode* head) {\n        unordered_set<ListNode*> s;\n        for (; head; head = head->next) {\n            if (s.contains(head)) {\n                return true;\n            }\n            s.insert(head);\n        }\n        return false;\n    }\n};"
    }
  },
  "lru-cache": {
    "approach": "Hash Table + Doubly Linked List",
    "summary": "We can implement an LRU (Least Recently Used) cache using a \"hash table\" and a \"doubly linked list\". - Hash Table: Used to store the key and its corresponding node location. - Doubly Linked List: Used to store node data, sorted by access time.",
    "intuition": "get and put must be O(1), evicting the least recently used key. A hash map finds keys in O(1) but does not keep recency; moving nodes in an array or singly linked list is O(n). Up to 2× 10^5 calls. Map keys to nodes, and keep a doubly linked list with most-recent at the head.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(capacity)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0146.LRU%20Cache/README_EN.md",
    "code": {
      "python": "class Node:\n    def __init__(self, key: int = 0, val: int = 0):\n        self.key = key\n        self.val = val\n        self.prev = None\n        self.next = None\n\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.size = 0\n        self.capacity = capacity\n        self.cache = {}\n        self.head = Node()\n        self.tail = Node()\n        self.head.next = self.tail\n        self.tail.prev = self.head\n\n    def get(self, key: int) -> int:\n        if key not in self.cache:\n            return -1\n        node = self.cache[key]\n        self.remove_node(node)\n        self.add_to_head(node)\n        return node.val\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            node = self.cache[key]\n            self.remove_node(node)\n            node.val = value\n            self.add_to_head(node)\n        else:\n            node = Node(key, value)\n            self.cache[key] = node\n            self.add_to_head(node)\n            self.size += 1\n            if self.size > self.capacity:\n                node = self.tail.prev\n                self.cache.pop(node.key)\n                self.remove_node(node)\n                self.size -= 1\n\n    def remove_node(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def add_to_head(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n        self.head.next = node\n        node.next.prev = node\n\n\n# Your LRUCache object will be instantiated and called as such:\n# obj = LRUCache(capacity)\n# param_1 = obj.get(key)\n# obj.put(key,value)",
      "java": "class Node {\n    int key, val;\n    Node prev, next;\n\n    Node() {\n    }\n\n    Node(int key, int val) {\n        this.key = key;\n        this.val = val;\n    }\n}\n\nclass LRUCache {\n    private int size;\n    private int capacity;\n    private Node head = new Node();\n    private Node tail = new Node();\n    private Map<Integer, Node> cache = new HashMap<>();\n\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n        head.next = tail;\n        tail.prev = head;\n    }\n\n    public int get(int key) {\n        if (!cache.containsKey(key)) {\n            return -1;\n        }\n        Node node = cache.get(key);\n        removeNode(node);\n        addToHead(node);\n        return node.val;\n    }\n\n    public void put(int key, int value) {\n        if (cache.containsKey(key)) {\n            Node node = cache.get(key);\n            removeNode(node);\n            node.val = value;\n            addToHead(node);\n        } else {\n            Node node = new Node(key, value);\n            cache.put(key, node);\n            addToHead(node);\n            if (++size > capacity) {\n                node = tail.prev;\n                cache.remove(node.key);\n                removeNode(node);\n                --size;\n            }\n        }\n    }\n\n    private void removeNode(Node node) {\n        node.prev.next = node.next;\n        node.next.prev = node.prev;\n    }\n\n    private void addToHead(Node node) {\n        node.next = head.next;\n        node.prev = head;\n        head.next = node;\n        node.next.prev = node;\n    }\n}\n\n/**\n * Your LRUCache object will be instantiated and called as such:\n * LRUCache obj = new LRUCache(capacity);\n * int param_1 = obj.get(key);\n * obj.put(key,value);\n */",
      "cpp": "class LRUCache {\nprivate:\n    struct Node {\n        int key, val;\n        Node* prev;\n        Node* next;\n        Node(int key, int val)\n            : key(key)\n            , val(val)\n            , prev(nullptr)\n            , next(nullptr) {}\n    };\n\n    int size;\n    int capacity;\n    Node* head;\n    Node* tail;\n    unordered_map<int, Node*> cache;\n\n    void removeNode(Node* node) {\n        node->prev->next = node->next;\n        node->next->prev = node->prev;\n    }\n\n    void addToHead(Node* node) {\n        node->next = head->next;\n        node->prev = head;\n        head->next->prev = node;\n        head->next = node;\n    }\n\npublic:\n    LRUCache(int capacity)\n        : size(0)\n        , capacity(capacity) {\n        head = new Node(0, 0);\n        tail = new Node(0, 0);\n        head->next = tail;\n        tail->prev = head;\n    }\n\n    int get(int key) {\n        if (!cache.contains(key)) {\n            return -1;\n        }\n        Node* node = cache[key];\n        removeNode(node);\n        addToHead(node);\n        return node->val;\n    }\n\n    void put(int key, int value) {\n        if (cache.contains(key)) {\n            Node* node = cache[key];\n            removeNode(node);\n            node->val = value;\n            addToHead(node);\n        } else {\n            Node* node = new Node(key, value);\n            cache[key] = node;\n            addToHead(node);\n            if (++size > capacity) {\n                node = tail->prev;\n                cache.erase(node->key);\n                removeNode(node);\n                --size;\n            }\n        }\n    }\n};\n\n/**\n * Your LRUCache object will be instantiated and called as such:\n * LRUCache* obj = new LRUCache(capacity);\n * int param_1 = obj->get(key);\n * obj->put(key,value);\n */"
    }
  },
  "sort-list": {
    "approach": "Merge Sort",
    "summary": "We can use the merge sort approach to solve this problem. First, we use the fast and slow pointers to find the middle of the linked list and break the list from the middle to form two separate sublists l1 and l2. Then, we recursively sort l1 and l2, and finally merge l1 and l2 into a sorted linked list.",
    "intuition": "Sort a list; the follow-up wants O(n log n) time and constant extra space. There is no random access, so quicksort swaps are awkward. n≤ 5× 10^4. Merge sort only needs sequential scans: split at the midpoint, sort both halves, merge. The recursion stack is O(log n).",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0148.Sort%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        if head is None or head.next is None:\n            return head\n        slow, fast = head, head.next\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n        l1, l2 = head, slow.next\n        slow.next = None\n        l1, l2 = self.sortList(l1), self.sortList(l2)\n        dummy = ListNode()\n        tail = dummy\n        while l1 and l2:\n            if l1.val <= l2.val:\n                tail.next = l1\n                l1 = l1.next\n            else:\n                tail.next = l2\n                l2 = l2.next\n            tail = tail.next\n        tail.next = l1 or l2\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode sortList(ListNode head) {\n        if (head == null || head.next == null) {\n            return head;\n        }\n        ListNode slow = head, fast = head.next;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        ListNode l1 = head, l2 = slow.next;\n        slow.next = null;\n        l1 = sortList(l1);\n        l2 = sortList(l2);\n        ListNode dummy = new ListNode();\n        ListNode tail = dummy;\n        while (l1 != null && l2 != null) {\n            if (l1.val <= l2.val) {\n                tail.next = l1;\n                l1 = l1.next;\n            } else {\n                tail.next = l2;\n                l2 = l2.next;\n            }\n            tail = tail.next;\n        }\n        tail.next = l1 != null ? l1 : l2;\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* sortList(ListNode* head) {\n        if (!head || !head->next) {\n            return head;\n        }\n        ListNode* slow = head;\n        ListNode* fast = head->next;\n        while (fast && fast->next) {\n            slow = slow->next;\n            fast = fast->next->next;\n        }\n        ListNode* l1 = head;\n        ListNode* l2 = slow->next;\n        slow->next = nullptr;\n        l1 = sortList(l1);\n        l2 = sortList(l2);\n        ListNode* dummy = new ListNode();\n        ListNode* tail = dummy;\n        while (l1 && l2) {\n            if (l1->val <= l2->val) {\n                tail->next = l1;\n                l1 = l1->next;\n            } else {\n                tail->next = l2;\n                l2 = l2->next;\n            }\n            tail = tail->next;\n        }\n        tail->next = l1 ? l1 : l2;\n        return dummy->next;\n    }\n};"
    }
  },
  "max-points-on-a-line": {
    "approach": "Optimal Approach",
    "summary": "Maximum number of collinear points. Points are distinct and n is small. Enumerate two points to fix a line, then test the rest with a cross product so we never divide. O(n^3) is acceptable.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0149.Max%20Points%20on%20a%20Line/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxPoints(self, points: list[list[int]]) -> int:\n        n = len(points)\n        ans = 1\n        for i in range(n):\n            x1, y1 = points[i]\n            for j in range(i + 1, n):\n                x2, y2 = points[j]\n                cnt = 2\n                for k in range(j + 1, n):\n                    x3, y3 = points[k]\n                    a = (y2 - y1) * (x3 - x1)\n                    b = (y3 - y1) * (x2 - x1)\n                    cnt += a == b\n                ans = max(ans, cnt)\n        return ans",
      "java": "class Solution {\n    public int maxPoints(int[][] points) {\n        int n = points.length;\n        int ans = 1;\n        for (int i = 0; i < n; ++i) {\n            int x1 = points[i][0], y1 = points[i][1];\n            for (int j = i + 1; j < n; ++j) {\n                int x2 = points[j][0], y2 = points[j][1];\n                int cnt = 2;\n                for (int k = j + 1; k < n; ++k) {\n                    int x3 = points[k][0], y3 = points[k][1];\n                    int a = (y2 - y1) * (x3 - x1);\n                    int b = (y3 - y1) * (x2 - x1);\n                    if (a == b) {\n                        ++cnt;\n                    }\n                }\n                ans = Math.max(ans, cnt);\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxPoints(vector<vector<int>>& points) {\n        int n = points.size();\n        int ans = 1;\n        for (int i = 0; i < n; ++i) {\n            int x1 = points[i][0], y1 = points[i][1];\n            for (int j = i + 1; j < n; ++j) {\n                int x2 = points[j][0], y2 = points[j][1];\n                int cnt = 2;\n                for (int k = j + 1; k < n; ++k) {\n                    int x3 = points[k][0], y3 = points[k][1];\n                    int a = (y2 - y1) * (x3 - x1);\n                    int b = (y3 - y1) * (x2 - x1);\n                    cnt += a == b;\n                }\n                ans = max(ans, cnt);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "evaluate-reverse-polish-notation": {
    "approach": "Optimal Approach",
    "summary": "Reverse Polish notation puts the operator after its operands, so evaluation order is already fixed and we need no parentheses or precedence. n≤ 10^4. Push numbers; on an operator pop two values, compute, and push back. The stack holds pending intermediates; one value remains.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0150.Evaluate%20Reverse%20Polish%20Notation/README_EN.md",
    "code": {
      "python": "import operator\n\n\nclass Solution:\n    def evalRPN(self, tokens: list[str]) -> int:\n        opt = {\n            \"+\": operator.add,\n            \"-\": operator.sub,\n            \"*\": operator.mul,\n            \"/\": operator.truediv,\n        }\n        s = []\n        for token in tokens:\n            if token in opt:\n                s.append(int(opt[token](s.pop(-2), s.pop(-1))))\n            else:\n                s.append(int(token))\n        return s[0]",
      "java": "class Solution {\n    public int evalRPN(String[] tokens) {\n        Deque<Integer> stk = new ArrayDeque<>();\n        for (String t : tokens) {\n            if (t.length() > 1 || Character.isDigit(t.charAt(0))) {\n                stk.push(Integer.parseInt(t));\n            } else {\n                int y = stk.pop();\n                int x = stk.pop();\n                switch (t) {\n                case \"+\":\n                    stk.push(x + y);\n                    break;\n                case \"-\":\n                    stk.push(x - y);\n                    break;\n                case \"*\":\n                    stk.push(x * y);\n                    break;\n                default:\n                    stk.push(x / y);\n                    break;\n                }\n            }\n        }\n        return stk.pop();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int evalRPN(vector<string>& tokens) {\n        stack<int> stk;\n        for (auto& t : tokens) {\n            if (t.size() > 1 || isdigit(t[0])) {\n                stk.push(stoi(t));\n            } else {\n                int y = stk.top();\n                stk.pop();\n                int x = stk.top();\n                stk.pop();\n                if (t[0] == '+')\n                    stk.push(x + y);\n                else if (t[0] == '-')\n                    stk.push(x - y);\n                else if (t[0] == '*')\n                    stk.push(x * y);\n                else\n                    stk.push(x / y);\n            }\n        }\n        return stk.top();\n    }\n};"
    }
  },
  "reverse-words-in-a-string": {
    "approach": "Two Pointers",
    "summary": "We can use two pointers i and j to find each word, add it to the result list, then reverse the result list, and finally concatenate it into a string.",
    "intuition": "Reverse the word order and collapse extra spaces. n≤ 10^4. Two pointers skip spaces, cut out each word, then reverse the list and join. Leading, trailing, and repeated spaces disappear.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0151.Reverse%20Words%20in%20a%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def reverseWords(self, s: str) -> str:\n        words = []\n        i, n = 0, len(s)\n        while i < n:\n            while i < n and s[i] == \" \":\n                i += 1\n            if i < n:\n                j = i\n                while j < n and s[j] != \" \":\n                    j += 1\n                words.append(s[i:j])\n                i = j\n        return \" \".join(words[::-1])",
      "java": "class Solution {\n    public String reverseWords(String s) {\n        List<String> words = new ArrayList<>();\n        int n = s.length();\n        for (int i = 0; i < n;) {\n            while (i < n && s.charAt(i) == ' ') {\n                ++i;\n            }\n            if (i < n) {\n                StringBuilder t = new StringBuilder();\n                int j = i;\n                while (j < n && s.charAt(j) != ' ') {\n                    t.append(s.charAt(j++));\n                }\n                words.add(t.toString());\n                i = j;\n            }\n        }\n        Collections.reverse(words);\n        return String.join(\" \", words);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string reverseWords(string s) {\n        int i = 0;\n        int j = 0;\n        int n = s.size();\n        while (i < n) {\n            while (i < n && s[i] == ' ') {\n                ++i;\n            }\n            if (i < n) {\n                if (j != 0) {\n                    s[j++] = ' ';\n                }\n                int k = i;\n                while (k < n && s[k] != ' ') {\n                    s[j++] = s[k++];\n                }\n                reverse(s.begin() + j - (k - i), s.begin() + j);\n                i = k;\n            }\n        }\n        s.erase(s.begin() + j, s.end());\n        reverse(s.begin(), s.end());\n        return s;\n    }\n};"
    }
  },
  "find-minimum-in-rotated-sorted-array": {
    "approach": "Binary Search",
    "summary": "We can use binary search to solve this problem. First, we define two pointers l and r pointing to the start and end of the array respectively. Then we enter a loop until l is no longer less than r. In each iteration, we calculate the middle position mid and compare nums[mid] with nums[n-1].",
    "intuition": "A rotated sorted array with distinct values; a linear scan is O(n) and n≤ 5000 is fine, but order allows log n. The minimum splits the array into two increasing runs. Compare the mid to the last value: larger means the min is on the right, otherwise on the left (including mid). Shrink to one index.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0153.Find%20Minimum%20in%20Rotated%20Sorted%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findMin(self, nums: list[int]) -> int:\n        l, r = 0, len(nums) - 1\n        while l < r:\n            mid = (l + r) >> 1\n            if nums[mid] > nums[-1]:\n                l = mid + 1\n            else:\n                r = mid\n        return nums[l]",
      "java": "class Solution {\n    public int findMin(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            if (nums[mid] > nums[nums.length - 1]) {\n                l = mid + 1;\n            } else {\n                r = mid;\n            }\n        }\n        return nums[l];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        int l = 0, r = nums.size() - 1;\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            if (nums[mid] > nums.back()) {\n                l = mid + 1;\n            } else {\n                r = mid;\n            }\n        }\n        return nums[l];\n    }\n};"
    }
  },
  "min-stack": {
    "approach": "Optimal Approach",
    "summary": "getMin must be O(1) like push/pop. Scanning the stack is linear, and there are up to 3× 10^4 calls. The minimum changes only when a smaller value is pushed or the current min is popped. A parallel min-stack stores min(x, current min ) on each push and pops in lockstep.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0155.Min%20Stack/README_EN.md",
    "code": {
      "python": "class MinStack:\n    def __init__(self):\n        self.stk1 = []\n        self.stk2 = [inf]\n\n    def push(self, val: int) -> None:\n        self.stk1.append(val)\n        self.stk2.append(min(val, self.stk2[-1]))\n\n    def pop(self) -> None:\n        self.stk1.pop()\n        self.stk2.pop()\n\n    def top(self) -> int:\n        return self.stk1[-1]\n\n    def getMin(self) -> int:\n        return self.stk2[-1]\n\n\n# Your MinStack object will be instantiated and called as such:\n# obj = MinStack()\n# obj.push(val)\n# obj.pop()\n# param_3 = obj.top()\n# param_4 = obj.getMin()",
      "java": "class MinStack {\n    private Deque<Integer> stk1 = new ArrayDeque<>();\n    private Deque<Integer> stk2 = new ArrayDeque<>();\n\n    public MinStack() {\n        stk2.push(Integer.MAX_VALUE);\n    }\n\n    public void push(int val) {\n        stk1.push(val);\n        stk2.push(Math.min(val, stk2.peek()));\n    }\n\n    public void pop() {\n        stk1.pop();\n        stk2.pop();\n    }\n\n    public int top() {\n        return stk1.peek();\n    }\n\n    public int getMin() {\n        return stk2.peek();\n    }\n}\n\n/**\n * Your MinStack object will be instantiated and called as such:\n * MinStack obj = new MinStack();\n * obj.push(val);\n * obj.pop();\n * int param_3 = obj.top();\n * int param_4 = obj.getMin();\n */",
      "cpp": "class MinStack {\npublic:\n    MinStack() {\n        stk2.push(INT_MAX);\n    }\n\n    void push(int val) {\n        stk1.push(val);\n        stk2.push(min(val, stk2.top()));\n    }\n\n    void pop() {\n        stk1.pop();\n        stk2.pop();\n    }\n\n    int top() {\n        return stk1.top();\n    }\n\n    int getMin() {\n        return stk2.top();\n    }\n\nprivate:\n    stack<int> stk1;\n    stack<int> stk2;\n};\n\n/**\n * Your MinStack object will be instantiated and called as such:\n * MinStack* obj = new MinStack();\n * obj->push(val);\n * obj->pop();\n * int param_3 = obj->top();\n * int param_4 = obj->getMin();\n */"
    }
  },
  "find-peak-element": {
    "approach": "Binary Search",
    "summary": "We define the left boundary of binary search as left=0 and the right boundary as right=n-1, where n is the length of the array. In each step of binary search, we find the middle element mid of the current interval, and compare the values of mid and its right neighbor mid+1: - If the value of mid is greater than the value of mid+1, there…",
    "intuition": "Neighbors differ and the sentinels are -∞, so a peak exists. A linear scan works for n≤ 1000; the problem wants O(log n). Compare mid to its right neighbor: a smaller right side means a peak in the left half (including mid), otherwise in the right half. Shrink until the two ends meet.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0162.Find%20Peak%20Element/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findPeakElement(self, nums: list[int]) -> int:\n        left, right = 0, len(nums) - 1\n        while left < right:\n            mid = (left + right) >> 1\n            if nums[mid] > nums[mid + 1]:\n                right = mid\n            else:\n                left = mid + 1\n        return left",
      "java": "class Solution {\n    public int findPeakElement(int[] nums) {\n        int left = 0, right = nums.length - 1;\n        while (left < right) {\n            int mid = (left + right) >> 1;\n            if (nums[mid] > nums[mid + 1]) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return left;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        int left = 0, right = nums.size() - 1;\n        while (left < right) {\n            int mid = left + right >> 1;\n            if (nums[mid] > nums[mid + 1]) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return left;\n    }\n};"
    }
  },
  "two-sum-ii-input-array-is-sorted": {
    "approach": "Binary Search",
    "summary": "Note that the array is sorted in non-decreasing order, so for each `numbers[i]`, we can find the position of `target - numbers[i]` by binary search, and return [i + 1, j + 1] if it exists.",
    "intuition": "Two sum on a sorted array, 1-based indices, exactly one pair. A hash map uses O(n) space. For each numbers[i] binary-search target-numbers[i] on the right. n≤ 3× 10^4, so O(n log n) time and O(1) space.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0167.Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted/README_EN.md",
    "code": {
      "python": "class Solution:\n    def twoSum(self, numbers: list[int], target: int) -> list[int]:\n        n = len(numbers)\n        for i in range(n - 1):\n            x = target - numbers[i]\n            j = bisect_left(numbers, x, lo=i + 1)\n            if j < n and numbers[j] == x:\n                return [i + 1, j + 1]",
      "java": "class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        for (int i = 0, n = numbers.length;; ++i) {\n            int x = target - numbers[i];\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int mid = (l + r) >> 1;\n                if (numbers[mid] >= x) {\n                    r = mid;\n                } else {\n                    l = mid + 1;\n                }\n            }\n            if (numbers[l] == x) {\n                return new int[] {i + 1, l + 1};\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& numbers, int target) {\n        for (int i = 0, n = numbers.size();; ++i) {\n            int x = target - numbers[i];\n            int j = lower_bound(numbers.begin() + i + 1, numbers.end(), x) - numbers.begin();\n            if (j < n && numbers[j] == x) {\n                return {i + 1, j + 1};\n            }\n        }\n    }\n};"
    }
  },
  "majority-element": {
    "approach": "Moore Voting Algorithm",
    "summary": "The basic steps of the Moore voting algorithm are as follows: Initialize the element m and initialize the counter cnt = 0. Then, for each element x in the input list: 1. If cnt = 0, then m = x and cnt = 1; 1. Otherwise, if m = x, then cnt = cnt + 1, otherwise cnt = cnt - 1.",
    "intuition": "The majority value appears more than ⌊ n/2⌋ times and is guaranteed. Counting or sorting works; the follow-up wants O(n) time and O(1) space. n≤ 5× 10^4. Boyer–Moore cancels distinct values in pairs. When the counter hits zero we change candidate.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0169.Majority%20Element/README_EN.md",
    "code": {
      "python": "class Solution:\n    def majorityElement(self, nums: list[int]) -> int:\n        cnt = m = 0\n        for x in nums:\n            if cnt == 0:\n                m, cnt = x, 1\n            else:\n                cnt += 1 if m == x else -1\n        return m",
      "java": "class Solution {\n    public int majorityElement(int[] nums) {\n        int cnt = 0, m = 0;\n        for (int x : nums) {\n            if (cnt == 0) {\n                m = x;\n                cnt = 1;\n            } else {\n                cnt += m == x ? 1 : -1;\n            }\n        }\n        return m;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int cnt = 0, m = 0;\n        for (int& x : nums) {\n            if (cnt == 0) {\n                m = x;\n                cnt = 1;\n            } else {\n                cnt += m == x ? 1 : -1;\n            }\n        }\n        return m;\n    }\n};"
    }
  },
  "factorial-trailing-zeroes": {
    "approach": "Mathematics",
    "summary": "The problem is actually asking how many factors of 5 are there in [1,n]. Let's take 130 as an example for analysis: 1. Divide by 5 for the first time, get 26, indicating that there are 26 numbers containing the factor 5; 2. Divide by 5 for the second time, get 5, indicating that there are 5 numbers containing the factor 5^2; 3.",
    "intuition": "Trailing zeros of n! come from factors 10=2× 5. There are always more twos than fives, so the count is the number of factors 5 in [1,n]. Computing n! overflows even at n≤ 10^4. The follow-up wants logarithmic time: repeatedly replace n by ⌊ n/5⌋ to add the contributions of 5,5^2,5^3,....",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0172.Factorial%20Trailing%20Zeroes/README_EN.md",
    "code": {
      "python": "class Solution:\n    def trailingZeroes(self, n: int) -> int:\n        ans = 0\n        while n:\n            n //= 5\n            ans += n\n        return ans",
      "java": "class Solution {\n    public int trailingZeroes(int n) {\n        int ans = 0;\n        while (n > 0) {\n            n /= 5;\n            ans += n;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int trailingZeroes(int n) {\n        int ans = 0;\n        while (n) {\n            n /= 5;\n            ans += n;\n        }\n        return ans;\n    }\n};"
    }
  },
  "binary-search-tree-iterator": {
    "approach": "Optimal Approach",
    "summary": "Inorder on a BST is sorted. Up to 10^5 nodes and as many calls. A full inorder into an array makes next/hasNext a cursor move — amortized O(1) — but O(n) space. The follow-up wants O(h) memory.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0173.Binary%20Search%20Tree%20Iterator/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass BSTIterator:\n    def __init__(self, root: TreeNode):\n        def inorder(root):\n            if root:\n                inorder(root.left)\n                self.vals.append(root.val)\n                inorder(root.right)\n\n        self.cur = 0\n        self.vals = []\n        inorder(root)\n\n    def next(self) -> int:\n        res = self.vals[self.cur]\n        self.cur += 1\n        return res\n\n    def hasNext(self) -> bool:\n        return self.cur < len(self.vals)\n\n\n# Your BSTIterator object will be instantiated and called as such:\n# obj = BSTIterator(root)\n# param_1 = obj.next()\n# param_2 = obj.hasNext()",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass BSTIterator {\n    private int cur = 0;\n    private List<Integer> vals = new ArrayList<>();\n\n    public BSTIterator(TreeNode root) {\n        inorder(root);\n    }\n\n    public int next() {\n        return vals.get(cur++);\n    }\n\n    public boolean hasNext() {\n        return cur < vals.size();\n    }\n\n    private void inorder(TreeNode root) {\n        if (root != null) {\n            inorder(root.left);\n            vals.add(root.val);\n            inorder(root.right);\n        }\n    }\n}\n\n/**\n * Your BSTIterator object will be instantiated and called as such:\n * BSTIterator obj = new BSTIterator(root);\n * int param_1 = obj.next();\n * boolean param_2 = obj.hasNext();\n */",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass BSTIterator {\npublic:\n    vector<int> vals;\n    int cur;\n    BSTIterator(TreeNode* root) {\n        cur = 0;\n        inorder(root);\n    }\n\n    int next() {\n        return vals[cur++];\n    }\n\n    bool hasNext() {\n        return cur < vals.size();\n    }\n\n    void inorder(TreeNode* root) {\n        if (root) {\n            inorder(root->left);\n            vals.push_back(root->val);\n            inorder(root->right);\n        }\n    }\n};\n\n/**\n * Your BSTIterator object will be instantiated and called as such:\n * BSTIterator* obj = new BSTIterator(root);\n * int param_1 = obj->next();\n * bool param_2 = obj->hasNext();\n */"
    }
  },
  "second-highest-salary": {
    "approach": "Use Sub Query and LIMIT",
    "summary": "The second highest salary is the second value of the distinct salaries in descending order, or NULL if fewer than two exist. ORDER BY plus LIMIT 1 OFFSET 1 picks that slot; an outer query keeps a single NULL row when the offset is empty.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0176.Second%20Highest%20Salary/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef second_highest_salary(employee: pd.DataFrame) -> pd.DataFrame:\n    # Drop any duplicate salary values to avoid counting duplicates as separate salary ranks\n    unique_salaries = employee[\"salary\"].drop_duplicates()\n\n    # Sort the unique salaries in descending order and get the second highest salary\n    second_highest = (\n        unique_salaries.nlargest(2).iloc[-1] if len(unique_salaries) >= 2 else None\n    )\n\n    # If the second highest salary doesn't exist (e.g., there are fewer than two unique salaries), return None\n    if second_highest is None:\n        return pd.DataFrame({\"SecondHighestSalary\": [None]})\n\n    # Create a DataFrame with the second highest salary\n    result_df = pd.DataFrame({\"SecondHighestSalary\": [second_highest]})\n\n    return result_df",
      "sql": "# Write your MySQL query statement below\nSELECT (\n    SELECT DISTINCT salary\n    FROM Employee\n    ORDER BY salary DESC\n    LIMIT 1, 1\n) AS SecondHighestSalary;"
    }
  },
  "consecutive-numbers": {
    "approach": "Two Joins",
    "summary": "We can use two joins to solve this problem. First, we perform a self-join with the condition `l1.num = l2.num` and `l1.id = l2.id - 1`, so that we can find all numbers that appear at least twice in a row.",
    "intuition": "Find numbers that appear at least three times in a row. Self-join the log twice, requiring adjacent ids to differ by 1 and num to match. That pins a window of length 3; then distinct the values.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0180.Consecutive%20Numbers/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef consecutive_numbers(logs: pd.DataFrame) -> pd.DataFrame:\n    all_the_same = lambda lst: lst.nunique() == 1\n    logs[\"is_consecutive\"] = (\n        logs[\"num\"].rolling(window=3, center=True, min_periods=3).apply(all_the_same)\n    )\n    return (\n        logs.query(\"is_consecutive == 1.0\")[[\"num\"]]\n        .drop_duplicates()\n        .rename(columns={\"num\": \"ConsecutiveNums\"})\n    )",
      "sql": "# Write your MySQL query statement below\nSELECT DISTINCT l2.num AS ConsecutiveNums\nFROM Logs AS l1\nJOIN Logs AS l2 ON l1.id = l2.id - 1 AND l1.num = l2.num\nJOIN Logs AS l3 ON l2.id = l3.id - 1 AND l2.num = l3.num;"
    }
  },
  "department-top-three-salaries": {
    "approach": "SQL Approach",
    "summary": "Top three distinct salaries per department, employees included on ties. A correlated count of strictly higher distinct salaries in the same department being less than 3 means the row is in the top three; then join departments. No ranking table is materialized.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0185.Department%20Top%20Three%20Salaries/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef top_three_salaries(\n    employee: pd.DataFrame, department: pd.DataFrame\n) -> pd.DataFrame:\n    salary_cutoff = (\n        employee.drop_duplicates([\"salary\", \"departmentId\"])\n        .groupby(\"departmentId\")[\"salary\"]\n        .nlargest(3)\n        .groupby(\"departmentId\")\n        .min()\n    )\n    employee[\"Department\"] = department.set_index(\"id\")[\"name\"][\n        employee[\"departmentId\"]\n    ].values\n    employee[\"cutoff\"] = salary_cutoff[employee[\"departmentId\"]].values\n    return employee[employee[\"salary\"] >= employee[\"cutoff\"]].rename(\n        columns={\"name\": \"Employee\", \"salary\": \"Salary\"}\n    )[[\"Department\", \"Employee\", \"Salary\"]]",
      "sql": "SELECT\n    Department.NAME AS Department,\n    Employee.NAME AS Employee,\n    Salary\nFROM\n    Employee,\n    Department\nWHERE\n    Employee.DepartmentId = Department.Id\n    AND (\n        SELECT COUNT(DISTINCT e2.Salary)\n        FROM Employee AS e2\n        WHERE e2.Salary > Employee.Salary AND Employee.DepartmentId = e2.DepartmentId\n    ) < 3;"
    }
  },
  "best-time-to-buy-and-sell-stock-iv": {
    "approach": "Memoization Search",
    "summary": "We design a function dfs(i, j, k) to represent the maximum profit that can be obtained when starting from day i, completing at most j transactions, and holding the stock with the current state k (not holding the stock is represented by 0, and holding the stock is represented by 1). The answer is dfs(0, k, 0).",
    "intuition": "At most k transactions generalizes the two-trade problem. n≤ 1000, k≤ 100, so a 3D state is fine. dfs(i,j,hold) starts on day i with j buys left. Skipping is always legal; holding may sell (buy count unchanged); a flat position with remaining buys may buy and consume one. Memoize (i,j,hold).",
    "timeComplexity": "O(nk)",
    "spaceComplexity": "O(nk)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0188.Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxProfit(self, k: int, prices: list[int]) -> int:\n        @cache\n        def dfs(i: int, j: int, k: int) -> int:\n            if i >= len(prices):\n                return 0\n            ans = dfs(i + 1, j, k)\n            if k:\n                ans = max(ans, prices[i] + dfs(i + 1, j, 0))\n            elif j:\n                ans = max(ans, -prices[i] + dfs(i + 1, j - 1, 1))\n            return ans\n\n        return dfs(0, k, 0)",
      "java": "class Solution {\n    private Integer[][][] f;\n    private int[] prices;\n    private int n;\n\n    public int maxProfit(int k, int[] prices) {\n        n = prices.length;\n        this.prices = prices;\n        f = new Integer[n][k + 1][2];\n        return dfs(0, k, 0);\n    }\n\n    private int dfs(int i, int j, int k) {\n        if (i >= n) {\n            return 0;\n        }\n        if (f[i][j][k] != null) {\n            return f[i][j][k];\n        }\n        int ans = dfs(i + 1, j, k);\n        if (k > 0) {\n            ans = Math.max(ans, prices[i] + dfs(i + 1, j, 0));\n        } else if (j > 0) {\n            ans = Math.max(ans, -prices[i] + dfs(i + 1, j - 1, 1));\n        }\n        return f[i][j][k] = ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(int k, vector<int>& prices) {\n        int n = prices.size();\n        int f[n][k + 1][2];\n        memset(f, -1, sizeof(f));\n        function<int(int, int, int)> dfs = [&](int i, int j, int k) -> int {\n            if (i >= n) {\n                return 0;\n            }\n            if (f[i][j][k] != -1) {\n                return f[i][j][k];\n            }\n            int ans = dfs(i + 1, j, k);\n            if (k) {\n                ans = max(ans, prices[i] + dfs(i + 1, j, 0));\n            } else if (j) {\n                ans = max(ans, -prices[i] + dfs(i + 1, j - 1, 1));\n            }\n            return f[i][j][k] = ans;\n        };\n        return dfs(0, k, 0);\n    }\n};"
    }
  },
  "rotate-array": {
    "approach": "Reverse three times",
    "summary": "We can assume the length of the array is n and calculate the actual number of steps needed by taking the module of k and n, which is k mod n. Next, let us reverse three times to get the final result: 1. Reverse the entire array. 2. Reverse the first k elements. 3. Reverse the last n - k elements.",
    "intuition": "Rotate right by k. A second array is O(n) space; n≤ 10^5, and the follow-up wants in-place. A right rotate by k moves the last k items to the front. Reverse the whole array, then reverse the first k and the last n-k. Three reversals, only swaps.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0189.Rotate%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def rotate(self, nums: list[int], k: int) -> None:\n        def reverse(i: int, j: int):\n            while i < j:\n                nums[i], nums[j] = nums[j], nums[i]\n                i, j = i + 1, j - 1\n\n        n = len(nums)\n        k %= n\n        reverse(0, n - 1)\n        reverse(0, k - 1)\n        reverse(k, n - 1)",
      "java": "class Solution {\n    private int[] nums;\n\n    public void rotate(int[] nums, int k) {\n        this.nums = nums;\n        int n = nums.length;\n        k %= n;\n        reverse(0, n - 1);\n        reverse(0, k - 1);\n        reverse(k, n - 1);\n    }\n\n    private void reverse(int i, int j) {\n        for (; i < j; ++i, --j) {\n            int t = nums[i];\n            nums[i] = nums[j];\n            nums[j] = t;\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        int n = nums.size();\n        k %= n;\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};"
    }
  },
  "reverse-bits": {
    "approach": "Bit Manipulation",
    "summary": "We can extract each bit of n from the lowest bit to the highest bit, and then place it at the corresponding position of ans. For example, for the i-th bit, we can extract the i-th bit of n and place it at the (31 - i)-th bit of ans by (n & 1) ll (31 - i), and then right shift n by one bit.",
    "intuition": "Reverse the 32 bits of an unsigned integer. Pull each bit and write it to the mirrored index. Scan 32 times from the low end: take n's lowest bit, write it at position 31-i, then shift n right. The width is fixed.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0190.Reverse%20Bits/README_EN.md",
    "code": {
      "python": "class Solution:\n    def reverseBits(self, n: int) -> int:\n        ans = 0\n        for i in range(32):\n            ans |= (n & 1) << (31 - i)\n            n >>= 1\n        return ans",
      "java": "public class Solution {\n    // you need treat n as an unsigned value\n    public int reverseBits(int n) {\n        int ans = 0;\n        for (int i = 0; i < 32 && n != 0; ++i) {\n            ans |= (n & 1) << (31 - i);\n            n >>>= 1;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    uint32_t reverseBits(uint32_t n) {\n        uint32_t ans = 0;\n        for (int i = 0; i < 32 && n; ++i) {\n            ans |= (n & 1) << (31 - i);\n            n >>= 1;\n        }\n        return ans;\n    }\n};"
    }
  },
  "number-of-1-bits": {
    "approach": "Optimal Approach",
    "summary": "Count set bits. Checking every bit always looks at 32 positions. nmathbin&(n-1) clears the lowest 1, so the loop runs once per set bit.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0191.Number%20of%201%20Bits/README_EN.md",
    "code": {
      "python": "class Solution:\n    def hammingWeight(self, n: int) -> int:\n        ans = 0\n        while n:\n            n &= n - 1\n            ans += 1\n        return ans",
      "java": "public class Solution {\n    // you need to treat n as an unsigned value\n    public int hammingWeight(int n) {\n        int ans = 0;\n        while (n != 0) {\n            n &= n - 1;\n            ++ans;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int hammingWeight(uint32_t n) {\n        int ans = 0;\n        while (n) {\n            n &= n - 1;\n            ++ans;\n        }\n        return ans;\n    }\n};"
    }
  },
  "delete-duplicate-emails": {
    "approach": "SQL Approach",
    "summary": "Keep the smallest id per email. MIN(id) grouped by email is the survivor set; delete the rest. The extra subquery wrapper is what lets MySQL aggregate a table that is being deleted.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0196.Delete%20Duplicate%20Emails/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\n# Modify Person in place\ndef delete_duplicate_emails(person: pd.DataFrame) -> None:\n    # Sort the rows based on id (Ascending order)\n    person.sort_values(by=\"id\", ascending=True, inplace=True)\n    # Drop the duplicates based on email.\n    person.drop_duplicates(subset=\"email\", keep=\"first\", inplace=True)",
      "sql": "# Write your MySQL query statement below\nDELETE FROM Person\nWHERE id NOT IN (SELECT MIN(id) FROM (SELECT * FROM Person) AS p GROUP BY email);"
    }
  },
  "rising-temperature": {
    "approach": "Self-Join + DATEDIFF/SUBDATE Function",
    "summary": "We can use self-join to compare each row in the `Weather` table with its previous row. If the temperature is higher and the date difference is one day, then it is the result we are looking for.",
    "intuition": "Days hotter than the previous calendar day — not merely the previous row. Self-join two weather rows, require a date difference of 1, and compare temperatures.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0197.Rising%20Temperature/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef rising_temperature(weather: pd.DataFrame) -> pd.DataFrame:\n    weather.sort_values(by=\"recordDate\", inplace=True)\n    return weather[\n        (weather.temperature.diff() > 0) & (weather.recordDate.diff().dt.days == 1)\n    ][[\"id\"]]",
      "sql": "# Write your MySQL query statement below\nSELECT w1.id\nFROM Weather AS w1\nJOIN Weather AS w2\n    ON DATEDIFF(w1.recordDate, w2.recordDate) = 1 AND w1.temperature > w2.temperature;"
    }
  },
  "house-robber": {
    "approach": "Memoization Search",
    "summary": "We design a function dfs(i), which represents the maximum amount of money that can be stolen starting from the i-th house. Thus, the answer is dfs(0). The execution process of the function dfs(i) is as follows: - If i ≥ len(nums), it means all houses have been considered, and we directly return 0;",
    "intuition": "Adjacent houses cannot both be robbed; maximize the take. Subset enumeration must enforce the gap, and overlapping suffixes repeat. From index i, rob and skip to i+2, or skip to i+1, and take the better. Memoization evaluates each index once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0198.House%20Robber/README_EN.md",
    "code": {
      "python": "class Solution:\n    def rob(self, nums: list[int]) -> int:\n        @cache\n        def dfs(i: int) -> int:\n            if i >= len(nums):\n                return 0\n            return max(nums[i] + dfs(i + 2), dfs(i + 1))\n\n        return dfs(0)",
      "java": "class Solution {\n    private Integer[] f;\n    private int[] nums;\n\n    public int rob(int[] nums) {\n        this.nums = nums;\n        f = new Integer[nums.length];\n        return dfs(0);\n    }\n\n    private int dfs(int i) {\n        if (i >= nums.length) {\n            return 0;\n        }\n        if (f[i] == null) {\n            f[i] = Math.max(nums[i] + dfs(i + 2), dfs(i + 1));\n        }\n        return f[i];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int n = nums.size();\n        int f[n];\n        memset(f, -1, sizeof(f));\n        auto dfs = [&](this auto&& dfs, int i) -> int {\n            if (i >= n) {\n                return 0;\n            }\n            if (f[i] < 0) {\n                f[i] = max(nums[i] + dfs(i + 2), dfs(i + 1));\n            }\n            return f[i];\n        };\n        return dfs(0);\n    }\n};"
    }
  },
  "binary-tree-right-side-view": {
    "approach": "BFS",
    "summary": "We can use breadth-first search (BFS) and define a queue q to store the nodes. We start by putting the root node into the queue. Each time, we take out all the nodes of the current level from the queue. For the current node, we first check if the right subtree exists; if it does, we put the right subtree into the queue.",
    "intuition": "The right side view is the rightmost node of each level. n≤ 100. Enqueue the right child first so the front of the queue is that level's rightmost node; record it, then drain the level. No need to take the last element afterwards.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0199.Binary%20Tree%20Right%20Side%20View/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> list[int]:\n        ans = []\n        if root is None:\n            return ans\n        q = deque([root])\n        while q:\n            ans.append(q[0].val)\n            for _ in range(len(q)):\n                node = q.popleft()\n                if node.right:\n                    q.append(node.right)\n                if node.left:\n                    q.append(node.left)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        List<Integer> ans = new ArrayList<>();\n        if (root == null) {\n            return ans;\n        }\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            ans.add(q.peekFirst().val);\n            for (int k = q.size(); k > 0; --k) {\n                TreeNode node = q.poll();\n                if (node.right != null) {\n                    q.offer(node.right);\n                }\n                if (node.left != null) {\n                    q.offer(node.left);\n                }\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        vector<int> ans;\n        if (!root) {\n            return ans;\n        }\n        queue<TreeNode*> q{{root}};\n        while (q.size()) {\n            ans.push_back(q.front()->val);\n            for (int k = q.size(); k; --k) {\n                auto node = q.front();\n                q.pop();\n                if (node->right) {\n                    q.push(node->right);\n                }\n                if (node->left) {\n                    q.push(node->left);\n                }\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "number-of-islands": {
    "approach": "DFS",
    "summary": "We can use depth-first search (DFS) to traverse each island. We iterate through each cell (i, j) in the grid. If the cell's value is '1', it means we have found a new island. We can start a DFS from this cell, marking all connected land cells as '0' to avoid duplicate counting.",
    "intuition": "Counting every cell with value 1 as its own island would double-count 4-connected land. With m,n ≤ 300, a full scan is acceptable, but each connected component must be cleared in one search. Adjacent land cells form one component, so a DFS from any unseen land cell covers the whole island.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0200.Number%20of%20Islands/README_EN.md",
    "code": {
      "python": "class Solution:\n    def numIslands(self, grid: list[list[str]]) -> int:\n        def dfs(i, j):\n            grid[i][j] = '0'\n            for a, b in pairwise(dirs):\n                x, y = i + a, j + b\n                if 0 <= x < m and 0 <= y < n and grid[x][y] == '1':\n                    dfs(x, y)\n\n        ans = 0\n        dirs = (-1, 0, 1, 0, -1)\n        m, n = len(grid), len(grid[0])\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] == '1':\n                    dfs(i, j)\n                    ans += 1\n        return ans",
      "java": "class Solution {\n    private char[][] grid;\n    private int m;\n    private int n;\n\n    public int numIslands(char[][] grid) {\n        m = grid.length;\n        n = grid[0].length;\n        this.grid = grid;\n        int ans = 0;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (grid[i][j] == '1') {\n                    dfs(i, j);\n                    ++ans;\n                }\n            }\n        }\n        return ans;\n    }\n\n    private void dfs(int i, int j) {\n        grid[i][j] = '0';\n        int[] dirs = {-1, 0, 1, 0, -1};\n        for (int k = 0; k < 4; ++k) {\n            int x = i + dirs[k];\n            int y = j + dirs[k + 1];\n            if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == '1') {\n                dfs(x, y);\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        int m = grid.size();\n        int n = grid[0].size();\n        int ans = 0;\n        int dirs[5] = {-1, 0, 1, 0, -1};\n        auto dfs = [&](this auto&& dfs, int i, int j) -> void {\n            grid[i][j] = '0';\n            for (int k = 0; k < 4; ++k) {\n                int x = i + dirs[k], y = j + dirs[k + 1];\n                if (x >= 0 && x < grid.size() && y >= 0 && y < grid[0].size() && grid[x][y] == '1') {\n                    dfs(x, y);\n                }\n            }\n        };\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (grid[i][j] == '1') {\n                    dfs(i, j);\n                    ++ans;\n                }\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "bitwise-and-of-numbers-range": {
    "approach": "Optimal Approach",
    "summary": "AND-ing every integer in [left,right] is impossible when the span approaches 2^31. The bitwise AND of a contiguous range is their common binary prefix: lower bits are cleared by some number in the range. While left < right, clear the lowest set bit of right (right mathrel&= right-1) until right ≤ left.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0201.Bitwise%20AND%20of%20Numbers%20Range/README_EN.md",
    "code": {
      "python": "class Solution:\n    def rangeBitwiseAnd(self, left: int, right: int) -> int:\n        while left < right:\n            right &= right - 1\n        return right",
      "java": "class Solution {\n    public int rangeBitwiseAnd(int left, int right) {\n        while (left < right) {\n            right &= (right - 1);\n        }\n        return right;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int rangeBitwiseAnd(int left, int right) {\n        while (left < right) {\n            right &= (right - 1);\n        }\n        return right;\n    }\n};"
    }
  },
  "happy-number": {
    "approach": "Optimal Approach",
    "summary": "Repeatedly replacing a number by the sum of squares of its digits follows the definition, but the sequence may cycle instead of reaching 1. The values quickly fall into a bounded range, so a hash set can record numbers already seen. A repeat means a cycle (not happy); reaching 1 means it is happy. Simulation and cycle checks run together.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0202.Happy%20Number/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isHappy(self, n: int) -> bool:\n        vis = set()\n        while n != 1 and n not in vis:\n            vis.add(n)\n            x = 0\n            while n:\n                n, v = divmod(n, 10)\n                x += v * v\n            n = x\n        return n == 1",
      "java": "class Solution {\n    public boolean isHappy(int n) {\n        Set<Integer> vis = new HashSet<>();\n        while (n != 1 && !vis.contains(n)) {\n            vis.add(n);\n            int x = 0;\n            while (n != 0) {\n                x += (n % 10) * (n % 10);\n                n /= 10;\n            }\n            n = x;\n        }\n        return n == 1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isHappy(int n) {\n        unordered_set<int> vis;\n        while (n != 1 && !vis.count(n)) {\n            vis.insert(n);\n            int x = 0;\n            for (; n; n /= 10) {\n                x += (n % 10) * (n % 10);\n            }\n            n = x;\n        }\n        return n == 1;\n    }\n};"
    }
  },
  "isomorphic-strings": {
    "approach": "Hash Table or Array",
    "summary": "We can use two hash tables or arrays d_1 and d_2 to record the character mapping relationship between s and t. Traverse s and t, if the corresponding character mapping relationships in d_1 and d_2 are different, return `false`, otherwise update the corresponding character mapping relationships in d_1 and d_2.",
    "intuition": "Isomorphism needs a bijection between characters of s and t; a one-way map misses many-to-one collisions. The strings have equal length and a finite alphabet, so one pass suffices. We keep d_1 and d_2 for s→ t and t→ s. A conflict with an existing mapping fails; otherwise we update and continue.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(C)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0205.Isomorphic%20Strings/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isIsomorphic(self, s: str, t: str) -> bool:\n        d1 = {}\n        d2 = {}\n        for a, b in zip(s, t):\n            if (a in d1 and d1[a] != b) or (b in d2 and d2[b] != a):\n                return False\n            d1[a] = b\n            d2[b] = a\n        return True",
      "java": "class Solution {\n    public boolean isIsomorphic(String s, String t) {\n        Map<Character, Character> d1 = new HashMap<>();\n        Map<Character, Character> d2 = new HashMap<>();\n        int n = s.length();\n        for (int i = 0; i < n; ++i) {\n            char a = s.charAt(i), b = t.charAt(i);\n            if (d1.containsKey(a) && d1.get(a) != b) {\n                return false;\n            }\n            if (d2.containsKey(b) && d2.get(b) != a) {\n                return false;\n            }\n            d1.put(a, b);\n            d2.put(b, a);\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isIsomorphic(string s, string t) {\n        int d1[256]{};\n        int d2[256]{};\n        int n = s.size();\n        for (int i = 0; i < n; ++i) {\n            char a = s[i], b = t[i];\n            if (d1[a] != d2[b]) {\n                return false;\n            }\n            d1[a] = d2[b] = i + 1;\n        }\n        return true;\n    }\n};"
    }
  },
  "reverse-linked-list": {
    "approach": "Head Insertion Method",
    "summary": "We create a dummy node dummy, then traverse the linked list and insert each node after the dummy node. After traversal, return dummy.next.",
    "intuition": "Storing nodes in an array and rebuilding backwards works, but only pointer rewrites are needed. Head insertion reverses the list in one pass: each node is inserted immediately after a dummy. When the scan ends, dummy.next is the new head and extra space is constant.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0206.Reverse%20Linked%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def reverseList(self, head: ListNode) -> ListNode:\n        dummy = ListNode()\n        curr = head\n        while curr:\n            next = curr.next\n            curr.next = dummy.next\n            dummy.next = curr\n            curr = next\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode dummy = new ListNode();\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode next = curr.next;\n            curr.next = dummy.next;\n            dummy.next = curr;\n            curr = next;\n        }\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode* dummy = new ListNode();\n        ListNode* curr = head;\n        while (curr) {\n            ListNode* next = curr->next;\n            curr->next = dummy->next;\n            dummy->next = curr;\n            curr = next;\n        }\n        return dummy->next;\n    }\n};"
    }
  },
  "course-schedule": {
    "approach": "Topological Sorting",
    "summary": "For this problem, we can consider the courses as nodes in a graph, and prerequisites as edges in the graph. Thus, we can transform this problem into determining whether there is a cycle in the directed graph. Specifically, we can use the idea of topological sorting.",
    "intuition": "Prerequisites form a directed graph; finishing every course is possible iff the graph is acyclic. Enumerating orders is not viable at the given size. Kahn's algorithm repeatedly takes a vertex of indegree 0 and decrements its successors. If every course enters the queue, there is no cycle.",
    "timeComplexity": "O(n + m)",
    "spaceComplexity": "O(n + m)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0207.Course%20Schedule/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:\n        g = [[] for _ in range(numCourses)]\n        indeg = [0] * numCourses\n        for a, b in prerequisites:\n            g[b].append(a)\n            indeg[a] += 1\n        q = [i for i, x in enumerate(indeg) if x == 0]\n        for i in q:\n            numCourses -= 1\n            for j in g[i]:\n                indeg[j] -= 1\n                if indeg[j] == 0:\n                    q.append(j)\n        return numCourses == 0",
      "java": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<Integer>[] g = new List[numCourses];\n        Arrays.setAll(g, k -> new ArrayList<>());\n        int[] indeg = new int[numCourses];\n        for (var p : prerequisites) {\n            int a = p[0], b = p[1];\n            g[b].add(a);\n            ++indeg[a];\n        }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) {\n                q.offer(i);\n            }\n        }\n        while (!q.isEmpty()) {\n            int i = q.poll();\n            --numCourses;\n            for (int j : g[i]) {\n                if (--indeg[j] == 0) {\n                    q.offer(j);\n                }\n            }\n        }\n        return numCourses == 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> g(numCourses);\n        vector<int> indeg(numCourses);\n        for (auto& p : prerequisites) {\n            int a = p[0], b = p[1];\n            g[b].push_back(a);\n            ++indeg[a];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) {\n                q.push(i);\n            }\n        }\n        while (!q.empty()) {\n            int i = q.front();\n            q.pop();\n            --numCourses;\n            for (int j : g[i]) {\n                if (--indeg[j] == 0) {\n                    q.push(j);\n                }\n            }\n        }\n        return numCourses == 0;\n    }\n};"
    }
  },
  "implement-trie-prefix-tree": {
    "approach": "Trie (Prefix Tree)",
    "summary": "Each node in the trie contains two parts: 1. An array of pointers to child nodes `children`. For this problem, the array length is 26, representing the number of lowercase English letters. `children[0]` corresponds to lowercase letter 'a', ..., and `children[25]` corresponds to lowercase letter 'z'. 2.",
    "intuition": "Scanning every inserted word for each prefix query repeats work on shared prefixes. Letters are lowercase, so a 26-way tree can layer characters. Insertion walks (and creates) nodes and marks isEnd at the last one. Prefix search follows the same path; full-word search also checks the end flag.",
    "spaceComplexity": "O(qm|Sigma|)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0208.Implement%20Trie%20(Prefix%20Tree)/README_EN.md",
    "code": {
      "python": "class Trie:\n    def __init__(self):\n        self.children = [None] * 26\n        self.is_end = False\n\n    def insert(self, word: str) -> None:\n        node = self\n        for c in word:\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                node.children[idx] = Trie()\n            node = node.children[idx]\n        node.is_end = True\n\n    def search(self, word: str) -> bool:\n        node = self._search_prefix(word)\n        return node is not None and node.is_end\n\n    def startsWith(self, prefix: str) -> bool:\n        node = self._search_prefix(prefix)\n        return node is not None\n\n    def _search_prefix(self, prefix: str):\n        node = self\n        for c in prefix:\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                return None\n            node = node.children[idx]\n        return node\n\n\n# Your Trie object will be instantiated and called as such:\n# obj = Trie()\n# obj.insert(word)\n# param_2 = obj.search(word)\n# param_3 = obj.startsWith(prefix)",
      "java": "class Trie {\n    private Trie[] children;\n    private boolean isEnd;\n\n    public Trie() {\n        children = new Trie[26];\n    }\n\n    public void insert(String word) {\n        Trie node = this;\n        for (char c : word.toCharArray()) {\n            int idx = c - 'a';\n            if (node.children[idx] == null) {\n                node.children[idx] = new Trie();\n            }\n            node = node.children[idx];\n        }\n        node.isEnd = true;\n    }\n\n    public boolean search(String word) {\n        Trie node = searchPrefix(word);\n        return node != null && node.isEnd;\n    }\n\n    public boolean startsWith(String prefix) {\n        Trie node = searchPrefix(prefix);\n        return node != null;\n    }\n\n    private Trie searchPrefix(String s) {\n        Trie node = this;\n        for (char c : s.toCharArray()) {\n            int idx = c - 'a';\n            if (node.children[idx] == null) {\n                return null;\n            }\n            node = node.children[idx];\n        }\n        return node;\n    }\n}\n\n/**\n * Your Trie object will be instantiated and called as such:\n * Trie obj = new Trie();\n * obj.insert(word);\n * boolean param_2 = obj.search(word);\n * boolean param_3 = obj.startsWith(prefix);\n */",
      "cpp": "class Trie {\nprivate:\n    vector<Trie*> children;\n    bool isEnd;\n\n    Trie* searchPrefix(string s) {\n        Trie* node = this;\n        for (char c : s) {\n            int idx = c - 'a';\n            if (!node->children[idx]) return nullptr;\n            node = node->children[idx];\n        }\n        return node;\n    }\n\npublic:\n    Trie()\n        : children(26)\n        , isEnd(false) {}\n\n    void insert(string word) {\n        Trie* node = this;\n        for (char c : word) {\n            int idx = c - 'a';\n            if (!node->children[idx]) node->children[idx] = new Trie();\n            node = node->children[idx];\n        }\n        node->isEnd = true;\n    }\n\n    bool search(string word) {\n        Trie* node = searchPrefix(word);\n        return node != nullptr && node->isEnd;\n    }\n\n    bool startsWith(string prefix) {\n        Trie* node = searchPrefix(prefix);\n        return node != nullptr;\n    }\n};\n\n/**\n * Your Trie object will be instantiated and called as such:\n * Trie* obj = new Trie();\n * obj->insert(word);\n * bool param_2 = obj->search(word);\n * bool param_3 = obj->startsWith(prefix);\n */"
    }
  },
  "minimum-size-subarray-sum": {
    "approach": "Prefix Sum + Binary Search",
    "summary": "First, we preprocess the prefix sum array s of the array nums, where s[i] represents the sum of the first i elements of the array nums. Since all elements in the array nums are positive integers, the array s is also monotonically increasing. Also, we initialize the answer ans = n + 1, where n is the length of the array nums.",
    "intuition": "Summing every subarray is O(n^2). All elements are positive, so prefix sums are monotone and the shortest right end for a fixed left end can be binary-searched. After building s, for each s[i] we find the least j with s[j] ≥ s[i]+target and update the length by j-i.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0209.Minimum%20Size%20Subarray%20Sum/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minSubArrayLen(self, target: int, nums: list[int]) -> int:\n        n = len(nums)\n        s = list(accumulate(nums, initial=0))\n        ans = n + 1\n        for i, x in enumerate(s):\n            j = bisect_left(s, x + target)\n            if j <= n:\n                ans = min(ans, j - i)\n        return ans if ans <= n else 0",
      "java": "class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        int n = nums.length;\n        long[] s = new long[n + 1];\n        for (int i = 0; i < n; ++i) {\n            s[i + 1] = s[i] + nums[i];\n        }\n        int ans = n + 1;\n        for (int i = 0; i <= n; ++i) {\n            int j = search(s, s[i] + target);\n            if (j <= n) {\n                ans = Math.min(ans, j - i);\n            }\n        }\n        return ans <= n ? ans : 0;\n    }\n\n    private int search(long[] nums, long x) {\n        int l = 0, r = nums.length;\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            if (nums[mid] >= x) {\n                r = mid;\n            } else {\n                l = mid + 1;\n            }\n        }\n        return l;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        int n = nums.size();\n        vector<long long> s(n + 1);\n        for (int i = 0; i < n; ++i) {\n            s[i + 1] = s[i] + nums[i];\n        }\n        int ans = n + 1;\n        for (int i = 0; i <= n; ++i) {\n            int j = lower_bound(s.begin(), s.end(), s[i] + target) - s.begin();\n            if (j <= n) {\n                ans = min(ans, j - i);\n            }\n        }\n        return ans <= n ? ans : 0;\n    }\n};"
    }
  },
  "course-schedule-ii": {
    "approach": "Optimal Approach",
    "summary": "As in the decision version, prerequisites form a directed graph; here we also need one valid order. The dequeue order of a topological sort is such a sequence. If fewer than numCourses vertices enter the queue, a cycle exists and we return an empty array.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0210.Course%20Schedule%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:\n        g = defaultdict(list)\n        indeg = [0] * numCourses\n        for a, b in prerequisites:\n            g[b].append(a)\n            indeg[a] += 1\n        ans = []\n        q = deque(i for i, x in enumerate(indeg) if x == 0)\n        while q:\n            i = q.popleft()\n            ans.append(i)\n            for j in g[i]:\n                indeg[j] -= 1\n                if indeg[j] == 0:\n                    q.append(j)\n        return ans if len(ans) == numCourses else []",
      "java": "class Solution {\n    public int[] findOrder(int numCourses, int[][] prerequisites) {\n        List<Integer>[] g = new List[numCourses];\n        Arrays.setAll(g, k -> new ArrayList<>());\n        int[] indeg = new int[numCourses];\n        for (var p : prerequisites) {\n            int a = p[0], b = p[1];\n            g[b].add(a);\n            ++indeg[a];\n        }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) {\n                q.offer(i);\n            }\n        }\n        int[] ans = new int[numCourses];\n        int cnt = 0;\n        while (!q.isEmpty()) {\n            int i = q.poll();\n            ans[cnt++] = i;\n            for (int j : g[i]) {\n                if (--indeg[j] == 0) {\n                    q.offer(j);\n                }\n            }\n        }\n        return cnt == numCourses ? ans : new int[0];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> g(numCourses);\n        vector<int> indeg(numCourses);\n        for (auto& p : prerequisites) {\n            int a = p[0], b = p[1];\n            g[b].push_back(a);\n            ++indeg[a];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) {\n                q.push(i);\n            }\n        }\n        vector<int> ans;\n        while (!q.empty()) {\n            int i = q.front();\n            q.pop();\n            ans.push_back(i);\n            for (int j : g[i]) {\n                if (--indeg[j] == 0) {\n                    q.push(j);\n                }\n            }\n        }\n        return ans.size() == numCourses ? ans : vector<int>();\n    }\n};"
    }
  },
  "design-add-and-search-words-data-structure": {
    "approach": "Optimal Approach",
    "summary": "Exact lookup could use a hash set, but . matches any letter, so scanning every word is awkward. Words use lowercase letters, which fit a trie. Add walks a 26-way path. Search follows a fixed edge on a letter and branches over every non-empty child on .; a match must end on a word node.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0211.Design%20Add%20and%20Search%20Words%20Data%20Structure/README_EN.md",
    "code": {
      "python": "class Trie:\n    def __init__(self):\n        self.children = [None] * 26\n        self.is_end = False\n\n\nclass WordDictionary:\n    def __init__(self):\n        self.trie = Trie()\n\n    def addWord(self, word: str) -> None:\n        node = self.trie\n        for c in word:\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                node.children[idx] = Trie()\n            node = node.children[idx]\n        node.is_end = True\n\n    def search(self, word: str) -> bool:\n        def search(word, node):\n            for i in range(len(word)):\n                c = word[i]\n                idx = ord(c) - ord('a')\n                if c != '.' and node.children[idx] is None:\n                    return False\n                if c == '.':\n                    for child in node.children:\n                        if child is not None and search(word[i + 1 :], child):\n                            return True\n                    return False\n                node = node.children[idx]\n            return node.is_end\n\n        return search(word, self.trie)\n\n\n# Your WordDictionary object will be instantiated and called as such:\n# obj = WordDictionary()\n# obj.addWord(word)\n# param_2 = obj.search(word)",
      "java": "class Trie {\n    Trie[] children = new Trie[26];\n    boolean isEnd;\n}\n\nclass WordDictionary {\n    private Trie trie;\n\n    /** Initialize your data structure here. */\n    public WordDictionary() {\n        trie = new Trie();\n    }\n\n    public void addWord(String word) {\n        Trie node = trie;\n        for (char c : word.toCharArray()) {\n            int idx = c - 'a';\n            if (node.children[idx] == null) {\n                node.children[idx] = new Trie();\n            }\n            node = node.children[idx];\n        }\n        node.isEnd = true;\n    }\n\n    public boolean search(String word) {\n        return search(word, trie);\n    }\n\n    private boolean search(String word, Trie node) {\n        for (int i = 0; i < word.length(); ++i) {\n            char c = word.charAt(i);\n            int idx = c - 'a';\n            if (c != '.' && node.children[idx] == null) {\n                return false;\n            }\n            if (c == '.') {\n                for (Trie child : node.children) {\n                    if (child != null && search(word.substring(i + 1), child)) {\n                        return true;\n                    }\n                }\n                return false;\n            }\n            node = node.children[idx];\n        }\n        return node.isEnd;\n    }\n}\n\n/**\n * Your WordDictionary object will be instantiated and called as such:\n * WordDictionary obj = new WordDictionary();\n * obj.addWord(word);\n * boolean param_2 = obj.search(word);\n */",
      "cpp": "class trie {\npublic:\n    vector<trie*> children;\n    bool is_end;\n\n    trie() {\n        children = vector<trie*>(26, nullptr);\n        is_end = false;\n    }\n\n    void insert(const string& word) {\n        trie* cur = this;\n        for (char c : word) {\n            c -= 'a';\n            if (cur->children[c] == nullptr) {\n                cur->children[c] = new trie;\n            }\n            cur = cur->children[c];\n        }\n        cur->is_end = true;\n    }\n};\n\nclass WordDictionary {\nprivate:\n    trie* root;\n\npublic:\n    WordDictionary()\n        : root(new trie) {}\n\n    void addWord(string word) {\n        root->insert(word);\n    }\n\n    bool search(string word) {\n        return dfs(word, 0, root);\n    }\n\nprivate:\n    bool dfs(const string& word, int i, trie* cur) {\n        if (i == word.size()) {\n            return cur->is_end;\n        }\n        char c = word[i];\n        if (c != '.') {\n            trie* child = cur->children[c - 'a'];\n            if (child != nullptr && dfs(word, i + 1, child)) {\n                return true;\n            }\n        } else {\n            for (trie* child : cur->children) {\n                if (child != nullptr && dfs(word, i + 1, child)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    }\n};\n\n/**\n * Your WordDictionary object will be instantiated and called as such:\n * WordDictionary* obj = new WordDictionary();\n * obj->addWord(word);\n * bool param_2 = obj->search(word);\n */"
    }
  },
  "word-search-ii": {
    "approach": "Optimal Approach",
    "summary": "A separate DFS per word repeats work on shared prefixes. Building a trie of words lets the board search walk the tree and prune dead branches. From each cell we expand to neighbors whose edge exists in the trie. Reaching a word node records the answer and sets ref to -1 so it is not reported again.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0212.Word%20Search%20II/README_EN.md",
    "code": {
      "python": "class Trie:\n    def __init__(self):\n        self.children: list[Trie | None] = [None] * 26\n        self.ref: int = -1\n\n    def insert(self, w: str, ref: int):\n        node = self\n        for c in w:\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                node.children[idx] = Trie()\n            node = node.children[idx]\n        node.ref = ref\n\n\nclass Solution:\n    def findWords(self, board: list[list[str]], words: list[str]) -> list[str]:\n        def dfs(node: Trie, i: int, j: int):\n            idx = ord(board[i][j]) - ord('a')\n            if node.children[idx] is None:\n                return\n            node = node.children[idx]\n            if node.ref >= 0:\n                ans.append(words[node.ref])\n                node.ref = -1\n            c = board[i][j]\n            board[i][j] = '#'\n            for a, b in pairwise((-1, 0, 1, 0, -1)):\n                x, y = i + a, j + b\n                if 0 <= x < m and 0 <= y < n and board[x][y] != '#':\n                    dfs(node, x, y)\n            board[i][j] = c\n\n        tree = Trie()\n        for i, w in enumerate(words):\n            tree.insert(w, i)\n        m, n = len(board), len(board[0])\n        ans = []\n        for i in range(m):\n            for j in range(n):\n                dfs(tree, i, j)\n        return ans",
      "java": "class Trie {\n    Trie[] children = new Trie[26];\n    int ref = -1;\n\n    public void insert(String w, int ref) {\n        Trie node = this;\n        for (int i = 0; i < w.length(); ++i) {\n            int j = w.charAt(i) - 'a';\n            if (node.children[j] == null) {\n                node.children[j] = new Trie();\n            }\n            node = node.children[j];\n        }\n        node.ref = ref;\n    }\n}\n\nclass Solution {\n    private char[][] board;\n    private String[] words;\n    private List<String> ans = new ArrayList<>();\n\n    public List<String> findWords(char[][] board, String[] words) {\n        this.board = board;\n        this.words = words;\n        Trie tree = new Trie();\n        for (int i = 0; i < words.length; ++i) {\n            tree.insert(words[i], i);\n        }\n        int m = board.length, n = board[0].length;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                dfs(tree, i, j);\n            }\n        }\n        return ans;\n    }\n\n    private void dfs(Trie node, int i, int j) {\n        int idx = board[i][j] - 'a';\n        if (node.children[idx] == null) {\n            return;\n        }\n        node = node.children[idx];\n        if (node.ref != -1) {\n            ans.add(words[node.ref]);\n            node.ref = -1;\n        }\n        char c = board[i][j];\n        board[i][j] = '#';\n        int[] dirs = {-1, 0, 1, 0, -1};\n        for (int k = 0; k < 4; ++k) {\n            int x = i + dirs[k], y = j + dirs[k + 1];\n            if (x >= 0 && x < board.length && y >= 0 && y < board[0].length && board[x][y] != '#') {\n                dfs(node, x, y);\n            }\n        }\n        board[i][j] = c;\n    }\n}",
      "cpp": "class Trie {\npublic:\n    vector<Trie*> children;\n    int ref;\n\n    Trie()\n        : children(26, nullptr)\n        , ref(-1) {}\n\n    void insert(const string& w, int ref) {\n        Trie* node = this;\n        for (char c : w) {\n            c -= 'a';\n            if (!node->children[c]) {\n                node->children[c] = new Trie();\n            }\n            node = node->children[c];\n        }\n        node->ref = ref;\n    }\n};\n\nclass Solution {\npublic:\n    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {\n        Trie* tree = new Trie();\n        for (int i = 0; i < words.size(); ++i) {\n            tree->insert(words[i], i);\n        }\n        vector<string> ans;\n        int m = board.size(), n = board[0].size();\n\n        function<void(Trie*, int, int)> dfs = [&](Trie* node, int i, int j) {\n            int idx = board[i][j] - 'a';\n            if (!node->children[idx]) {\n                return;\n            }\n            node = node->children[idx];\n            if (node->ref != -1) {\n                ans.emplace_back(words[node->ref]);\n                node->ref = -1;\n            }\n            int dirs[5] = {-1, 0, 1, 0, -1};\n            char c = board[i][j];\n            board[i][j] = '#';\n            for (int k = 0; k < 4; ++k) {\n                int x = i + dirs[k], y = j + dirs[k + 1];\n                if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '#') {\n                    dfs(node, x, y);\n                }\n            }\n            board[i][j] = c;\n        };\n\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                dfs(tree, i, j);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "kth-largest-element-in-an-array": {
    "approach": "Quick Select",
    "summary": "Quick Select is an algorithm for finding the k^th largest or smallest element in an unsorted array. Its basic idea is to select a pivot element each time, dividing the array into two parts: one part contains elements smaller than the pivot, and the other part contains elements larger than the pivot.",
    "intuition": "Full sorting finds the k-th largest but orders every other position as well. Quickselect only needs the side that contains that rank. After partitioning around a pivot we recurse only into the interval that holds the target. The implementation converts “ k-th largest” into “ (n-k)-th smallest”.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0215.Kth%20Largest%20Element%20in%20an%20Array/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findKthLargest(self, nums: list[int], k: int) -> int:\n        def quick_sort(l: int, r: int) -> int:\n            if l == r:\n                return nums[l]\n            i, j = l - 1, r + 1\n            x = nums[(l + r) >> 1]\n            while i < j:\n                while 1:\n                    i += 1\n                    if nums[i] >= x:\n                        break\n                while 1:\n                    j -= 1\n                    if nums[j] <= x:\n                        break\n                if i < j:\n                    nums[i], nums[j] = nums[j], nums[i]\n            if j < k:\n                return quick_sort(j + 1, r)\n            return quick_sort(l, j)\n\n        n = len(nums)\n        k = n - k\n        return quick_sort(0, n - 1)",
      "java": "class Solution {\n    private int[] nums;\n    private int k;\n\n    public int findKthLargest(int[] nums, int k) {\n        this.nums = nums;\n        this.k = nums.length - k;\n        return quickSort(0, nums.length - 1);\n    }\n\n    private int quickSort(int l, int r) {\n        if (l == r) {\n            return nums[l];\n        }\n        int i = l - 1, j = r + 1;\n        int x = nums[(l + r) >>> 1];\n        while (i < j) {\n            while (nums[++i] < x) {\n            }\n            while (nums[--j] > x) {\n            }\n            if (i < j) {\n                int t = nums[i];\n                nums[i] = nums[j];\n                nums[j] = t;\n            }\n        }\n        if (j < k) {\n            return quickSort(j + 1, r);\n        }\n        return quickSort(l, j);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        int n = nums.size();\n        k = n - k;\n        auto quickSort = [&](auto&& quickSort, int l, int r) -> int {\n            if (l == r) {\n                return nums[l];\n            }\n            int i = l - 1, j = r + 1;\n            int x = nums[(l + r) >> 1];\n            while (i < j) {\n                while (nums[++i] < x) {\n                }\n                while (nums[--j] > x) {\n                }\n                if (i < j) {\n                    swap(nums[i], nums[j]);\n                }\n            }\n            if (j < k) {\n                return quickSort(quickSort, j + 1, r);\n            }\n            return quickSort(quickSort, l, j);\n        };\n        return quickSort(quickSort, 0, n - 1);\n    }\n};"
    }
  },
  "combination-sum-iii": {
    "approach": "Pruning + Backtracking (Two Approaches)",
    "summary": "We design a function dfs(i, s), which represents that we are currently enumerating the number i, and there are still numbers with a sum of s to be enumerated. The current search path is t, and the answer is ans.",
    "intuition": "We choose k numbers from 1 through 9 that sum to n. The universe is tiny, so we can enumerate. Decide include-or-skip in increasing order, and prune when the remaining sum, the count, or the next integer is invalid. dfs(i,s) considers integer i with remaining sum s: take it via dfs(i+1,s-i), or skip via dfs(i+1,s).",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README_EN.md",
    "code": {
      "python": "class Solution:\n    def combinationSum3(self, k: int, n: int) -> list[list[int]]:\n        def dfs(i: int, s: int):\n            if s == 0:\n                if len(t) == k:\n                    ans.append(t[:])\n                return\n            if i > 9 or i > s or len(t) >= k:\n                return\n            t.append(i)\n            dfs(i + 1, s - i)\n            t.pop()\n            dfs(i + 1, s)\n\n        ans = []\n        t = []\n        dfs(1, n)\n        return ans",
      "java": "class Solution {\n    private List<List<Integer>> ans = new ArrayList<>();\n    private List<Integer> t = new ArrayList<>();\n    private int k;\n\n    public List<List<Integer>> combinationSum3(int k, int n) {\n        this.k = k;\n        dfs(1, n);\n        return ans;\n    }\n\n    private void dfs(int i, int s) {\n        if (s == 0) {\n            if (t.size() == k) {\n                ans.add(new ArrayList<>(t));\n            }\n            return;\n        }\n        if (i > 9 || i > s || t.size() >= k) {\n            return;\n        }\n        t.add(i);\n        dfs(i + 1, s - i);\n        t.remove(t.size() - 1);\n        dfs(i + 1, s);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> combinationSum3(int k, int n) {\n        vector<vector<int>> ans;\n        vector<int> t;\n        function<void(int, int)> dfs = [&](int i, int s) {\n            if (s == 0) {\n                if (t.size() == k) {\n                    ans.emplace_back(t);\n                }\n                return;\n            }\n            if (i > 9 || i > s || t.size() >= k) {\n                return;\n            }\n            t.emplace_back(i);\n            dfs(i + 1, s - i);\n            t.pop_back();\n            dfs(i + 1, s);\n        };\n        dfs(1, n);\n        return ans;\n    }\n};"
    }
  },
  "contains-duplicate-ii": {
    "approach": "Hash Table",
    "summary": "We use a hash table d to store the recently traversed numbers and their corresponding indices. Traverse the array nums. For the current element nums[i], if it exists in the hash table and the difference between the indices is no more than k, return true. Otherwise, add the current element to the hash table. After traversing, return false.",
    "intuition": "We need equal values whose indices differ by at most k. Sorting would scramble indices. A hash map stores the last index of each value; on a repeat we only check the gap.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0219.Contains%20Duplicate%20II/README_EN.md",
    "code": {
      "python": "class Solution:\n    def containsNearbyDuplicate(self, nums: list[int], k: int) -> bool:\n        d = {}\n        for i, x in enumerate(nums):\n            if x in d and i - d[x] <= k:\n                return True\n            d[x] = i\n        return False",
      "java": "class Solution {\n    public boolean containsNearbyDuplicate(int[] nums, int k) {\n        Map<Integer, Integer> d = new HashMap<>();\n        for (int i = 0; i < nums.length; ++i) {\n            if (i - d.getOrDefault(nums[i], -1000000) <= k) {\n                return true;\n            }\n            d.put(nums[i], i);\n        }\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool containsNearbyDuplicate(vector<int>& nums, int k) {\n        unordered_map<int, int> d;\n        for (int i = 0; i < nums.size(); ++i) {\n            if (d.count(nums[i]) && i - d[nums[i]] <= k) {\n                return true;\n            }\n            d[nums[i]] = i;\n        }\n        return false;\n    }\n};"
    }
  },
  "maximal-square": {
    "approach": "Dynamic Programming",
    "summary": "We define dp[i + 1][j + 1] as the maximum square side length with the lower right corner at index (i, j). The answer is the maximum value among all dp[i + 1][j + 1]. The state transition equation is: dp[i + 1][j + 1] = begincases 0 & if matrix[i][j] = '0' \\\\ min(dp[i][j], dp[i][j + 1], dp[i + 1][j]) + 1 & if matrix[i][j] = '1' endcases",
    "intuition": "Checking a square above every bottom-right cell revisits many cells. The largest side ending at (i,j) is limited by the three sides ending at its left, upper, and upper-left neighbors. Let dp[i+1][j+1] be that side: 0 on a 0 cell, otherwise one plus the min of those three. The answer is the square of the largest side.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0221.Maximal%20Square/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maximalSquare(self, matrix: list[list[str]]) -> int:\n        m, n = len(matrix), len(matrix[0])\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        mx = 0\n        for i in range(m):\n            for j in range(n):\n                if matrix[i][j] == '1':\n                    dp[i + 1][j + 1] = min(dp[i][j + 1], dp[i + 1][j], dp[i][j]) + 1\n                    mx = max(mx, dp[i + 1][j + 1])\n        return mx * mx",
      "java": "class Solution {\n    public int maximalSquare(char[][] matrix) {\n        int m = matrix.length, n = matrix[0].length;\n        int[][] dp = new int[m + 1][n + 1];\n        int mx = 0;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (matrix[i][j] == '1') {\n                    dp[i + 1][j + 1] = Math.min(Math.min(dp[i][j + 1], dp[i + 1][j]), dp[i][j]) + 1;\n                    mx = Math.max(mx, dp[i + 1][j + 1]);\n                }\n            }\n        }\n        return mx * mx;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maximalSquare(vector<vector<char>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        int mx = 0;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (matrix[i][j] == '1') {\n                    dp[i + 1][j + 1] = min(min(dp[i][j + 1], dp[i + 1][j]), dp[i][j]) + 1;\n                    mx = max(mx, dp[i + 1][j + 1]);\n                }\n            }\n        }\n        return mx * mx;\n    }\n};"
    }
  },
  "count-complete-tree-nodes": {
    "approach": "Recursion",
    "summary": "We recursively traverse the entire tree and count the number of nodes.",
    "intuition": "A complete tree can still be counted by ordinary recursion: the size is 1 plus the sizes of the two subtrees, visiting every node once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0222.Count%20Complete%20Tree%20Nodes/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def countNodes(self, root: Optional[TreeNode]) -> int:\n        if root is None:\n            return 0\n        return 1 + self.countNodes(root.left) + self.countNodes(root.right)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int countNodes(TreeNode root) {\n        if (root == null) {\n            return 0;\n        }\n        return 1 + countNodes(root.left) + countNodes(root.right);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int countNodes(TreeNode* root) {\n        if (!root) {\n            return 0;\n        }\n        return 1 + countNodes(root->left) + countNodes(root->right);\n    }\n};"
    }
  },
  "basic-calculator": {
    "approach": "Stack",
    "summary": "We use a stack stk to save the current calculation result and operator, a variable sign to save the current sign, and a variable ans to save the final calculation result. Next, we traverse each character of the string s: - If the current character is a number, we use a loop to read the following consecutive numbers, and then add or…",
    "intuition": "Plus, minus, and parentheses prevent a single left-to-right sum. A parenthesized fragment is its own accumulation, so the outer total and sign must be saved on entry. A stack stores ans and sign at ( and resets them; at ) we pop and add the inner result times the outer sign. Digits join ans with the current sign.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0224.Basic%20Calculator/README_EN.md",
    "code": {
      "python": "class Solution:\n    def calculate(self, s: str) -> int:\n        stk = []\n        ans, sign = 0, 1\n        i, n = 0, len(s)\n        while i < n:\n            if s[i].isdigit():\n                x = 0\n                j = i\n                while j < n and s[j].isdigit():\n                    x = x * 10 + int(s[j])\n                    j += 1\n                ans += sign * x\n                i = j - 1\n            elif s[i] == \"+\":\n                sign = 1\n            elif s[i] == \"-\":\n                sign = -1\n            elif s[i] == \"(\":\n                stk.append(ans)\n                stk.append(sign)\n                ans, sign = 0, 1\n            elif s[i] == \")\":\n                ans = stk.pop() * ans + stk.pop()\n            i += 1\n        return ans",
      "java": "class Solution {\n    public int calculate(String s) {\n        Deque<Integer> stk = new ArrayDeque<>();\n        int sign = 1;\n        int ans = 0;\n        int n = s.length();\n        for (int i = 0; i < n; ++i) {\n            char c = s.charAt(i);\n            if (Character.isDigit(c)) {\n                int j = i;\n                int x = 0;\n                while (j < n && Character.isDigit(s.charAt(j))) {\n                    x = x * 10 + s.charAt(j) - '0';\n                    j++;\n                }\n                ans += sign * x;\n                i = j - 1;\n            } else if (c == '+') {\n                sign = 1;\n            } else if (c == '-') {\n                sign = -1;\n            } else if (c == '(') {\n                stk.push(ans);\n                stk.push(sign);\n                ans = 0;\n                sign = 1;\n            } else if (c == ')') {\n                ans = stk.pop() * ans + stk.pop();\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int calculate(string s) {\n        stack<int> stk;\n        int ans = 0, sign = 1;\n        int n = s.size();\n        for (int i = 0; i < n; ++i) {\n            if (isdigit(s[i])) {\n                int x = 0;\n                int j = i;\n                while (j < n && isdigit(s[j])) {\n                    x = x * 10 + (s[j] - '0');\n                    ++j;\n                }\n                ans += sign * x;\n                i = j - 1;\n            } else if (s[i] == '+') {\n                sign = 1;\n            } else if (s[i] == '-') {\n                sign = -1;\n            } else if (s[i] == '(') {\n                stk.push(ans);\n                stk.push(sign);\n                ans = 0;\n                sign = 1;\n            } else if (s[i] == ')') {\n                ans *= stk.top();\n                stk.pop();\n                ans += stk.top();\n                stk.pop();\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "invert-binary-tree": {
    "approach": "Recursion",
    "summary": "First, we check if root is null. If it is, we return null. Then, we recursively invert the left and right subtrees, set the inverted right subtree as the new left subtree, and set the inverted left subtree as the new right subtree. Finally, we return root.",
    "intuition": "Inverting a tree means swapping every node’s children and doing the same in both subtrees. One recursive walk is enough. Invert the two subtrees first, then swap the child pointers.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0226.Invert%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:\n        if root is None:\n            return None\n        l, r = self.invertTree(root.left), self.invertTree(root.right)\n        root.left, root.right = r, l\n        return root",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        if (root == null) {\n            return null;\n        }\n        TreeNode l = invertTree(root.left);\n        TreeNode r = invertTree(root.right);\n        root.left = r;\n        root.right = l;\n        return root;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        if (!root) {\n            return root;\n        }\n        TreeNode* l = invertTree(root->left);\n        TreeNode* r = invertTree(root->right);\n        root->left = r;\n        root->right = l;\n        return root;\n    }\n};"
    }
  },
  "summary-ranges": {
    "approach": "Two Pointers",
    "summary": "We can use two pointers i and j to find the left and right endpoints of each interval. Traverse the array, when j + 1 < n and nums[j + 1] = nums[j] + 1, move j to the right, otherwise the interval [i, j] has been found, add it to the answer, then move i to the position of j + 1, and continue to find the next interval.",
    "intuition": "The array is sorted and unique, so a range is a maximal run of neighbors that differ by 1. One scan can cut the runs. Pointers i,j mark a segment until nums[j+1]≠ nums[j]+1, then format a singleton or a→b.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0228.Summary%20Ranges/README_EN.md",
    "code": {
      "python": "class Solution:\n    def summaryRanges(self, nums: list[int]) -> list[str]:\n        def f(i: int, j: int) -> str:\n            return str(nums[i]) if i == j else f'{nums[i]}->{nums[j]}'\n\n        i = 0\n        n = len(nums)\n        ans = []\n        while i < n:\n            j = i\n            while j + 1 < n and nums[j + 1] == nums[j] + 1:\n                j += 1\n            ans.append(f(i, j))\n            i = j + 1\n        return ans",
      "java": "class Solution {\n    public List<String> summaryRanges(int[] nums) {\n        List<String> ans = new ArrayList<>();\n        for (int i = 0, j, n = nums.length; i < n; i = j + 1) {\n            j = i;\n            while (j + 1 < n && nums[j + 1] == nums[j] + 1) {\n                ++j;\n            }\n            ans.add(f(nums, i, j));\n        }\n        return ans;\n    }\n\n    private String f(int[] nums, int i, int j) {\n        return i == j ? nums[i] + \"\" : String.format(\"%d->%d\", nums[i], nums[j]);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<string> summaryRanges(vector<int>& nums) {\n        vector<string> ans;\n        auto f = [&](int i, int j) {\n            return i == j ? to_string(nums[i]) : to_string(nums[i]) + \"->\" + to_string(nums[j]);\n        };\n        for (int i = 0, j, n = nums.size(); i < n; i = j + 1) {\n            j = i;\n            while (j + 1 < n && nums[j + 1] == nums[j] + 1) {\n                ++j;\n            }\n            ans.emplace_back(f(i, j));\n        }\n        return ans;\n    }\n};"
    }
  },
  "kth-smallest-element-in-a-bst": {
    "approach": "Optimal Approach",
    "summary": "Inorder on a BST is sorted order. We only need the k-th visited node, not the full list. An explicit stack walks left, and each pop decrements k; when k hits 0 we have the answer.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0230.Kth%20Smallest%20Element%20in%20a%20BST/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:\n        stk = []\n        while root or stk:\n            if root:\n                stk.append(root)\n                root = root.left\n            else:\n                root = stk.pop()\n                k -= 1\n                if k == 0:\n                    return root.val\n                root = root.right",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> stk = new ArrayDeque<>();\n        while (root != null || !stk.isEmpty()) {\n            if (root != null) {\n                stk.push(root);\n                root = root.left;\n            } else {\n                root = stk.pop();\n                if (--k == 0) {\n                    return root.val;\n                }\n                root = root.right;\n            }\n        }\n        return 0;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        stack<TreeNode*> stk;\n        while (root || !stk.empty()) {\n            if (root) {\n                stk.push(root);\n                root = root->left;\n            } else {\n                root = stk.top();\n                stk.pop();\n                if (--k == 0) return root->val;\n                root = root->right;\n            }\n        }\n        return 0;\n    }\n};"
    }
  },
  "lowest-common-ancestor-of-a-binary-tree": {
    "approach": "Recursion",
    "summary": "We recursively traverse the binary tree: If the current node is null or equals to p or q, then we return the current node; Otherwise, we recursively traverse the left and right subtrees, and record the returned results as left and right.",
    "intuition": "A general binary tree has no key order, so we cannot walk by value. The LCA is the deepest node that covers both p and q. A postorder recursion returns a found node from a subtree. If both sides are non-empty the current root is the LCA; otherwise we pass up the non-empty side.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0236.Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, x):\n#         self.val = x\n#         self.left = None\n#         self.right = None\n\n\nclass Solution:\n    def lowestCommonAncestor(\n        self, root: \"TreeNode\", p: \"TreeNode\", q: \"TreeNode\"\n    ) -> \"TreeNode\":\n        if root in (None, p, q):\n            return root\n        left = self.lowestCommonAncestor(root.left, p, q)\n        right = self.lowestCommonAncestor(root.right, p, q)\n        return root if left and right else (left or right)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode(int x) { val = x; }\n * }\n */\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) {\n            return root;\n        }\n        var left = lowestCommonAncestor(root.left, p, q);\n        var right = lowestCommonAncestor(root.right, p, q);\n        if (left != null && right != null) {\n            return root;\n        }\n        return left == null ? right : left;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        if (root == nullptr || root == p || root == q) {\n            return root;\n        }\n        auto left = lowestCommonAncestor(root->left, p, q);\n        auto right = lowestCommonAncestor(root->right, p, q);\n        if (left && right) {\n            return root;\n        }\n        return left ? left : right;\n    }\n};"
    }
  },
  "product-of-array-except-self": {
    "approach": "Two Passes",
    "summary": "We define two variables left and right to represent the product of all elements to the left and right of the current element, respectively. Initially, left = 1 and right = 1. We define an answer array ans of length n. First, we traverse the array from left to right.",
    "intuition": "The product except nums[i] is the left product times the right product. Two extra arrays for prefixes and suffixes use more than constant space. Write prefix products into the answer left to right, then multiply a running suffix from the right, using only the output array.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0238.Product%20of%20Array%20Except%20Self/README_EN.md",
    "code": {
      "python": "class Solution:\n    def productExceptSelf(self, nums: list[int]) -> list[int]:\n        n = len(nums)\n        ans = [0] * n\n        left = right = 1\n        for i, x in enumerate(nums):\n            ans[i] = left\n            left *= x\n        for i in range(n - 1, -1, -1):\n            ans[i] *= right\n            right *= nums[i]\n        return ans",
      "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        for (int i = 0, left = 1; i < n; ++i) {\n            ans[i] = left;\n            left *= nums[i];\n        }\n        for (int i = n - 1, right = 1; i >= 0; --i) {\n            ans[i] *= right;\n            right *= nums[i];\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> ans(n);\n        for (int i = 0, left = 1; i < n; ++i) {\n            ans[i] = left;\n            left *= nums[i];\n        }\n        for (int i = n - 1, right = 1; ~i; --i) {\n            ans[i] *= right;\n            right *= nums[i];\n        }\n        return ans;\n    }\n};"
    }
  },
  "valid-anagram": {
    "approach": "Counting",
    "summary": "We first determine whether the length of the two strings is equal. If they are not equal, the characters in the two strings must be different, so return `false`. Otherwise, we use a hash table or an array of length 26 to record the number of times each character appears in the string s, and then traverse the other string t.",
    "intuition": "Anagrams have identical character counts. Unequal lengths fail immediately. Count s, then decrement while scanning t; a negative count means they differ.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(C)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0242.Valid%20Anagram/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        if len(s) != len(t):\n            return False\n        cnt = Counter(s)\n        for c in t:\n            cnt[c] -= 1\n            if cnt[c] < 0:\n                return False\n        return True",
      "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) {\n            return false;\n        }\n        int[] cnt = new int[26];\n        for (int i = 0; i < s.length(); ++i) {\n            ++cnt[s.charAt(i) - 'a'];\n            --cnt[t.charAt(i) - 'a'];\n        }\n        for (int i = 0; i < 26; ++i) {\n            if (cnt[i] != 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        if (s.size() != t.size()) {\n            return false;\n        }\n        vector<int> cnt(26);\n        for (int i = 0; i < s.size(); ++i) {\n            ++cnt[s[i] - 'a'];\n            --cnt[t[i] - 'a'];\n        }\n        return all_of(cnt.begin(), cnt.end(), [](int x) { return x == 0; });\n    }\n};"
    }
  },
  "h-index": {
    "approach": "Sorting",
    "summary": "We can sort the array citations in descending order. Then we enumerate the value h from large to small, if there is an h value satisfying citations[h-1] ≥ h, it means that there are at least h papers that have been cited at least h times, just return h directly.",
    "intuition": "The h-index is the largest h such that at least h papers have ≥ h citations. After sorting descending, citations[h-1]≥ h is the test; search h from large to small.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0274.H-Index/README_EN.md",
    "code": {
      "python": "class Solution:\n    def hIndex(self, citations: list[int]) -> int:\n        citations.sort(reverse=True)\n        for h in range(len(citations), 0, -1):\n            if citations[h - 1] >= h:\n                return h\n        return 0",
      "java": "class Solution {\n    public int hIndex(int[] citations) {\n        Arrays.sort(citations);\n        int n = citations.length;\n        for (int h = n; h > 0; --h) {\n            if (citations[n - h] >= h) {\n                return h;\n            }\n        }\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int hIndex(vector<int>& citations) {\n        sort(citations.rbegin(), citations.rend());\n        for (int h = citations.size(); h; --h) {\n            if (citations[h - 1] >= h) {\n                return h;\n            }\n        }\n        return 0;\n    }\n};"
    }
  },
  "move-zeroes": {
    "approach": "Two Pointers",
    "summary": "We use a pointer k to record the current position to insert, initially k = 0. Then we iterate through the array nums, and each time we encounter a non-zero number, we swap it with nums[k] and increment k by 1.",
    "intuition": "Zeros must go to the end while nonzeros keep their order. Let k be the next slot for a nonzero. Each nonzero is swapped with nums[k] and k advances, so the prefix of length k is the original nonzero sequence.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0283.Move%20Zeroes/README_EN.md",
    "code": {
      "python": "class Solution:\n    def moveZeroes(self, nums: list[int]) -> None:\n        k = 0\n        for i, x in enumerate(nums):\n            if x:\n                nums[k], nums[i] = nums[i], nums[k]\n                k += 1",
      "java": "class Solution {\n    public void moveZeroes(int[] nums) {\n        int k = 0, n = nums.length;\n        for (int i = 0; i < n; ++i) {\n            if (nums[i] != 0) {\n                int t = nums[i];\n                nums[i] = nums[k];\n                nums[k++] = t;\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int k = 0, n = nums.size();\n        for (int i = 0; i < n; ++i) {\n            if (nums[i]) {\n                swap(nums[i], nums[k++]);\n            }\n        }\n    }\n};"
    }
  },
  "game-of-life": {
    "approach": "In-place marking",
    "summary": "Let's define two new states. State 2 indicates that the living cell becomes dead in the next state, and state -1 indicates that the dead cell becomes alive in the next state. Therefore, for the current grid we are traversing, if the grid is greater than 0, it means that the current grid is a living cell, otherwise it is a dead cell.",
    "intuition": "The next state depends on the current eight neighbors; writing immediately would spoil cells not yet processed. Use sentinels: live-to-dead as 2, dead-to-live as -1, and treat positives as live when counting. A second pass maps 2 to 0 and -1 to 1, all in place.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0289.Game%20of%20Life/README_EN.md",
    "code": {
      "python": "class Solution:\n    def gameOfLife(self, board: list[list[int]]) -> None:\n        m, n = len(board), len(board[0])\n        for i in range(m):\n            for j in range(n):\n                live = -board[i][j]\n                for x in range(i - 1, i + 2):\n                    for y in range(j - 1, j + 2):\n                        if 0 <= x < m and 0 <= y < n and board[x][y] > 0:\n                            live += 1\n                if board[i][j] and (live < 2 or live > 3):\n                    board[i][j] = 2\n                if board[i][j] == 0 and live == 3:\n                    board[i][j] = -1\n        for i in range(m):\n            for j in range(n):\n                if board[i][j] == 2:\n                    board[i][j] = 0\n                elif board[i][j] == -1:\n                    board[i][j] = 1",
      "java": "class Solution {\n    public void gameOfLife(int[][] board) {\n        int m = board.length, n = board[0].length;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                int live = -board[i][j];\n                for (int x = i - 1; x <= i + 1; ++x) {\n                    for (int y = j - 1; y <= j + 1; ++y) {\n                        if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] > 0) {\n                            ++live;\n                        }\n                    }\n                }\n                if (board[i][j] == 1 && (live < 2 || live > 3)) {\n                    board[i][j] = 2;\n                }\n                if (board[i][j] == 0 && live == 3) {\n                    board[i][j] = -1;\n                }\n            }\n        }\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (board[i][j] == 2) {\n                    board[i][j] = 0;\n                } else if (board[i][j] == -1) {\n                    board[i][j] = 1;\n                }\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    void gameOfLife(vector<vector<int>>& board) {\n        int m = board.size(), n = board[0].size();\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                int live = -board[i][j];\n                for (int x = i - 1; x <= i + 1; ++x) {\n                    for (int y = j - 1; y <= j + 1; ++y) {\n                        if (x >= 0 && x < m && y >= 0 && y < n && board[x][y] > 0) {\n                            ++live;\n                        }\n                    }\n                }\n                if (board[i][j] == 1 && (live < 2 || live > 3)) {\n                    board[i][j] = 2;\n                }\n                if (board[i][j] == 0 && live == 3) {\n                    board[i][j] = -1;\n                }\n            }\n        }\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (board[i][j] == 2) {\n                    board[i][j] = 0;\n                } else if (board[i][j] == -1) {\n                    board[i][j] = 1;\n                }\n            }\n        }\n    }\n};"
    }
  },
  "word-pattern": {
    "approach": "Hash Table",
    "summary": "First, we split the string s into a word array ws with spaces. If the length of pattern and ws is not equal, return `false` directly. Otherwise, we use two hash tables d_1 and d_2 to record the correspondence between each character and word in pattern and ws. Then, we traverse pattern and ws.",
    "intuition": "The pattern and the words must be bijections; unequal lengths fail. As with isomorphic strings, two maps record char-to-word and word-to-char. A conflict with an existing mapping fails.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(m + n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0290.Word%20Pattern/README_EN.md",
    "code": {
      "python": "class Solution:\n    def wordPattern(self, pattern: str, s: str) -> bool:\n        ws = s.split()\n        if len(pattern) != len(ws):\n            return False\n        d1 = {}\n        d2 = {}\n        for a, b in zip(pattern, ws):\n            if (a in d1 and d1[a] != b) or (b in d2 and d2[b] != a):\n                return False\n            d1[a] = b\n            d2[b] = a\n        return True",
      "java": "class Solution {\n    public boolean wordPattern(String pattern, String s) {\n        String[] ws = s.split(\" \");\n        if (pattern.length() != ws.length) {\n            return false;\n        }\n        Map<Character, String> d1 = new HashMap<>();\n        Map<String, Character> d2 = new HashMap<>();\n        for (int i = 0; i < ws.length; ++i) {\n            char a = pattern.charAt(i);\n            String b = ws[i];\n            if (!d1.getOrDefault(a, b).equals(b) || d2.getOrDefault(b, a) != a) {\n                return false;\n            }\n            d1.put(a, b);\n            d2.put(b, a);\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool wordPattern(string pattern, string s) {\n        istringstream is(s);\n        vector<string> ws;\n        while (is >> s) {\n            ws.push_back(s);\n        }\n        if (pattern.size() != ws.size()) {\n            return false;\n        }\n        unordered_map<char, string> d1;\n        unordered_map<string, char> d2;\n        for (int i = 0; i < ws.size(); ++i) {\n            char a = pattern[i];\n            string b = ws[i];\n            if ((d1.count(a) && d1[a] != b) || (d2.count(b) && d2[b] != a)) {\n                return false;\n            }\n            d1[a] = b;\n            d2[b] = a;\n        }\n        return true;\n    }\n};"
    }
  },
  "find-median-from-data-stream": {
    "approach": "Min Heap and Max Heap (Priority Queue)",
    "summary": "We can use two heaps to maintain all the elements, a min heap minQ and a max heap maxQ, where the min heap minQ stores the larger half, and the max heap maxQ stores the smaller half. When calling the addNum method, we first add the element to the max heap maxQ, then pop the top element of maxQ and add it to the min heap minQ.",
    "intuition": "Sorting after every insertion is too slow for a running median. A max-heap holds the lower half and a min-heap the upper half; the tops form the median. A new value goes into the max-heap then is moved to the min-heap, keeping the min-heap at most one larger. Even counts average the two tops;",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0295.Find%20Median%20from%20Data%20Stream/README_EN.md",
    "code": {
      "python": "class MedianFinder:\n\n    def __init__(self):\n        self.minq = []\n        self.maxq = []\n\n    def addNum(self, num: int) -> None:\n        heappush(self.minq, -heappushpop(self.maxq, -num))\n        if len(self.minq) - len(self.maxq) > 1:\n            heappush(self.maxq, -heappop(self.minq))\n\n    def findMedian(self) -> float:\n        if len(self.minq) == len(self.maxq):\n            return (self.minq[0] - self.maxq[0]) / 2\n        return self.minq[0]\n\n\n# Your MedianFinder object will be instantiated and called as such:\n# obj = MedianFinder()\n# obj.addNum(num)\n# param_2 = obj.findMedian()",
      "java": "class MedianFinder {\n    private PriorityQueue<Integer> minQ = new PriorityQueue<>();\n    private PriorityQueue<Integer> maxQ = new PriorityQueue<>(Collections.reverseOrder());\n\n    public MedianFinder() {\n    }\n\n    public void addNum(int num) {\n        maxQ.offer(num);\n        minQ.offer(maxQ.poll());\n        if (minQ.size() - maxQ.size() > 1) {\n            maxQ.offer(minQ.poll());\n        }\n    }\n\n    public double findMedian() {\n        return minQ.size() == maxQ.size() ? (minQ.peek() + maxQ.peek()) / 2.0 : minQ.peek();\n    }\n}\n\n/**\n * Your MedianFinder object will be instantiated and called as such:\n * MedianFinder obj = new MedianFinder();\n * obj.addNum(num);\n * double param_2 = obj.findMedian();\n */",
      "cpp": "class MedianFinder {\npublic:\n    MedianFinder() {\n    }\n\n    void addNum(int num) {\n        maxQ.push(num);\n        minQ.push(maxQ.top());\n        maxQ.pop();\n\n        if (minQ.size() > maxQ.size() + 1) {\n            maxQ.push(minQ.top());\n            minQ.pop();\n        }\n    }\n\n    double findMedian() {\n        return minQ.size() == maxQ.size() ? (minQ.top() + maxQ.top()) / 2.0 : minQ.top();\n    }\n\nprivate:\n    priority_queue<int> maxQ;\n    priority_queue<int, vector<int>, greater<int>> minQ;\n};\n\n/**\n * Your MedianFinder object will be instantiated and called as such:\n * MedianFinder* obj = new MedianFinder();\n * obj->addNum(num);\n * double param_2 = obj->findMedian();\n */"
    }
  },
  "longest-increasing-subsequence": {
    "approach": "Optimal Approach",
    "summary": "A subsequence must keep relative order and increase strictly. Enumerating all subsequences explodes with n; n ≤ 2500 still allows an O(n^2) transfer by ending index. The LIS ending at nums[i] depends only on smaller values to its left. Define f[i] as that length, and for each j < i with nums[j] < nums[i] take max(f[j]+1).",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0300.Longest%20Increasing%20Subsequence/README_EN.md",
    "code": {
      "python": "class Solution:\n    def lengthOfLIS(self, nums: list[int]) -> int:\n        n = len(nums)\n        f = [1] * n\n        for i in range(1, n):\n            for j in range(i):\n                if nums[j] < nums[i]:\n                    f[i] = max(f[i], f[j] + 1)\n        return max(f)",
      "java": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        int n = nums.length;\n        int[] f = new int[n];\n        Arrays.fill(f, 1);\n        int ans = 1;\n        for (int i = 1; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (nums[j] < nums[i]) {\n                    f[i] = Math.max(f[i], f[j] + 1);\n                }\n            }\n            ans = Math.max(ans, f[i]);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> f(n, 1);\n        for (int i = 1; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (nums[j] < nums[i]) {\n                    f[i] = max(f[i], f[j] + 1);\n                }\n            }\n        }\n        return *max_element(f.begin(), f.end());\n    }\n};"
    }
  },
  "coin-change": {
    "approach": "Dynamic Programming (Complete Knapsack)",
    "summary": "We define f[i][j] as the minimum number of coins needed to make up the amount j using the first i types of coins. Initially, f[0][0] = 0, and the values of other positions are all positive infinity.",
    "intuition": "Each coin may be used any number of times; we want the fewest coins summing to amount. This is unbounded knapsack. A raw DFS repeats sub-amounts. Let f[i][j] be the fewest coins using the first i types to make j. Skip type i via f[i-1][j]; if j≥ x, take f[i][j-x]+1. f[0][0]=0, the rest are ∞; return -1 if impossible.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0322.Coin%20Change/README_EN.md",
    "code": {
      "python": "class Solution:\n    def coinChange(self, coins: list[int], amount: int) -> int:\n        m, n = len(coins), amount\n        f = [[inf] * (n + 1) for _ in range(m + 1)]\n        f[0][0] = 0\n        for i, x in enumerate(coins, 1):\n            for j in range(n + 1):\n                f[i][j] = f[i - 1][j]\n                if j >= x:\n                    f[i][j] = min(f[i][j], f[i][j - x] + 1)\n        return -1 if f[m][n] >= inf else f[m][n]",
      "java": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        final int inf = 1 << 30;\n        int m = coins.length;\n        int n = amount;\n        int[][] f = new int[m + 1][n + 1];\n        for (var g : f) {\n            Arrays.fill(g, inf);\n        }\n        f[0][0] = 0;\n        for (int i = 1; i <= m; ++i) {\n            for (int j = 0; j <= n; ++j) {\n                f[i][j] = f[i - 1][j];\n                if (j >= coins[i - 1]) {\n                    f[i][j] = Math.min(f[i][j], f[i][j - coins[i - 1]] + 1);\n                }\n            }\n        }\n        return f[m][n] >= inf ? -1 : f[m][n];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        int m = coins.size(), n = amount;\n        int f[m + 1][n + 1];\n        memset(f, 0x3f, sizeof(f));\n        f[0][0] = 0;\n        for (int i = 1; i <= m; ++i) {\n            for (int j = 0; j <= n; ++j) {\n                f[i][j] = f[i - 1][j];\n                if (j >= coins[i - 1]) {\n                    f[i][j] = min(f[i][j], f[i][j - coins[i - 1]] + 1);\n                }\n            }\n        }\n        return f[m][n] > n ? -1 : f[m][n];\n    }\n};"
    }
  },
  "odd-even-linked-list": {
    "approach": "Single Pass",
    "summary": "We can use two pointers a and b to represent the tail nodes of the odd and even nodes respectively. Initially, pointer a points to the head node head of the list, and pointer b points to the second node head.next of the list.",
    "intuition": "Keep odd-positioned nodes before even-positioned ones, preserving order. An extra list is easy; O(1) space is required. Let a and b trail the odd and even chains, and c remember the even head. Repeatedly splice b.next after a, then the new successor after b, until the even chain ends. Set a.next=c.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0328.Odd%20Even%20Linked%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        if head is None:\n            return None\n        a = head\n        b = c = head.next\n        while b and b.next:\n            a.next = b.next\n            a = a.next\n            b.next = a.next\n            b = b.next\n        a.next = c\n        return head",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode oddEvenList(ListNode head) {\n        if (head == null) {\n            return null;\n        }\n        ListNode a = head;\n        ListNode b = head.next, c = b;\n        while (b != null && b.next != null) {\n            a.next = b.next;\n            a = a.next;\n            b.next = a.next;\n            b = b.next;\n        }\n        a.next = c;\n        return head;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* oddEvenList(ListNode* head) {\n        if (!head) {\n            return nullptr;\n        }\n        ListNode* a = head;\n        ListNode *b = head->next, *c = b;\n        while (b && b->next) {\n            a->next = b->next;\n            a = a->next;\n            b->next = a->next;\n            b = b->next;\n        }\n        a->next = c;\n        return head;\n    }\n};"
    }
  },
  "increasing-triplet-subsequence": {
    "approach": "Optimal Approach",
    "summary": "Decide whether an increasing triplet of indices exists. Trying every middle index is O(n^2). We only need a smaller left value and a candidate second value. Keep mi<mid. A value above mid finishes the triplet; otherwise update mi if it is no larger, else update mid.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0334.Increasing%20Triplet%20Subsequence/README_EN.md",
    "code": {
      "python": "class Solution:\n    def increasingTriplet(self, nums: list[int]) -> bool:\n        mi, mid = inf, inf\n        for num in nums:\n            if num > mid:\n                return True\n            if num <= mi:\n                mi = num\n            else:\n                mid = num\n        return False",
      "java": "class Solution {\n    public boolean increasingTriplet(int[] nums) {\n        int min = Integer.MAX_VALUE, mid = Integer.MAX_VALUE;\n        for (int num : nums) {\n            if (num > mid) {\n                return true;\n            }\n            if (num <= min) {\n                min = num;\n            } else {\n                mid = num;\n            }\n        }\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool increasingTriplet(vector<int>& nums) {\n        int mi = INT_MAX, mid = INT_MAX;\n        for (int num : nums) {\n            if (num > mid) return true;\n            if (num <= mi)\n                mi = num;\n            else\n                mid = num;\n        }\n        return false;\n    }\n};"
    }
  },
  "counting-bits": {
    "approach": "Optimal Approach",
    "summary": "Count set bits of every integer in 0... n. Per-number bit scans cost O(log i). n≤ 10^5 still allows that, but we can do better later. Call `bit_count` (or repeated `lowbit`) on each i to fill the array.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0338.Counting%20Bits/README_EN.md",
    "code": {
      "python": "class Solution:\n    def countBits(self, n: int) -> list[int]:\n        return [i.bit_count() for i in range(n + 1)]",
      "java": "class Solution {\n    public int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 0; i <= n; ++i) {\n            ans[i] = Integer.bitCount(i);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> countBits(int n) {\n        vector<int> ans(n + 1);\n        for (int i = 0; i <= n; ++i) {\n            ans[i] = __builtin_popcount(i);\n        }\n        return ans;\n    }\n};"
    }
  },
  "reverse-vowels-of-a-string": {
    "approach": "Two Pointers",
    "summary": "We can use two pointers i and j, initially pointing to the start and end of the string respectively. In each loop, we check whether the character at i is a vowel. If it's not, we move i forward. Similarly, we check whether the character at j is a vowel. If it's not, we move j backward.",
    "intuition": "Reverse only vowels; consonants stay. Extracting vowels uses extra memory. The same two-pointer swap applies, but only on vowels. Skip non-vowels from both ends, swap while i<j, and shrink. A small vowel set handles case.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(|Sigma|)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0345.Reverse%20Vowels%20of%20a%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def reverseVowels(self, s: str) -> str:\n        vowels = \"aeiouAEIOU\"\n        i, j = 0, len(s) - 1\n        cs = list(s)\n        while i < j:\n            while i < j and cs[i] not in vowels:\n                i += 1\n            while i < j and cs[j] not in vowels:\n                j -= 1\n            if i < j:\n                cs[i], cs[j] = cs[j], cs[i]\n                i, j = i + 1, j - 1\n        return \"\".join(cs)",
      "java": "class Solution {\n    public String reverseVowels(String s) {\n        boolean[] vowels = new boolean[128];\n        for (char c : \"aeiouAEIOU\".toCharArray()) {\n            vowels[c] = true;\n        }\n        char[] cs = s.toCharArray();\n        int i = 0, j = cs.length - 1;\n        while (i < j) {\n            while (i < j && !vowels[cs[i]]) {\n                ++i;\n            }\n            while (i < j && !vowels[cs[j]]) {\n                --j;\n            }\n            if (i < j) {\n                char t = cs[i];\n                cs[i] = cs[j];\n                cs[j] = t;\n                ++i;\n                --j;\n            }\n        }\n        return String.valueOf(cs);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string reverseVowels(string s) {\n        bool vowels[128];\n        memset(vowels, false, sizeof(vowels));\n        for (char c : \"aeiouAEIOU\") {\n            vowels[c] = true;\n        }\n        int i = 0, j = s.size() - 1;\n        while (i < j) {\n            while (i < j && !vowels[s[i]]) {\n                ++i;\n            }\n            while (i < j && !vowels[s[j]]) {\n                --j;\n            }\n            if (i < j) {\n                swap(s[i++], s[j--]);\n            }\n        }\n        return s;\n    }\n};"
    }
  },
  "find-k-pairs-with-smallest-sums": {
    "approach": "Optimal Approach",
    "summary": "The k pairs of smallest sums from two sorted arrays. Sorting all pairs is O(mn log(mn)). For fixed i, increasing j increases the sum, so a heap pops the current minimum and only advances j. Push (nums1[i]+nums2[0], i, 0) for i<k. Each pop, if j+1 exists, pushes the next column of the same i. At most k pops.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0373.Find%20K%20Pairs%20with%20Smallest%20Sums/README_EN.md",
    "code": {
      "python": "class Solution:\n    def kSmallestPairs(\n        self, nums1: list[int], nums2: list[int], k: int\n    ) -> list[list[int]]:\n        q = [[u + nums2[0], i, 0] for i, u in enumerate(nums1[:k])]\n        heapify(q)\n        ans = []\n        while q and k > 0:\n            _, i, j = heappop(q)\n            ans.append([nums1[i], nums2[j]])\n            k -= 1\n            if j + 1 < len(nums2):\n                heappush(q, [nums1[i] + nums2[j + 1], i, j + 1])\n        return ans",
      "java": "class Solution {\n    public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {\n        PriorityQueue<int[]> q = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\n        for (int i = 0; i < Math.min(nums1.length, k); ++i) {\n            q.offer(new int[] {nums1[i] + nums2[0], i, 0});\n        }\n        List<List<Integer>> ans = new ArrayList<>();\n        while (!q.isEmpty() && k > 0) {\n            int[] e = q.poll();\n            ans.add(Arrays.asList(nums1[e[1]], nums2[e[2]]));\n            --k;\n            if (e[2] + 1 < nums2.length) {\n                q.offer(new int[] {nums1[e[1]] + nums2[e[2] + 1], e[1], e[2] + 1});\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> kSmallestPairs(vector<int>& nums1, vector<int>& nums2, int k) {\n        auto cmp = [&nums1, &nums2](const pair<int, int>& a, const pair<int, int>& b) {\n            return nums1[a.first] + nums2[a.second] > nums1[b.first] + nums2[b.second];\n        };\n\n        int m = nums1.size();\n        int n = nums2.size();\n        vector<vector<int>> ans;\n        priority_queue<pair<int, int>, vector<pair<int, int>>, decltype(cmp)> pq(cmp);\n        for (int i = 0; i < min(k, m); i++)\n            pq.emplace(i, 0);\n        while (k-- && !pq.empty()) {\n            auto [x, y] = pq.top();\n            pq.pop();\n            ans.emplace_back(initializer_list<int>{nums1[x], nums2[y]});\n            if (y + 1 < n)\n                pq.emplace(x, y + 1);\n        }\n\n        return ans;\n    }\n};"
    }
  },
  "guess-number-higher-or-lower": {
    "approach": "Binary Search",
    "summary": "We perform a binary search in the interval [1,..n], and find the first number that satisfies guess(x)≤ 0, which is the answer.",
    "intuition": "Guess a number in [1,n]; guess says higher or lower. Linear probes take n tries. The range is sorted, so binary search. Find the first x with guess(x)≤ 0. The code uses key -guess(x) and a single `bisect`.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0374.Guess%20Number%20Higher%20or%20Lower/README_EN.md",
    "code": {
      "python": "# The guess API is already defined for you.\n# @param num, your guess\n# @return -1 if num is higher than the picked number\n#          1 if num is lower than the picked number\n#          otherwise return 0\n# def guess(num: int) -> int:\n\n\nclass Solution:\n    def guessNumber(self, n: int) -> int:\n        return bisect.bisect(range(1, n + 1), 0, key=lambda x: -guess(x))",
      "java": "/**\n * Forward declaration of guess API.\n * @param  num   your guess\n * @return \t     -1 if num is lower than the guess number\n *\t\t\t      1 if num is higher than the guess number\n *               otherwise return 0\n * int guess(int num);\n */\n\npublic class Solution extends GuessGame {\n    public int guessNumber(int n) {\n        int left = 1, right = n;\n        while (left < right) {\n            int mid = (left + right) >>> 1;\n            if (guess(mid) <= 0) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return left;\n    }\n}",
      "cpp": "/**\n * Forward declaration of guess API.\n * @param  num   your guess\n * @return \t     -1 if num is lower than the guess number\n *\t\t\t      1 if num is higher than the guess number\n *               otherwise return 0\n * int guess(int num);\n */\n\nclass Solution {\npublic:\n    int guessNumber(int n) {\n        int left = 1, right = n;\n        while (left < right) {\n            int mid = left + ((right - left) >> 1);\n            if (guess(mid) <= 0) {\n                right = mid;\n            } else {\n                left = mid + 1;\n            }\n        }\n        return left;\n    }\n};"
    }
  },
  "insert-delete-getrandom-o1": {
    "approach": "Hash Table + Dynamic List",
    "summary": "We define a dynamic list q to store the elements in the set, and a hash table d to store the index of each element in q. When inserting an element, if the element already exists in the hash table d, return `false` directly;",
    "intuition": "A set with insert, delete, and uniform random, all O(1). A hash map alone has no index; an array alone deletes in O(n). The array holds values, the map holds indices. Insert appends; delete swaps with the last element, pops, and repairs that index. Random is `choice` on the array.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0380.Insert%20Delete%20GetRandom%20O(1)/README_EN.md",
    "code": {
      "python": "class RandomizedSet:\n    def __init__(self):\n        self.d = {}\n        self.q = []\n\n    def insert(self, val: int) -> bool:\n        if val in self.d:\n            return False\n        self.d[val] = len(self.q)\n        self.q.append(val)\n        return True\n\n    def remove(self, val: int) -> bool:\n        if val not in self.d:\n            return False\n        i = self.d[val]\n        self.d[self.q[-1]] = i\n        self.q[i] = self.q[-1]\n        self.q.pop()\n        self.d.pop(val)\n        return True\n\n    def getRandom(self) -> int:\n        return choice(self.q)\n\n\n# Your RandomizedSet object will be instantiated and called as such:\n# obj = RandomizedSet()\n# param_1 = obj.insert(val)\n# param_2 = obj.remove(val)\n# param_3 = obj.getRandom()",
      "java": "class RandomizedSet {\n    private Map<Integer, Integer> d = new HashMap<>();\n    private List<Integer> q = new ArrayList<>();\n    private Random rnd = new Random();\n\n    public RandomizedSet() {\n    }\n\n    public boolean insert(int val) {\n        if (d.containsKey(val)) {\n            return false;\n        }\n        d.put(val, q.size());\n        q.add(val);\n        return true;\n    }\n\n    public boolean remove(int val) {\n        if (!d.containsKey(val)) {\n            return false;\n        }\n        int i = d.get(val);\n        d.put(q.get(q.size() - 1), i);\n        q.set(i, q.get(q.size() - 1));\n        q.remove(q.size() - 1);\n        d.remove(val);\n        return true;\n    }\n\n    public int getRandom() {\n        return q.get(rnd.nextInt(q.size()));\n    }\n}\n\n/**\n * Your RandomizedSet object will be instantiated and called as such:\n * RandomizedSet obj = new RandomizedSet();\n * boolean param_1 = obj.insert(val);\n * boolean param_2 = obj.remove(val);\n * int param_3 = obj.getRandom();\n */",
      "cpp": "class RandomizedSet {\npublic:\n    RandomizedSet() {\n    }\n\n    bool insert(int val) {\n        if (d.count(val)) {\n            return false;\n        }\n        d[val] = q.size();\n        q.push_back(val);\n        return true;\n    }\n\n    bool remove(int val) {\n        if (!d.count(val)) {\n            return false;\n        }\n        int i = d[val];\n        d[q.back()] = i;\n        q[i] = q.back();\n        q.pop_back();\n        d.erase(val);\n        return true;\n    }\n\n    int getRandom() {\n        return q[rand() % q.size()];\n    }\n\nprivate:\n    unordered_map<int, int> d;\n    vector<int> q;\n};\n\n/**\n * Your RandomizedSet object will be instantiated and called as such:\n * RandomizedSet* obj = new RandomizedSet();\n * bool param_1 = obj->insert(val);\n * bool param_2 = obj->remove(val);\n * int param_3 = obj->getRandom();\n */"
    }
  },
  "ransom-note": {
    "approach": "Hash Table or Array",
    "summary": "We can use a hash table or an array cnt of length 26 to record the number of times each character appears in the string `magazine`. Then traverse the string `ransomNote`, for each character c in it, we decrease the number of c by 1 in cnt.",
    "intuition": "Can `ransomNote` be formed from `magazine` letters? A multiset inclusion. Count magazine frequencies, then decrement along the note; a negative count means shortage. The alphabet has size 26.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(C)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0383.Ransom%20Note/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canConstruct(self, ransomNote: str, magazine: str) -> bool:\n        cnt = Counter(magazine)\n        for c in ransomNote:\n            cnt[c] -= 1\n            if cnt[c] < 0:\n                return False\n        return True",
      "java": "class Solution {\n    public boolean canConstruct(String ransomNote, String magazine) {\n        int[] cnt = new int[26];\n        for (int i = 0; i < magazine.length(); ++i) {\n            ++cnt[magazine.charAt(i) - 'a'];\n        }\n        for (int i = 0; i < ransomNote.length(); ++i) {\n            if (--cnt[ransomNote.charAt(i) - 'a'] < 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canConstruct(string ransomNote, string magazine) {\n        int cnt[26]{};\n        for (char& c : magazine) {\n            ++cnt[c - 'a'];\n        }\n        for (char& c : ransomNote) {\n            if (--cnt[c - 'a'] < 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n};"
    }
  },
  "is-subsequence": {
    "approach": "Two Pointers",
    "summary": "We define two pointers i and j to point to the initial position of the string s and t respectively. Each time we compare the two characters pointed to by the two pointers, if they are the same, both pointers move right at the same time; if they are not the same, only j moves right.",
    "intuition": "Is s a subsequence of t? Each character of s needs a later match in t. Two pointers in one scan. i walks s, j walks t; on a match advance i. s is a subsequence iff i reaches the end.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0392.Is%20Subsequence/README_EN.md",
    "code": {
      "python": "class Solution:\n    def isSubsequence(self, s: str, t: str) -> bool:\n        i = j = 0\n        while i < len(s) and j < len(t):\n            if s[i] == t[j]:\n                i += 1\n            j += 1\n        return i == len(s)",
      "java": "class Solution {\n    public boolean isSubsequence(String s, String t) {\n        int m = s.length(), n = t.length();\n        int i = 0, j = 0;\n        while (i < m && j < n) {\n            if (s.charAt(i) == t.charAt(j)) {\n                ++i;\n            }\n            ++j;\n        }\n        return i == m;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isSubsequence(string s, string t) {\n        int m = s.size(), n = t.size();\n        int i = 0, j = 0;\n        for (; i < m && j < n; ++j) {\n            if (s[i] == t[j]) {\n                ++i;\n            }\n        }\n        return i == m;\n    }\n};"
    }
  },
  "decode-string": {
    "approach": "Optimal Approach",
    "summary": "Decode nested k[encoded] repeats. Recursion works; a stack can store the multiplier and the outer string together. Digits build `num`; `[` pushes the count and the current result; `]` pops and concatenates the repeated segment; letters append. The stack expands inside-out.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0394.Decode%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def decodeString(self, s: str) -> str:\n        s1, s2 = [], []\n        num, res = 0, ''\n        for c in s:\n            if c.isdigit():\n                num = num * 10 + int(c)\n            elif c == '[':\n                s1.append(num)\n                s2.append(res)\n                num, res = 0, ''\n            elif c == ']':\n                res = s2.pop() + res * s1.pop()\n            else:\n                res += c\n        return res",
      "java": "class Solution {\n    public String decodeString(String s) {\n        Deque<Integer> s1 = new ArrayDeque<>();\n        Deque<String> s2 = new ArrayDeque<>();\n        int num = 0;\n        String res = \"\";\n        for (char c : s.toCharArray()) {\n            if ('0' <= c && c <= '9') {\n                num = num * 10 + c - '0';\n            } else if (c == '[') {\n                s1.push(num);\n                s2.push(res);\n                num = 0;\n                res = \"\";\n            } else if (c == ']') {\n                StringBuilder t = new StringBuilder();\n                for (int i = 0, n = s1.pop(); i < n; ++i) {\n                    t.append(res);\n                }\n                res = s2.pop() + t.toString();\n            } else {\n                res += String.valueOf(c);\n            }\n        }\n        return res;\n    }\n}"
    }
  },
  "evaluate-division": {
    "approach": "Optimal Approach",
    "summary": "Given a/b values, answer other ratios. Graph search multiplies along a path; weighted union-find is lighter with many variables. w[x] is x relative to its root. `find` multiplies weights on compression. Union of a/b=v sets w[pa]=w[b]· v/w[a]. A query is -1 if the variables are missing or in different components, else w[c]/w[d].",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0399.Evaluate%20Division/README_EN.md",
    "code": {
      "python": "class Solution:\n    def calcEquation(\n        self, equations: list[list[str]], values: list[float], queries: list[list[str]]\n    ) -> list[float]:\n        def find(x):\n            if p[x] != x:\n                origin = p[x]\n                p[x] = find(p[x])\n                w[x] *= w[origin]\n            return p[x]\n\n        w = defaultdict(lambda: 1)\n        p = defaultdict()\n        for a, b in equations:\n            p[a], p[b] = a, b\n        for i, v in enumerate(values):\n            a, b = equations[i]\n            pa, pb = find(a), find(b)\n            if pa == pb:\n                continue\n            p[pa] = pb\n            w[pa] = w[b] * v / w[a]\n        return [\n            -1 if c not in p or d not in p or find(c) != find(d) else w[c] / w[d]\n            for c, d in queries\n        ]",
      "java": "class Solution {\n    private Map<String, String> p;\n    private Map<String, Double> w;\n\n    public double[] calcEquation(\n        List<List<String>> equations, double[] values, List<List<String>> queries) {\n        int n = equations.size();\n        p = new HashMap<>();\n        w = new HashMap<>();\n        for (List<String> e : equations) {\n            p.put(e.get(0), e.get(0));\n            p.put(e.get(1), e.get(1));\n            w.put(e.get(0), 1.0);\n            w.put(e.get(1), 1.0);\n        }\n        for (int i = 0; i < n; ++i) {\n            List<String> e = equations.get(i);\n            String a = e.get(0), b = e.get(1);\n            String pa = find(a), pb = find(b);\n            if (Objects.equals(pa, pb)) {\n                continue;\n            }\n            p.put(pa, pb);\n            w.put(pa, w.get(b) * values[i] / w.get(a));\n        }\n        int m = queries.size();\n        double[] ans = new double[m];\n        for (int i = 0; i < m; ++i) {\n            String c = queries.get(i).get(0), d = queries.get(i).get(1);\n            ans[i] = !p.containsKey(c) || !p.containsKey(d) || !Objects.equals(find(c), find(d))\n                ? -1.0\n                : w.get(c) / w.get(d);\n        }\n        return ans;\n    }\n\n    private String find(String x) {\n        if (!Objects.equals(p.get(x), x)) {\n            String origin = p.get(x);\n            p.put(x, find(p.get(x)));\n            w.put(x, w.get(x) * w.get(origin));\n        }\n        return p.get(x);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    unordered_map<string, string> p;\n    unordered_map<string, double> w;\n\n    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values, vector<vector<string>>& queries) {\n        int n = equations.size();\n        for (auto e : equations) {\n            p[e[0]] = e[0];\n            p[e[1]] = e[1];\n            w[e[0]] = 1.0;\n            w[e[1]] = 1.0;\n        }\n        for (int i = 0; i < n; ++i) {\n            vector<string> e = equations[i];\n            string a = e[0], b = e[1];\n            string pa = find(a), pb = find(b);\n            if (pa == pb) continue;\n            p[pa] = pb;\n            w[pa] = w[b] * values[i] / w[a];\n        }\n        int m = queries.size();\n        vector<double> ans(m);\n        for (int i = 0; i < m; ++i) {\n            string c = queries[i][0], d = queries[i][1];\n            ans[i] = p.find(c) == p.end() || p.find(d) == p.end() || find(c) != find(d) ? -1.0 : w[c] / w[d];\n        }\n        return ans;\n    }\n\n    string find(string x) {\n        if (p[x] != x) {\n            string origin = p[x];\n            p[x] = find(p[x]);\n            w[x] *= w[origin];\n        }\n        return p[x];\n    }\n};"
    }
  },
  "construct-quad-tree": {
    "approach": "Optimal Approach",
    "summary": "A quad tree stores a uniform block as a leaf and otherwise splits into four. Rescanning every sub-rectangle repeats work, yet n≤ 64 and a four-way split keep the total scan acceptable. DFS inspects whether the current rectangle contains both 0 and 1. One value yields a leaf; otherwise recurse on the four quadrants.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0427.Construct%20Quad%20Tree/README_EN.md",
    "code": {
      "python": "\"\"\"\n# Definition for a QuadTree node.\nclass Node:\n    def __init__(self, val, isLeaf, topLeft, topRight, bottomLeft, bottomRight):\n        self.val = val\n        self.isLeaf = isLeaf\n        self.topLeft = topLeft\n        self.topRight = topRight\n        self.bottomLeft = bottomLeft\n        self.bottomRight = bottomRight\n\"\"\"\n\n\nclass Solution:\n    def construct(self, grid: list[list[int]]) -> 'Node':\n        def dfs(a, b, c, d):\n            zero = one = 0\n            for i in range(a, c + 1):\n                for j in range(b, d + 1):\n                    if grid[i][j] == 0:\n                        zero = 1\n                    else:\n                        one = 1\n            isLeaf = zero + one == 1\n            val = isLeaf and one\n            if isLeaf:\n                return Node(grid[a][b], True)\n            topLeft = dfs(a, b, (a + c) // 2, (b + d) // 2)\n            topRight = dfs(a, (b + d) // 2 + 1, (a + c) // 2, d)\n            bottomLeft = dfs((a + c) // 2 + 1, b, c, (b + d) // 2)\n            bottomRight = dfs((a + c) // 2 + 1, (b + d) // 2 + 1, c, d)\n            return Node(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight)\n\n        return dfs(0, 0, len(grid) - 1, len(grid[0]) - 1)",
      "java": "/*\n// Definition for a QuadTree node.\nclass Node {\n    public boolean val;\n    public boolean isLeaf;\n    public Node topLeft;\n    public Node topRight;\n    public Node bottomLeft;\n    public Node bottomRight;\n\n\n    public Node() {\n        this.val = false;\n        this.isLeaf = false;\n        this.topLeft = null;\n        this.topRight = null;\n        this.bottomLeft = null;\n        this.bottomRight = null;\n    }\n\n    public Node(boolean val, boolean isLeaf) {\n        this.val = val;\n        this.isLeaf = isLeaf;\n        this.topLeft = null;\n        this.topRight = null;\n        this.bottomLeft = null;\n        this.bottomRight = null;\n    }\n\n    public Node(boolean val, boolean isLeaf, Node topLeft, Node topRight, Node bottomLeft, Node\nbottomRight) { this.val = val; this.isLeaf = isLeaf; this.topLeft = topLeft; this.topRight =\ntopRight; this.bottomLeft = bottomLeft; this.bottomRight = bottomRight;\n    }\n};\n*/\n\nclass Solution {\n    public Node construct(int[][] grid) {\n        return dfs(0, 0, grid.length - 1, grid[0].length - 1, grid);\n    }\n\n    private Node dfs(int a, int b, int c, int d, int[][] grid) {\n        int zero = 0, one = 0;\n        for (int i = a; i <= c; ++i) {\n            for (int j = b; j <= d; ++j) {\n                if (grid[i][j] == 0) {\n                    zero = 1;\n                } else {\n                    one = 1;\n                }\n            }\n        }\n        boolean isLeaf = zero + one == 1;\n        boolean val = isLeaf && one == 1;\n        Node node = new Node(val, isLeaf);\n        if (isLeaf) {\n            return node;\n        }\n        node.topLeft = dfs(a, b, (a + c) / 2, (b + d) / 2, grid);\n        node.topRight = dfs(a, (b + d) / 2 + 1, (a + c) / 2, d, grid);\n        node.bottomLeft = dfs((a + c) / 2 + 1, b, c, (b + d) / 2, grid);\n        node.bottomRight = dfs((a + c) / 2 + 1, (b + d) / 2 + 1, c, d, grid);\n        return node;\n    }\n}",
      "cpp": "/*\n// Definition for a QuadTree node.\nclass Node {\npublic:\n    bool val;\n    bool isLeaf;\n    Node* topLeft;\n    Node* topRight;\n    Node* bottomLeft;\n    Node* bottomRight;\n\n    Node() {\n        val = false;\n        isLeaf = false;\n        topLeft = NULL;\n        topRight = NULL;\n        bottomLeft = NULL;\n        bottomRight = NULL;\n    }\n\n    Node(bool _val, bool _isLeaf) {\n        val = _val;\n        isLeaf = _isLeaf;\n        topLeft = NULL;\n        topRight = NULL;\n        bottomLeft = NULL;\n        bottomRight = NULL;\n    }\n\n    Node(bool _val, bool _isLeaf, Node* _topLeft, Node* _topRight, Node* _bottomLeft, Node* _bottomRight) {\n        val = _val;\n        isLeaf = _isLeaf;\n        topLeft = _topLeft;\n        topRight = _topRight;\n        bottomLeft = _bottomLeft;\n        bottomRight = _bottomRight;\n    }\n};\n*/\n\nclass Solution {\npublic:\n    Node* construct(vector<vector<int>>& grid) {\n        return dfs(0, 0, grid.size() - 1, grid[0].size() - 1, grid);\n    }\n\n    Node* dfs(int a, int b, int c, int d, vector<vector<int>>& grid) {\n        int zero = 0, one = 0;\n        for (int i = a; i <= c; ++i) {\n            for (int j = b; j <= d; ++j) {\n                if (grid[i][j])\n                    one = 1;\n                else\n                    zero = 1;\n            }\n        }\n        bool isLeaf = zero + one == 1;\n        bool val = isLeaf && one;\n        Node* node = new Node(val, isLeaf);\n        if (isLeaf) return node;\n        node->topLeft = dfs(a, b, (a + c) / 2, (b + d) / 2, grid);\n        node->topRight = dfs(a, (b + d) / 2 + 1, (a + c) / 2, d, grid);\n        node->bottomLeft = dfs((a + c) / 2 + 1, b, c, (b + d) / 2, grid);\n        node->bottomRight = dfs((a + c) / 2 + 1, (b + d) / 2 + 1, c, d, grid);\n        return node;\n    }\n};"
    }
  },
  "minimum-genetic-mutation": {
    "approach": "BFS",
    "summary": "We define a queue `q` to store the current gene sequence and the number of changes, and a set `vis` to store the visited gene sequences. Initially, we add the starting gene sequence `start` to the queue `q` and the set `vis`. Then, we continuously take out a gene sequence from the queue `q`.",
    "intuition": "A mutation flips one character and must land in the bank; we want the fewest steps. That is unweighted shortest path, so depth-first search does not give the minimum. BFS from the start. Each step scans unused bank strings that differ in exactly one position. The first time the end gene is dequeued is the answer;",
    "timeComplexity": "O(C × nm)",
    "spaceComplexity": "O(nm)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0433.Minimum%20Genetic%20Mutation/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minMutation(self, startGene: str, endGene: str, bank: list[str]) -> int:\n        q = deque([(startGene, 0)])\n        vis = {startGene}\n        while q:\n            gene, depth = q.popleft()\n            if gene == endGene:\n                return depth\n            for nxt in bank:\n                diff = sum(a != b for a, b in zip(gene, nxt))\n                if diff == 1 and nxt not in vis:\n                    q.append((nxt, depth + 1))\n                    vis.add(nxt)\n        return -1",
      "java": "class Solution {\n    public int minMutation(String startGene, String endGene, String[] bank) {\n        Deque<String> q = new ArrayDeque<>();\n        q.offer(startGene);\n        Set<String> vis = new HashSet<>();\n        vis.add(startGene);\n        int depth = 0;\n        while (!q.isEmpty()) {\n            for (int m = q.size(); m > 0; --m) {\n                String gene = q.poll();\n                if (gene.equals(endGene)) {\n                    return depth;\n                }\n                for (String next : bank) {\n                    int c = 2;\n                    for (int k = 0; k < 8 && c > 0; ++k) {\n                        if (gene.charAt(k) != next.charAt(k)) {\n                            --c;\n                        }\n                    }\n                    if (c > 0 && !vis.contains(next)) {\n                        q.offer(next);\n                        vis.add(next);\n                    }\n                }\n            }\n            ++depth;\n        }\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minMutation(string startGene, string endGene, vector<string>& bank) {\n        queue<pair<string, int>> q{{{startGene, 0}}};\n        unordered_set<string> vis = {startGene};\n        while (!q.empty()) {\n            auto [gene, depth] = q.front();\n            q.pop();\n            if (gene == endGene) {\n                return depth;\n            }\n            for (const string& next : bank) {\n                int c = 2;\n                for (int k = 0; k < 8 && c; ++k) {\n                    c -= gene[k] != next[k];\n                }\n                if (c && !vis.contains(next)) {\n                    vis.insert(next);\n                    q.push({next, depth + 1});\n                }\n            }\n        }\n        return -1;\n    }\n};"
    }
  },
  "non-overlapping-intervals": {
    "approach": "Sorting + Greedy",
    "summary": "We first sort the intervals in ascending order by their right boundary. We use a variable pre to record the right boundary of the previous interval and a variable ans to record the number of intervals that need to be removed. Initially, ans = intervals.length. Then we iterate through the intervals.",
    "intuition": "Removing the fewest intervals so the rest are disjoint is the same as keeping the largest set of non-overlapping intervals. Subset search is too large. Sort by right endpoint and keep an interval when it starts at or after the last kept end.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0435.Non-overlapping%20Intervals/README_EN.md",
    "code": {
      "python": "class Solution:\n    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:\n        intervals.sort(key=lambda x: x[1])\n        ans = len(intervals)\n        pre = -inf\n        for l, r in intervals:\n            if pre <= l:\n                ans -= 1\n                pre = r\n        return ans",
      "java": "class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> a[1] - b[1]);\n        int ans = intervals.length;\n        int pre = Integer.MIN_VALUE;\n        for (var e : intervals) {\n            int l = e[0], r = e[1];\n            if (pre <= l) {\n                --ans;\n                pre = r;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        ranges::sort(intervals, [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int ans = intervals.size();\n        int pre = INT_MIN;\n        for (const auto& e : intervals) {\n            int l = e[0], r = e[1];\n            if (pre <= l) {\n                --ans;\n                pre = r;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "path-sum-iii": {
    "approach": "Hash Table + Prefix Sum + Recursion",
    "summary": "We can use the idea of prefix sums to recursively traverse the binary tree while using a hash table cnt to count the occurrences of each prefix sum along the path from the root to the current node.",
    "intuition": "Paths must go downward. Trying every ancestor then walking down is O(n^2). A path summing to targetSum is a current prefix minus some ancestor prefix. Accumulate the prefix s in preorder and store prefix frequencies on the root-to-node path. cnt[s-targetSum] counts valid paths ending here.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0437.Path%20Sum%20III/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> int:\n        def dfs(node, s):\n            if node is None:\n                return 0\n            s += node.val\n            ans = cnt[s - targetSum]\n            cnt[s] += 1\n            ans += dfs(node.left, s)\n            ans += dfs(node.right, s)\n            cnt[s] -= 1\n            return ans\n\n        cnt = Counter({0: 1})\n        return dfs(root, 0)",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private Map<Long, Integer> cnt = new HashMap<>();\n    private int targetSum;\n\n    public int pathSum(TreeNode root, int targetSum) {\n        cnt.put(0L, 1);\n        this.targetSum = targetSum;\n        return dfs(root, 0);\n    }\n\n    private int dfs(TreeNode node, long s) {\n        if (node == null) {\n            return 0;\n        }\n        s += node.val;\n        int ans = cnt.getOrDefault(s - targetSum, 0);\n        cnt.merge(s, 1, Integer::sum);\n        ans += dfs(node.left, s);\n        ans += dfs(node.right, s);\n        cnt.merge(s, -1, Integer::sum);\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int pathSum(TreeNode* root, int targetSum) {\n        unordered_map<long long, int> cnt;\n        cnt[0] = 1;\n        auto dfs = [&](this auto&& dfs, TreeNode* node, long long s) -> int {\n            if (!node) {\n                return 0;\n            }\n            s += node->val;\n            int ans = cnt[s - targetSum];\n            ++cnt[s];\n            ans += dfs(node->left, s) + dfs(node->right, s);\n            --cnt[s];\n            return ans;\n        };\n        return dfs(root, 0);\n    }\n};"
    }
  },
  "string-compression": {
    "approach": "Optimal Approach",
    "summary": "A run becomes the character plus its count (when the count is greater than 1), written in place. A second buffer would break the space bound. Read pointer i finds a run; write pointer k stores the character and, if needed, the decimal digits. Then i jumps to the next run.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0443.String%20Compression/README_EN.md",
    "code": {
      "python": "class Solution:\n    def compress(self, chars: list[str]) -> int:\n        i, k, n = 0, 0, len(chars)\n        while i < n:\n            j = i + 1\n            while j < n and chars[j] == chars[i]:\n                j += 1\n            chars[k] = chars[i]\n            k += 1\n            if j - i > 1:\n                cnt = str(j - i)\n                for c in cnt:\n                    chars[k] = c\n                    k += 1\n            i = j\n        return k",
      "java": "class Solution {\n    public int compress(char[] chars) {\n        int k = 0, n = chars.length;\n        for (int i = 0, j = i + 1; i < n;) {\n            while (j < n && chars[j] == chars[i]) {\n                ++j;\n            }\n            chars[k++] = chars[i];\n            if (j - i > 1) {\n                String cnt = String.valueOf(j - i);\n                for (char c : cnt.toCharArray()) {\n                    chars[k++] = c;\n                }\n            }\n            i = j;\n        }\n        return k;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int compress(vector<char>& chars) {\n        int k = 0, n = chars.size();\n        for (int i = 0, j = i + 1; i < n;) {\n            while (j < n && chars[j] == chars[i])\n                ++j;\n            chars[k++] = chars[i];\n            if (j - i > 1) {\n                for (char c : to_string(j - i)) {\n                    chars[k++] = c;\n                }\n            }\n            i = j;\n        }\n        return k;\n    }\n};"
    }
  },
  "delete-node-in-a-bst": {
    "approach": "Optimal Approach",
    "summary": "Deletion must keep the BST ordered. A node with one child is replaced by that child; a node with two children needs a successor or predecessor. Recurse left or right by comparison. On a hit: return the right child if there is no left, the left child if there is no right;",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0450.Delete%20Node%20in%20a%20BST/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def deleteNode(self, root: Optional[TreeNode], key: int) -> Optional[TreeNode]:\n        if root is None:\n            return None\n        if root.val > key:\n            root.left = self.deleteNode(root.left, key)\n            return root\n        if root.val < key:\n            root.right = self.deleteNode(root.right, key)\n            return root\n        if root.left is None:\n            return root.right\n        if root.right is None:\n            return root.left\n        node = root.right\n        while node.left:\n            node = node.left\n        node.left = root.left\n        root = root.right\n        return root",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public TreeNode deleteNode(TreeNode root, int key) {\n        if (root == null) {\n            return null;\n        }\n        if (root.val > key) {\n            root.left = deleteNode(root.left, key);\n            return root;\n        }\n        if (root.val < key) {\n            root.right = deleteNode(root.right, key);\n            return root;\n        }\n        if (root.left == null) {\n            return root.right;\n        }\n        if (root.right == null) {\n            return root.left;\n        }\n        TreeNode node = root.right;\n        while (node.left != null) {\n            node = node.left;\n        }\n        node.left = root.left;\n        root = root.right;\n        return root;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* deleteNode(TreeNode* root, int key) {\n        if (!root) return root;\n        if (root->val > key) {\n            root->left = deleteNode(root->left, key);\n            return root;\n        }\n        if (root->val < key) {\n            root->right = deleteNode(root->right, key);\n            return root;\n        }\n        if (!root->left) return root->right;\n        if (!root->right) return root->left;\n        TreeNode* node = root->right;\n        while (node->left) node = node->left;\n        node->left = root->left;\n        root = root->right;\n        return root;\n    }\n};"
    }
  },
  "minimum-number-of-arrows-to-burst-balloons": {
    "approach": "Optimal Approach",
    "summary": "One arrow bursts every balloon covering that x-coordinate; we want the fewest arrows. This is piercing all intervals with the fewest points. Sort by the right end. The current arrow sits on the last burst balloon's right end; if the next left end is past that point, shoot again and move the pin.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0452.Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findMinArrowShots(self, points: list[list[int]]) -> int:\n        ans, last = 0, -inf\n        for a, b in sorted(points, key=lambda x: x[1]):\n            if a > last:\n                ans += 1\n                last = b\n        return ans",
      "java": "class Solution {\n    public int findMinArrowShots(int[][] points) {\n        Arrays.sort(points, Comparator.comparingInt(a -> a[1]));\n        int ans = 0;\n        long last = -(1L << 60);\n        for (var p : points) {\n            int a = p[0], b = p[1];\n            if (a > last) {\n                ++ans;\n                last = b;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findMinArrowShots(vector<vector<int>>& points) {\n        sort(points.begin(), points.end(), [](vector<int>& a, vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int ans = 0;\n        long long last = -(1LL << 60);\n        for (auto& p : points) {\n            int a = p[0], b = p[1];\n            if (a > last) {\n                ++ans;\n                last = b;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "ipo": {
    "approach": "Optimal Approach",
    "summary": "Each of the k choices should take the most profitable project we can afford. Scanning all n projects every time is O(kn), which is heavy for n,k ≤ 10^5. Capital never decreases, so keep locked projects in a min-heap by capital and move those we can afford into a max-heap by profit. Each round pops the best profit and updates capital.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0502.IPO/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findMaximizedCapital(\n        self, k: int, w: int, profits: list[int], capital: list[int]\n    ) -> int:\n        h1 = [(c, p) for c, p in zip(capital, profits)]\n        heapify(h1)\n        h2 = []\n        while k:\n            while h1 and h1[0][0] <= w:\n                heappush(h2, -heappop(h1)[1])\n            if not h2:\n                break\n            w -= heappop(h2)\n            k -= 1\n        return w",
      "java": "class Solution {\n    public int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {\n        int n = capital.length;\n        PriorityQueue<int[]> q1 = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n        for (int i = 0; i < n; ++i) {\n            q1.offer(new int[] {capital[i], profits[i]});\n        }\n        PriorityQueue<Integer> q2 = new PriorityQueue<>((a, b) -> b - a);\n        while (k-- > 0) {\n            while (!q1.isEmpty() && q1.peek()[0] <= w) {\n                q2.offer(q1.poll()[1]);\n            }\n            if (q2.isEmpty()) {\n                break;\n            }\n            w += q2.poll();\n        }\n        return w;\n    }\n}",
      "cpp": "using pii = pair<int, int>;\n\nclass Solution {\npublic:\n    int findMaximizedCapital(int k, int w, vector<int>& profits, vector<int>& capital) {\n        priority_queue<pii, vector<pii>, greater<pii>> q1;\n        int n = profits.size();\n        for (int i = 0; i < n; ++i) {\n            q1.push({capital[i], profits[i]});\n        }\n        priority_queue<int> q2;\n        while (k--) {\n            while (!q1.empty() && q1.top().first <= w) {\n                q2.push(q1.top().second);\n                q1.pop();\n            }\n            if (q2.empty()) {\n                break;\n            }\n            w += q2.top();\n            q2.pop();\n        }\n        return w;\n    }\n};"
    }
  },
  "minimum-absolute-difference-in-bst": {
    "approach": "Inorder Traversal",
    "summary": "The problem requires us to find the minimum difference between the values of any two nodes. Since the inorder traversal of a binary search tree is an increasing sequence, we only need to find the minimum difference between the values of two adjacent nodes in the inorder traversal.",
    "intuition": "The minimum pairwise difference on a general tree needs all pairs. In a BST, inorder is sorted, so the minimum lies between adjacent values. Walk inorder, keep the predecessor, and update with `val - pre`. Seed pre at -∞ so the first node is skipped. One inorder pass suffices.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0530.Minimum%20Absolute%20Difference%20in%20BST/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def getMinimumDifference(self, root: Optional[TreeNode]) -> int:\n        def dfs(root: Optional[TreeNode]):\n            if root is None:\n                return\n            dfs(root.left)\n            nonlocal pre, ans\n            ans = min(ans, root.val - pre)\n            pre = root.val\n            dfs(root.right)\n\n        pre = -inf\n        ans = inf\n        dfs(root)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private final int inf = 1 << 30;\n    private int ans = inf;\n    private int pre = -inf;\n\n    public int getMinimumDifference(TreeNode root) {\n        dfs(root);\n        return ans;\n    }\n\n    private void dfs(TreeNode root) {\n        if (root == null) {\n            return;\n        }\n        dfs(root.left);\n        ans = Math.min(ans, root.val - pre);\n        pre = root.val;\n        dfs(root.right);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int getMinimumDifference(TreeNode* root) {\n        const int inf = 1 << 30;\n        int ans = inf, pre = -inf;\n        auto dfs = [&](this auto&& dfs, TreeNode* root) -> void {\n            if (!root) {\n                return;\n            }\n            dfs(root->left);\n            ans = min(ans, root->val - pre);\n            pre = root->val;\n            dfs(root->right);\n        };\n        dfs(root);\n        return ans;\n    }\n};"
    }
  },
  "number-of-provinces": {
    "approach": "DFS",
    "summary": "We create an array vis to record whether each city has been visited. Next, we traverse each city i. If the city has not been visited, we start a depth-first search from that city. Using the matrix isConnected, we find the cities directly connected to this city. These cities and the current city belong to the same province.",
    "intuition": "A province is a connected component. The matrix tells which cities share an edge, so DFS or BFS from each unseen city paints one component. Scan cities, start a DFS at every unvisited index, and increment the answer. The visited array visits each city once.",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0547.Number%20of%20Provinces/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findCircleNum(self, isConnected: list[list[int]]) -> int:\n        def dfs(i: int):\n            vis[i] = True\n            for j, x in enumerate(isConnected[i]):\n                if not vis[j] and x:\n                    dfs(j)\n\n        n = len(isConnected)\n        vis = [False] * n\n        ans = 0\n        for i in range(n):\n            if not vis[i]:\n                dfs(i)\n                ans += 1\n        return ans",
      "java": "class Solution {\n    private int[][] g;\n    private boolean[] vis;\n\n    public int findCircleNum(int[][] isConnected) {\n        g = isConnected;\n        int n = g.length;\n        vis = new boolean[n];\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            if (!vis[i]) {\n                dfs(i);\n                ++ans;\n            }\n        }\n        return ans;\n    }\n\n    private void dfs(int i) {\n        vis[i] = true;\n        for (int j = 0; j < g.length; ++j) {\n            if (!vis[j] && g[i][j] == 1) {\n                dfs(j);\n            }\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findCircleNum(vector<vector<int>>& isConnected) {\n        int n = isConnected.size();\n        int ans = 0;\n        bool vis[n];\n        memset(vis, false, sizeof(vis));\n        auto dfs = [&](this auto&& dfs, int i) -> void {\n            vis[i] = true;\n            for (int j = 0; j < n; ++j) {\n                if (!vis[j] && isConnected[i][j]) {\n                    dfs(j);\n                }\n            }\n        };\n        for (int i = 0; i < n; ++i) {\n            if (!vis[i]) {\n                dfs(i);\n                ++ans;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "game-play-analysis-iv": {
    "approach": "Grouping and Minimum Value + Left Join",
    "summary": "We can first find the first login date of each player, and then perform a left join with the original table, with the join condition being that the player ID is the same and the date difference is -1, which means the player logged in on the second day.",
    "intuition": "Retention is the share of players who also log in the day after their first login. We need each player's first day, then whether the next day exists. A subquery takes `MIN(event_date)` per player and left-joins the base table on the same player and a date difference of 1. Missing next days stay `NULL`;",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0550.Game%20Play%20Analysis%20IV/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef gameplay_analysis(activity: pd.DataFrame) -> pd.DataFrame:\n    activity[\"first\"] = activity.groupby(\"player_id\").event_date.transform(min)\n    activity_2nd_day = activity[\n        activity[\"first\"] + pd.DateOffset(1) == activity[\"event_date\"]\n    ]\n\n    return pd.DataFrame(\n        {\"fraction\": [round(len(activity_2nd_day) / activity.player_id.nunique(), 2)]}\n    )",
      "sql": "# Write your MySQL query statement below\nSELECT ROUND(AVG(b.event_date IS NOT NULL), 2) AS fraction\nFROM (\n    SELECT player_id, MIN(event_date) AS event_date\n    FROM Activity\n    GROUP BY 1\n) AS a\nLEFT JOIN Activity AS b ON a.player_id = b.player_id AND DATEDIFF(a.event_date, b.event_date) = -1;"
    }
  },
  "managers-with-at-least-5-direct-reports": {
    "approach": "Grouping and Joining",
    "summary": "We can first count the number of direct subordinates for each manager, and then join the `Employee` table to find the managers whose number of direct subordinates is greater than or equal to 5.",
    "intuition": "A manager is an employee with at least five direct reports. Count by `managerId`, then join back for names. Group-count reports, keep those with ≥ 5, and join `Employee` on id. Aggregation and the name lookup stay separate.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0570.Managers%20with%20at%20Least%205%20Direct%20Reports/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef find_managers(employee: pd.DataFrame) -> pd.DataFrame:\n    # Group the employees by managerId and count the number of direct reports\n    manager_report_count = (\n        employee.groupby(\"managerId\").size().reset_index(name=\"directReports\")\n    )\n\n    # Filter managers with at least five direct reports\n    result = manager_report_count[manager_report_count[\"directReports\"] >= 5]\n\n    # Merge with the Employee table to get the names of these managers\n    result = result.merge(\n        employee[[\"id\", \"name\"]], left_on=\"managerId\", right_on=\"id\", how=\"inner\"\n    )\n\n    # Select only the 'name' column and drop the 'id' and 'directReports' columns\n    result = result[[\"name\"]]\n\n    return result",
      "sql": "# Write your MySQL query statement below\nSELECT name\nFROM Employee\nJOIN (\n    SELECT managerId AS id, COUNT(1) AS cnt\n    FROM Employee\n    GROUP BY 1\n    HAVING cnt >= 5\n) AS t\n    USING (id);"
    }
  },
  "employee-bonus": {
    "approach": "Left Join",
    "summary": "We can use a left join to join the `Employee` table and the `Bonus` table on `empId`, and then filter out the employees whose bonus is less than 1000. Note that the employees with `NULL` bonus values after the join should also be filtered out, so we need to use the `IFNULL` function to convert `NULL` values to 0.",
    "intuition": "List employees whose bonus is under 1000, treating a missing bonus as 0. An inner join would drop people with no bonus row. Left-join `Bonus` and filter with `IFNULL(bonus, 0) < 1000`. `NULL` becomes 0, matching an unpaid bonus.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0577.Employee%20Bonus/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT name, bonus\nFROM Employee\nLEFT JOIN Bonus USING (empId)\nWHERE IFNULL(bonus, 0) < 1000;"
    }
  },
  "find-customer-referee": {
    "approach": "Conditional Filtering",
    "summary": "We can directly filter out the customer names whose `referee_id` is not `2`. Note that the customers whose `referee_id` is `NULL` should also be filtered out.",
    "intuition": "Keep customers whose referee is not 2. In SQL, `NULL <> 2` is unknown, so those rows would disappear. Write `referee_id != 2 OR referee_id IS NULL` (or `IFNULL`). Missing referees stay in the result.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0584.Find%20Customer%20Referee/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT name\nFROM Customer\nWHERE IFNULL(referee_id, 0) != 2;"
    }
  },
  "investments-in-2016": {
    "approach": "SQL Approach",
    "summary": "A 2016 policy counts if its 2015 amount is shared and its location is unique. A nested scan per row is quadratic. Window-count by `tiv_2015` and by `(lat, lon)`. Keep cnt1>1 and cnt2=1, sum `tiv_2016`, and round. One window pass replaces correlated subqueries.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0585.Investments%20in%202016/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nWITH\n    T AS (\n        SELECT\n            tiv_2016,\n            COUNT(1) OVER (PARTITION BY tiv_2015) AS cnt1,\n            COUNT(1) OVER (PARTITION BY lat, lon) AS cnt2\n        FROM Insurance\n    )\nSELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016\nFROM T\nWHERE cnt1 > 1 AND cnt2 = 1;"
    }
  },
  "big-countries": {
    "approach": "SQL Approach",
    "summary": "A big country meets an area or a population threshold. One filter is enough. `WHERE area >= 3000000 OR population >= 25000000` keeps a row that satisfies either predicate. Disjunction avoids dropping one-sided matches.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0595.Big%20Countries/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT name, population, area\nFROM World\nWHERE area >= 3000000 OR population >= 25000000;"
    }
  },
  "classes-with-at-least-5-students": {
    "approach": "Grouping and Aggregation",
    "summary": "We can use the `GROUP BY` statement to group by class and then use the `HAVING` statement to filter out the classes with a student count greater than or equal to 5.",
    "intuition": "Classes with at least five students. Group-count and filter with `HAVING`; a subquery is unnecessary. `GROUP BY class` then `HAVING COUNT(*) >= 5`. `HAVING` runs after grouping, unlike `WHERE`.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0596.Classes%20With%20at%20Least%205%20Students/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT class\nFROM Courses\nGROUP BY 1\nHAVING COUNT(1) >= 5;"
    }
  },
  "friend-requests-ii-who-has-the-most-friends": {
    "approach": "Union All + Group By",
    "summary": "We can merge the `requester_id` and `accepter_id` columns into a single column, representing each person's friend relationships. Then we group the merged result and count, finding the person with the most friends and the number of friends.",
    "intuition": "Friendship is undirected, but each acceptance is stored once. Grouping only requesters or only accepters undercounts the other side. `UNION ALL` both directions so each person appears as a source once per friend, then `GROUP BY` and take the maximum count.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0602.Friend%20Requests%20II%20Who%20Has%20the%20Most%20Friends/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nWITH\n    T AS (\n        SELECT requester_id, accepter_id FROM RequestAccepted\n        UNION ALL\n        SELECT accepter_id, requester_id FROM RequestAccepted\n    )\nSELECT requester_id AS id, COUNT(1) AS num\nFROM T\nGROUP BY 1\nORDER BY 2 DESC\nLIMIT 1;"
    }
  },
  "can-place-flowers": {
    "approach": "Greedy",
    "summary": "We directly traverse the array flowerbed. For each position i, if flowerbed[i]=0 and its adjacent positions on the left and right are also 0, then we can plant a flower at this position. Otherwise, we cannot. Finally, we count the number of flowers that can be planted. If it is not less than n, we return true, otherwise we return false.",
    "intuition": "Flowers cannot share an edge, and we only need to know whether n can be placed. Subset enumeration is impossible for length 2× 10^4. Placing a flower as soon as a gap of three zeros appears never blocks a later extra plot. Pad both ends with 0, plant greedily, and check that the remaining n is not positive.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0605.Can%20Place%20Flowers/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canPlaceFlowers(self, flowerbed: list[int], n: int) -> bool:\n        flowerbed = [0] + flowerbed + [0]\n        for i in range(1, len(flowerbed) - 1):\n            if sum(flowerbed[i - 1 : i + 2]) == 0:\n                flowerbed[i] = 1\n                n -= 1\n        return n <= 0",
      "java": "class Solution {\n    public boolean canPlaceFlowers(int[] flowerbed, int n) {\n        int m = flowerbed.length;\n        for (int i = 0; i < m; ++i) {\n            int l = i == 0 ? 0 : flowerbed[i - 1];\n            int r = i == m - 1 ? 0 : flowerbed[i + 1];\n            if (l + flowerbed[i] + r == 0) {\n                flowerbed[i] = 1;\n                --n;\n            }\n        }\n        return n <= 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canPlaceFlowers(vector<int>& flowerbed, int n) {\n        int m = flowerbed.size();\n        for (int i = 0; i < m; ++i) {\n            int l = i == 0 ? 0 : flowerbed[i - 1];\n            int r = i == m - 1 ? 0 : flowerbed[i + 1];\n            if (l + flowerbed[i] + r == 0) {\n                flowerbed[i] = 1;\n                --n;\n            }\n        }\n        return n <= 0;\n    }\n};"
    }
  },
  "triangle-judgement": {
    "approach": "IF Statement + Triangle Inequality",
    "summary": "The condition for whether three sides can form a triangle is that the sum of any two sides is greater than the third side. Therefore, we can use an `IF` statement to determine whether this condition is satisfied. If it is satisfied, we return `Yes`, otherwise we return `No`.",
    "intuition": "Three lengths form a triangle iff the three triangle inequalities hold. An `IF` on x+y>z, x+z>y, and y+z>x labels each row `Yes` or `No`.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0610.Triangle%20Judgement/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    *,\n    IF(x + y > z AND x + z > y AND y + z > x, 'Yes', 'No') AS triangle\nFROM Triangle;"
    }
  },
  "biggest-single-number": {
    "approach": "Grouping and Subquery",
    "summary": "We can first group the `MyNumbers` table by `num` and count the number of occurrences of each number. Then, we can use a subquery to find the maximum number among the numbers that appear only once.",
    "intuition": "We want the largest number that occurs exactly once. Grouping yields frequencies. `HAVING COUNT=1` keeps the singles; an outer `MAX` returns the largest, or `NULL` if none exist.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0619.Biggest%20Single%20Number/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT MAX(num) AS num\nFROM (\n    SELECT num\n    FROM MyNumbers\n    GROUP BY 1\n    HAVING COUNT(1) = 1\n) AS t;"
    }
  },
  "not-boring-movies": {
    "approach": "Conditional Filtering + Sorting",
    "summary": "We can use the `WHERE` clause to filter out the records where `description` is not `boring` and `id` is odd, and then use the `ORDER BY` clause to sort the result in descending order by `rating`.",
    "intuition": "The filters are independent: description is not `boring`, and `id` is odd; then sort by rating. `WHERE description != 'boring' AND id & 1 = 1` plus `ORDER BY rating DESC` is the whole query.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0620.Not%20Boring%20Movies/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT *\nFROM Cinema\nWHERE description != 'boring' AND id & 1 = 1\nORDER BY 4 DESC;"
    }
  },
  "exchange-seats": {
    "approach": "SQL Approach",
    "summary": "Adjacent odd/even seats swap, and a leftover last seat stays. A self-join can fetch the partner's name. `(id+1)^1-1` maps an odd id to the next even and an even id to the previous odd. `COALESCE` keeps the original name when the join misses.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0626.Exchange%20Seats/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT s1.id, COALESCE(s2.student, s1.student) AS student\nFROM Seat AS s1\nLEFT JOIN Seat AS s2 ON (s1.id + 1) ^ 1 - 1 = s2.id\nORDER BY 1;"
    }
  },
  "average-of-levels-in-binary-tree": {
    "approach": "BFS",
    "summary": "We can use the Breadth-First Search (BFS) method to traverse the nodes of each level and calculate the average value of each level. Specifically, we define a queue q, initially adding the root node to the queue.",
    "intuition": "Level averages match a level-order walk. One BFS is enough for n≤ 10^4. Drain the current queue, divide the sum by its size, and enqueue children.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0637.Average%20of%20Levels%20in%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def averageOfLevels(self, root: Optional[TreeNode]) -> list[float]:\n        q = deque([root])\n        ans = []\n        while q:\n            s, n = 0, len(q)\n            for _ in range(n):\n                root = q.popleft()\n                s += root.val\n                if root.left:\n                    q.append(root.left)\n                if root.right:\n                    q.append(root.right)\n            ans.append(s / n)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<Double> averageOfLevels(TreeNode root) {\n        List<Double> ans = new ArrayList<>();\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            int n = q.size();\n            long s = 0;\n            for (int i = 0; i < n; ++i) {\n                root = q.pollFirst();\n                s += root.val;\n                if (root.left != null) {\n                    q.offer(root.left);\n                }\n                if (root.right != null) {\n                    q.offer(root.right);\n                }\n            }\n            ans.add(s * 1.0 / n);\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    vector<double> averageOfLevels(TreeNode* root) {\n        queue<TreeNode*> q{{root}};\n        vector<double> ans;\n        while (!q.empty()) {\n            int n = q.size();\n            long long s = 0;\n            for (int i = 0; i < n; ++i) {\n                root = q.front();\n                q.pop();\n                s += root->val;\n                if (root->left) {\n                    q.push(root->left);\n                }\n                if (root->right) {\n                    q.push(root->right);\n                }\n            }\n            ans.push_back(s * 1.0 / n);\n        }\n        return ans;\n    }\n};"
    }
  },
  "maximum-average-subarray-i": {
    "approach": "Sliding Window",
    "summary": "We maintain a sliding window of length k, and for each window, we calculate the sum s of the numbers within the window. We take the maximum sum s as the answer.",
    "intuition": "The maximum average of a window of length k is the maximum sum. Recomputing each window is O(nk) for n≤ 10^5. Slide a length-k sum: add the entering value, drop the leaving one, and divide the best sum by k.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0643.Maximum%20Average%20Subarray%20I/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findMaxAverage(self, nums: list[int], k: int) -> float:\n        ans = s = sum(nums[:k])\n        for i in range(k, len(nums)):\n            s += nums[i] - nums[i - k]\n            ans = max(ans, s)\n        return ans / k",
      "java": "class Solution {\n    public double findMaxAverage(int[] nums, int k) {\n        int s = 0;\n        for (int i = 0; i < k; ++i) {\n            s += nums[i];\n        }\n        int ans = s;\n        for (int i = k; i < nums.length; ++i) {\n            s += (nums[i] - nums[i - k]);\n            ans = Math.max(ans, s);\n        }\n        return ans * 1.0 / k;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    double findMaxAverage(vector<int>& nums, int k) {\n        int s = accumulate(nums.begin(), nums.begin() + k, 0);\n        int ans = s;\n        for (int i = k; i < nums.size(); ++i) {\n            s += nums[i] - nums[i - k];\n            ans = max(ans, s);\n        }\n        return static_cast<double>(ans) / k;\n    }\n};"
    }
  },
  "dota2-senate": {
    "approach": "Queue + Simulation",
    "summary": "We create two queues qr and qd to record the indices of the Radiant and Dire senators, respectively. Then we start the simulation, where in each round we dequeue one senator from each queue and perform different operations based on their factions: - If the Radiant senator's index is less than the Dire senator's index, the Radiant senator…",
    "intuition": "Senators ban the next opponent in order until one party is gone. Repeatedly deleting from the string is quadratic. Queue indices of each party. The smaller front acts first, pops the other, and re-enters at i+n for the next round. An empty queue loses.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0649.Dota2%20Senate/README_EN.md",
    "code": {
      "python": "class Solution:\n    def predictPartyVictory(self, senate: str) -> str:\n        qr = deque()\n        qd = deque()\n        for i, c in enumerate(senate):\n            if c == \"R\":\n                qr.append(i)\n            else:\n                qd.append(i)\n        n = len(senate)\n        while qr and qd:\n            if qr[0] < qd[0]:\n                qr.append(qr[0] + n)\n            else:\n                qd.append(qd[0] + n)\n            qr.popleft()\n            qd.popleft()\n        return \"Radiant\" if qr else \"Dire\"",
      "java": "class Solution {\n    public String predictPartyVictory(String senate) {\n        int n = senate.length();\n        Deque<Integer> qr = new ArrayDeque<>();\n        Deque<Integer> qd = new ArrayDeque<>();\n        for (int i = 0; i < n; ++i) {\n            if (senate.charAt(i) == 'R') {\n                qr.offer(i);\n            } else {\n                qd.offer(i);\n            }\n        }\n        while (!qr.isEmpty() && !qd.isEmpty()) {\n            if (qr.peek() < qd.peek()) {\n                qr.offer(qr.peek() + n);\n            } else {\n                qd.offer(qd.peek() + n);\n            }\n            qr.poll();\n            qd.poll();\n        }\n        return qr.isEmpty() ? \"Dire\" : \"Radiant\";\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string predictPartyVictory(string senate) {\n        int n = senate.size();\n        queue<int> qr;\n        queue<int> qd;\n        for (int i = 0; i < n; ++i) {\n            if (senate[i] == 'R') {\n                qr.push(i);\n            } else {\n                qd.push(i);\n            }\n        }\n        while (!qr.empty() && !qd.empty()) {\n            int r = qr.front();\n            int d = qd.front();\n            qr.pop();\n            qd.pop();\n            if (r < d) {\n                qr.push(r + n);\n            } else {\n                qd.push(d + n);\n            }\n        }\n        return qr.empty() ? \"Dire\" : \"Radiant\";\n    }\n};"
    }
  },
  "search-in-a-binary-search-tree": {
    "approach": "Recursion",
    "summary": "We check if the current node is null or if the current node's value equals the target value. If so, we return the current node. Otherwise, if the current node's value is greater than the target value, we recursively search the left subtree; otherwise, we recursively search the right subtree.",
    "intuition": "We need the subtree rooted at the node whose value is val. n ≤ 5000 would allow a full scan, but that ignores the BST order. If the current value equals the target, that node is the answer; if it is larger, the target can only lie in the left subtree, otherwise only in the right.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0700.Search%20in%20a%20Binary%20Search%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def searchBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:\n        if root is None or root.val == val:\n            return root\n        return (\n            self.searchBST(root.left, val)\n            if root.val > val\n            else self.searchBST(root.right, val)\n        )",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public TreeNode searchBST(TreeNode root, int val) {\n        if (root == null || root.val == val) {\n            return root;\n        }\n        return root.val > val ? searchBST(root.left, val) : searchBST(root.right, val);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    TreeNode* searchBST(TreeNode* root, int val) {\n        if (!root || root->val == val) {\n            return root;\n        }\n        return root->val > val ? searchBST(root->left, val) : searchBST(root->right, val);\n    }\n};"
    }
  },
  "best-time-to-buy-and-sell-stock-with-transaction-fee": {
    "approach": "Memoization",
    "summary": "We design a function dfs(i, j), which represents the maximum profit that can be obtained starting from day i with state j. Here, j can take the values 0 and 1, representing not holding and holding a stock, respectively. The answer is dfs(0, 0).",
    "intuition": "We may trade many times and pay fee on each completed sale. n ≤ 5× 10^4, so an unmemoized search over days repeats states. A day has two modes: flat or holding. From flat we buy or skip; from holding we sell (minus fee) or hold. The optimum from day i in mode j depends only on those two successors. Memoize dfs(i,j);",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0714.Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxProfit(self, prices: list[int], fee: int) -> int:\n        @cache\n        def dfs(i: int, j: int) -> int:\n            if i >= len(prices):\n                return 0\n            ans = dfs(i + 1, j)\n            if j:\n                ans = max(ans, prices[i] + dfs(i + 1, 0) - fee)\n            else:\n                ans = max(ans, -prices[i] + dfs(i + 1, 1))\n            return ans\n\n        return dfs(0, 0)",
      "java": "class Solution {\n    private Integer[][] f;\n    private int[] prices;\n    private int fee;\n\n    public int maxProfit(int[] prices, int fee) {\n        f = new Integer[prices.length][2];\n        this.prices = prices;\n        this.fee = fee;\n        return dfs(0, 0);\n    }\n\n    private int dfs(int i, int j) {\n        if (i >= prices.length) {\n            return 0;\n        }\n        if (f[i][j] != null) {\n            return f[i][j];\n        }\n        int ans = dfs(i + 1, j);\n        if (j > 0) {\n            ans = Math.max(ans, prices[i] + dfs(i + 1, 0) - fee);\n        } else {\n            ans = Math.max(ans, -prices[i] + dfs(i + 1, 1));\n        }\n        return f[i][j] = ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices, int fee) {\n        int n = prices.size();\n        int f[n][2];\n        memset(f, -1, sizeof(f));\n        function<int(int, int)> dfs = [&](int i, int j) {\n            if (i >= prices.size()) {\n                return 0;\n            }\n            if (f[i][j] != -1) {\n                return f[i][j];\n            }\n            int ans = dfs(i + 1, j);\n            if (j) {\n                ans = max(ans, prices[i] + dfs(i + 1, 0) - fee);\n            } else {\n                ans = max(ans, -prices[i] + dfs(i + 1, 1));\n            }\n            return f[i][j] = ans;\n        };\n        return dfs(0, 0);\n    }\n};"
    }
  },
  "find-pivot-index": {
    "approach": "Prefix Sum",
    "summary": "We define a variable left to represent the sum of elements to the left of index i in the array nums, and a variable right to represent the sum of elements to the right of index i in the array nums. Initially, left = 0, right = Σ_i = 0^n - 1 nums[i]. We traverse the array nums.",
    "intuition": "Find an index whose left sum equals its right sum. Recomputing both sides at every i is O(n^2) for n≤ 10^4. The two sides plus nums[i] make the total S, so 2·left+nums[i]=S. One left-to-right pass suffices. Start right at the total, subtract x before comparing with left, then add x to the left. Extra space O(1).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0724.Find%20Pivot%20Index/README_EN.md",
    "code": {
      "python": "class Solution:\n    def pivotIndex(self, nums: list[int]) -> int:\n        left, right = 0, sum(nums)\n        for i, x in enumerate(nums):\n            right -= x\n            if left == right:\n                return i\n            left += x\n        return -1",
      "java": "class Solution {\n    public int pivotIndex(int[] nums) {\n        int left = 0, right = Arrays.stream(nums).sum();\n        for (int i = 0; i < nums.length; ++i) {\n            right -= nums[i];\n            if (left == right) {\n                return i;\n            }\n            left += nums[i];\n        }\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int pivotIndex(vector<int>& nums) {\n        int left = 0, right = accumulate(nums.begin(), nums.end(), 0);\n        for (int i = 0; i < nums.size(); ++i) {\n            right -= nums[i];\n            if (left == right) {\n                return i;\n            }\n            left += nums[i];\n        }\n        return -1;\n    }\n};"
    }
  },
  "asteroid-collision": {
    "approach": "Stack",
    "summary": "We traverse each asteroid x from left to right. Since each asteroid may collide with multiple asteroids before it, we consider using a stack to store. - For the current asteroid, if x>0, it will definitely not collide with the previous asteroid, and we can directly push x into the stack.",
    "intuition": "Collisions happen only when a right-moving rock meets a left-moving one. n≤ 10^4. A stack holds the still-alive prefix, which is the natural surviving sequence. A positive rock cannot hit anything to its left, so it is pushed.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0735.Asteroid%20Collision/README_EN.md",
    "code": {
      "python": "class Solution:\n    def asteroidCollision(self, asteroids: list[int]) -> list[int]:\n        stk = []\n        for x in asteroids:\n            if x > 0:\n                stk.append(x)\n            else:\n                while stk and stk[-1] > 0 and stk[-1] < -x:\n                    stk.pop()\n                if stk and stk[-1] == -x:\n                    stk.pop()\n                elif not stk or stk[-1] < 0:\n                    stk.append(x)\n        return stk",
      "java": "class Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        Deque<Integer> stk = new ArrayDeque<>();\n        for (int x : asteroids) {\n            if (x > 0) {\n                stk.offerLast(x);\n            } else {\n                while (!stk.isEmpty() && stk.peekLast() > 0 && stk.peekLast() < -x) {\n                    stk.pollLast();\n                }\n                if (!stk.isEmpty() && stk.peekLast() == -x) {\n                    stk.pollLast();\n                } else if (stk.isEmpty() || stk.peekLast() < 0) {\n                    stk.offerLast(x);\n                }\n            }\n        }\n        return stk.stream().mapToInt(Integer::valueOf).toArray();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        vector<int> stk;\n        for (int x : asteroids) {\n            if (x > 0) {\n                stk.push_back(x);\n            } else {\n                while (stk.size() && stk.back() > 0 && stk.back() < -x) {\n                    stk.pop_back();\n                }\n                if (stk.size() && stk.back() == -x) {\n                    stk.pop_back();\n                } else if (stk.empty() || stk.back() < 0) {\n                    stk.push_back(x);\n                }\n            }\n        }\n        return stk;\n    }\n};"
    }
  },
  "daily-temperatures": {
    "approach": "Monotonic Stack",
    "summary": "This problem requires us to find the position of the first element greater than each element to its right, which is a typical application scenario for a monotonic stack. We traverse the array temperatures from right to left, maintaining a stack stk that is monotonically increasing from top to bottom in terms of temperature.",
    "intuition": "For each day, the wait until a warmer day. n≤ 10^5 forbids a rightward scan from every index. This is next-greater-element. A monotonic stack of indices still waiting for a warmer day, scanned right to left, pops every temperature that is not strictly warmer; the new top is the answer.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0739.Daily%20Temperatures/README_EN.md",
    "code": {
      "python": "class Solution:\n    def dailyTemperatures(self, temperatures: list[int]) -> list[int]:\n        stk = []\n        n = len(temperatures)\n        ans = [0] * n\n        for i in range(n - 1, -1, -1):\n            while stk and temperatures[stk[-1]] <= temperatures[i]:\n                stk.pop()\n            if stk:\n                ans[i] = stk[-1] - i\n            stk.append(i)\n        return ans",
      "java": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        int n = temperatures.length;\n        Deque<Integer> stk = new ArrayDeque<>();\n        int[] ans = new int[n];\n        for (int i = n - 1; i >= 0; --i) {\n            while (!stk.isEmpty() && temperatures[stk.peek()] <= temperatures[i]) {\n                stk.pop();\n            }\n            if (!stk.isEmpty()) {\n                ans[i] = stk.peek() - i;\n            }\n            stk.push(i);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        int n = temperatures.size();\n        stack<int> stk;\n        vector<int> ans(n);\n        for (int i = n - 1; ~i; --i) {\n            while (!stk.empty() && temperatures[stk.top()] <= temperatures[i]) {\n                stk.pop();\n            }\n            if (!stk.empty()) {\n                ans[i] = stk.top() - i;\n            }\n            stk.push(i);\n        }\n        return ans;\n    }\n};"
    }
  },
  "min-cost-climbing-stairs": {
    "approach": "Memoization Search",
    "summary": "We design a function dfs(i), which represents the minimum cost required to climb the stairs starting from the i-th step. Therefore, the answer is min(dfs(0), dfs(1)). The execution process of the function dfs(i) is as follows: - If i ≥ len(cost), it means the current position has exceeded the top of the stairs, and there is no need to…",
    "intuition": "Start at index 0 or 1, pay the current stair, and climb one or two steps. n≤ 1000; plain recursion repeats stairs. The cost from i depends only on i+1 and i+2; past the top it is 0. Memoization computes each index once. The answer is min(dfs(0), dfs(1)). Time and space O(n).",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0746.Min%20Cost%20Climbing%20Stairs/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minCostClimbingStairs(self, cost: list[int]) -> int:\n        @cache\n        def dfs(i: int) -> int:\n            if i >= len(cost):\n                return 0\n            return cost[i] + min(dfs(i + 1), dfs(i + 2))\n\n        return min(dfs(0), dfs(1))",
      "java": "class Solution {\n    private Integer[] f;\n    private int[] cost;\n\n    public int minCostClimbingStairs(int[] cost) {\n        this.cost = cost;\n        f = new Integer[cost.length];\n        return Math.min(dfs(0), dfs(1));\n    }\n\n    private int dfs(int i) {\n        if (i >= cost.length) {\n            return 0;\n        }\n        if (f[i] == null) {\n            f[i] = cost[i] + Math.min(dfs(i + 1), dfs(i + 2));\n        }\n        return f[i];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minCostClimbingStairs(vector<int>& cost) {\n        int n = cost.size();\n        int f[n];\n        memset(f, -1, sizeof(f));\n        auto dfs = [&](this auto&& dfs, int i) -> int {\n            if (i >= n) {\n                return 0;\n            }\n            if (f[i] < 0) {\n                f[i] = cost[i] + min(dfs(i + 1), dfs(i + 2));\n            }\n            return f[i];\n        };\n        return min(dfs(0), dfs(1));\n    }\n};"
    }
  },
  "domino-and-tromino-tiling": {
    "approach": "Dynamic Programming",
    "summary": "First, we need to understand the problem. The problem is essentially asking us to find the number of ways to tile a 2 × n board, where each square on the board can only be covered by one tile. There are two types of tiles: `2 x 1` and `L` shapes, and both types of tiles can be rotated.",
    "intuition": "Tile a 2× n board with dominos and L-trominos. n≤ 1000; enumerating placements repeats columns. A column is full, top-only, bottom-only, or empty. Those four states at i-1 determine i after placing a vertical, two horizontals, or an L. Roll four integers; f[0] is a fully covered prefix. The empty board starts at 1.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0790.Domino%20and%20Tromino%20Tiling/README_EN.md",
    "code": {
      "python": "class Solution:\n    def numTilings(self, n: int) -> int:\n        f = [1, 0, 0, 0]\n        mod = 10**9 + 7\n        for i in range(1, n + 1):\n            g = [0] * 4\n            g[0] = (f[0] + f[1] + f[2] + f[3]) % mod\n            g[1] = (f[2] + f[3]) % mod\n            g[2] = (f[1] + f[3]) % mod\n            g[3] = f[0]\n            f = g\n        return f[0]",
      "java": "class Solution {\n    public int numTilings(int n) {\n        long[] f = {1, 0, 0, 0};\n        int mod = (int) 1e9 + 7;\n        for (int i = 1; i <= n; ++i) {\n            long[] g = new long[4];\n            g[0] = (f[0] + f[1] + f[2] + f[3]) % mod;\n            g[1] = (f[2] + f[3]) % mod;\n            g[2] = (f[1] + f[3]) % mod;\n            g[3] = f[0];\n            f = g;\n        }\n        return (int) f[0];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int numTilings(int n) {\n        const int mod = 1e9 + 7;\n        long long f[4] = {1, 0, 0, 0};\n        for (int i = 1; i <= n; ++i) {\n            long long g[4];\n            g[0] = (f[0] + f[1] + f[2] + f[3]) % mod;\n            g[1] = (f[2] + f[3]) % mod;\n            g[2] = (f[1] + f[3]) % mod;\n            g[3] = f[0];\n            memcpy(f, g, sizeof(g));\n        }\n        return f[0];\n    }\n};"
    }
  },
  "keys-and-rooms": {
    "approach": "Depth-First Search (DFS)",
    "summary": "We can use the Depth-First Search (DFS) method to traverse the entire graph, count the number of reachable nodes, and use an array vis to mark whether the current node has been visited to prevent repeated visits. Finally, we count the number of visited nodes.",
    "intuition": "Rooms form a directed graph whose edges are keys. We ask whether 0 reaches every room. n≤ 1000, so one traversal is enough. DFS from 0 follows keys; success is |vis|=n.",
    "timeComplexity": "O(n + m)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0841.Keys%20and%20Rooms/README_EN.md",
    "code": {
      "python": "class Solution:\n    def canVisitAllRooms(self, rooms: list[list[int]]) -> bool:\n        def dfs(i: int):\n            if i in vis:\n                return\n            vis.add(i)\n            for j in rooms[i]:\n                dfs(j)\n\n        vis = set()\n        dfs(0)\n        return len(vis) == len(rooms)",
      "java": "class Solution {\n    private int cnt;\n    private boolean[] vis;\n    private List<List<Integer>> g;\n\n    public boolean canVisitAllRooms(List<List<Integer>> rooms) {\n        g = rooms;\n        vis = new boolean[g.size()];\n        dfs(0);\n        return cnt == g.size();\n    }\n\n    private void dfs(int i) {\n        if (vis[i]) {\n            return;\n        }\n        vis[i] = true;\n        ++cnt;\n        for (int j : g.get(i)) {\n            dfs(j);\n        }\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canVisitAllRooms(vector<vector<int>>& rooms) {\n        int n = rooms.size();\n        int cnt = 0;\n        bool vis[n];\n        memset(vis, false, sizeof(vis));\n        function<void(int)> dfs = [&](int i) {\n            if (vis[i]) {\n                return;\n            }\n            vis[i] = true;\n            ++cnt;\n            for (int j : rooms[i]) {\n                dfs(j);\n            }\n        };\n        dfs(0);\n        return cnt == n;\n    }\n};"
    }
  },
  "leaf-similar-trees": {
    "approach": "DFS",
    "summary": "We can use Depth-First Search (DFS) to traverse the leaf nodes of the two trees, storing the values of the leaf nodes in two lists l_1 and l_2 respectively. Finally, we compare whether the two lists are equal.",
    "intuition": "Compare the left-to-right leaf sequences of two trees. Both trees are tiny, so one DFS per tree is enough. A node with no children is a leaf. Collect both sequences and test equality.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0872.Leaf-Similar%20Trees/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def leafSimilar(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:\n        def dfs(root: Optional[TreeNode], nums: list[int]) -> None:\n            if root.left == root.right:\n                nums.append(root.val)\n                return\n            if root.left:\n                dfs(root.left, nums)\n            if root.right:\n                dfs(root.right, nums)\n\n        l1, l2 = [], []\n        dfs(root1, l1)\n        dfs(root2, l2)\n        return l1 == l2",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean leafSimilar(TreeNode root1, TreeNode root2) {\n        List<Integer> l1 = new ArrayList<>();\n        List<Integer> l2 = new ArrayList<>();\n        dfs(root1, l1);\n        dfs(root2, l2);\n        return l1.equals(l2);\n    }\n\n    private void dfs(TreeNode root, List<Integer> nums) {\n        if (root.left == root.right) {\n            nums.add(root.val);\n            return;\n        }\n        if (root.left != null) {\n            dfs(root.left, nums);\n        }\n        if (root.right != null) {\n            dfs(root.right, nums);\n        }\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    bool leafSimilar(TreeNode* root1, TreeNode* root2) {\n        vector<int> l1, l2;\n        dfs(root1, l1);\n        dfs(root2, l2);\n        return l1 == l2;\n    }\n\n    void dfs(TreeNode* root, vector<int>& nums) {\n        if (root->left == root->right) {\n            nums.push_back(root->val);\n            return;\n        }\n        if (root->left) {\n            dfs(root->left, nums);\n        }\n        if (root->right) {\n            dfs(root->right, nums);\n        }\n    }\n};"
    }
  },
  "koko-eating-bananas": {
    "approach": "Binary Search",
    "summary": "We notice that if Koko can eat all the bananas at a speed of k within h hours, then she can also eat all the bananas at a speed of k' > k within h hours. This shows monotonicity, so we can use binary search to find the smallest k that satisfies the condition.",
    "intuition": "A larger speed k finishes sooner; we want the smallest k that finishes within h hours. h and pile sizes reach 10^9, so we binary-search the monotone predicate “can finish in h hours”. Search [1,max piles]; the check sums ⌈ x/k⌉ over piles. The first feasible speed is the answer.",
    "timeComplexity": "O(n log M)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0875.Koko%20Eating%20Bananas/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minEatingSpeed(self, piles: list[int], h: int) -> int:\n        def check(k: int) -> bool:\n            return sum((x + k - 1) // k for x in piles) <= h\n\n        return 1 + bisect_left(range(1, max(piles) + 1), True, key=check)",
      "java": "class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        int l = 1, r = (int) 1e9;\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            int s = 0;\n            for (int x : piles) {\n                s += (x + mid - 1) / mid;\n            }\n            if (s <= h) {\n                r = mid;\n            } else {\n                l = mid + 1;\n            }\n        }\n        return l;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minEatingSpeed(vector<int>& piles, int h) {\n        int l = 1, r = ranges::max(piles);\n        while (l < r) {\n            int mid = (l + r) >> 1;\n            int s = 0;\n            for (int x : piles) {\n                s += (x + mid - 1) / mid;\n            }\n            if (s <= h) {\n                r = mid;\n            } else {\n                l = mid + 1;\n            }\n        }\n        return l;\n    }\n};"
    }
  },
  "online-stock-span": {
    "approach": "Monotonic Stack",
    "summary": "Based on the problem description, we know that for the current day's price price, we start from this price and look backwards to find the first price that is larger than this price. The difference in indices cnt between these two prices is the span of the current day's price.",
    "intuition": "Scanning backward from today until a strictly higher price appears is quadratic over many queries. Spans already covered by an earlier price need not be recounted: if the stack top is at most today's price, its span can be merged in.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0901.Online%20Stock%20Span/README_EN.md",
    "code": {
      "python": "class StockSpanner:\n    def __init__(self):\n        self.stk = []\n\n    def next(self, price: int) -> int:\n        cnt = 1\n        while self.stk and self.stk[-1][0] <= price:\n            cnt += self.stk.pop()[1]\n        self.stk.append((price, cnt))\n        return cnt\n\n\n# Your StockSpanner object will be instantiated and called as such:\n# obj = StockSpanner()\n# param_1 = obj.next(price)",
      "java": "class StockSpanner {\n    private Deque<int[]> stk = new ArrayDeque<>();\n\n    public StockSpanner() {\n    }\n\n    public int next(int price) {\n        int cnt = 1;\n        while (!stk.isEmpty() && stk.peek()[0] <= price) {\n            cnt += stk.pop()[1];\n        }\n        stk.push(new int[] {price, cnt});\n        return cnt;\n    }\n}\n\n/**\n * Your StockSpanner object will be instantiated and called as such:\n * StockSpanner obj = new StockSpanner();\n * int param_1 = obj.next(price);\n */",
      "cpp": "class StockSpanner {\npublic:\n    StockSpanner() {\n    }\n\n    int next(int price) {\n        int cnt = 1;\n        while (!stk.empty() && stk.top().first <= price) {\n            cnt += stk.top().second;\n            stk.pop();\n        }\n        stk.emplace(price, cnt);\n        return cnt;\n    }\n\nprivate:\n    stack<pair<int, int>> stk;\n};\n\n/**\n * Your StockSpanner object will be instantiated and called as such:\n * StockSpanner* obj = new StockSpanner();\n * int param_1 = obj->next(price);\n */"
    }
  },
  "snakes-and-ladders": {
    "approach": "BFS",
    "summary": "We can use the Breadth-First Search (BFS) method, starting from the starting point, moving forward 1 to 6 steps each time, and then checking for snakes or ladders. If there are any, move to the destination of the snake or ladder; otherwise, move to the next square.",
    "intuition": "The board is at most 20× 20. The fewest die rolls is an unweighted shortest path. Labels snake through the grid; a snake or ladder teleports to its destination. BFS from 1 by layers, visiting each cell once. The layer that first reaches n^2 is the answer; if the queue empties, return -1.",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(n^2)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0909.Snakes%20and%20Ladders/README_EN.md",
    "code": {
      "python": "class Solution:\n    def snakesAndLadders(self, board: list[list[int]]) -> int:\n        n = len(board)\n        q = deque([1])\n        vis = {1}\n        ans = 0\n        m = n * n\n        while q:\n            for _ in range(len(q)):\n                x = q.popleft()\n                if x == m:\n                    return ans\n                for y in range(x + 1, min(x + 6, m) + 1):\n                    i, j = divmod(y - 1, n)\n                    if i & 1:\n                        j = n - j - 1\n                    i = n - i - 1\n                    z = y if board[i][j] == -1 else board[i][j]\n                    if z not in vis:\n                        vis.add(z)\n                        q.append(z)\n            ans += 1\n        return -1",
      "java": "class Solution {\n    public int snakesAndLadders(int[][] board) {\n        int n = board.length;\n        Deque<Integer> q = new ArrayDeque<>();\n        q.offer(1);\n        int m = n * n;\n        boolean[] vis = new boolean[m + 1];\n        vis[1] = true;\n        for (int ans = 0; !q.isEmpty(); ++ans) {\n            for (int k = q.size(); k > 0; --k) {\n                int x = q.poll();\n                if (x == m) {\n                    return ans;\n                }\n                for (int y = x + 1; y <= Math.min(x + 6, m); ++y) {\n                    int i = (y - 1) / n, j = (y - 1) % n;\n                    if (i % 2 == 1) {\n                        j = n - j - 1;\n                    }\n                    i = n - i - 1;\n                    int z = board[i][j] == -1 ? y : board[i][j];\n                    if (!vis[z]) {\n                        vis[z] = true;\n                        q.offer(z);\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int snakesAndLadders(vector<vector<int>>& board) {\n        int n = board.size();\n        queue<int> q{{1}};\n        int m = n * n;\n        vector<bool> vis(m + 1);\n        vis[1] = true;\n\n        for (int ans = 0; !q.empty(); ++ans) {\n            for (int k = q.size(); k > 0; --k) {\n                int x = q.front();\n                q.pop();\n                if (x == m) {\n                    return ans;\n                }\n                for (int y = x + 1; y <= min(x + 6, m); ++y) {\n                    int i = (y - 1) / n, j = (y - 1) % n;\n                    if (i % 2 == 1) {\n                        j = n - j - 1;\n                    }\n                    i = n - i - 1;\n                    int z = board[i][j] == -1 ? y : board[i][j];\n                    if (!vis[z]) {\n                        vis[z] = true;\n                        q.push(z);\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n};"
    }
  },
  "maximum-sum-circular-subarray": {
    "approach": "Maintain Prefix Maximum",
    "summary": "The maximum sum of a circular subarray can be divided into two cases: - Case 1: The subarray with the maximum sum does not include the circular part, which is the ordinary maximum subarray sum;",
    "intuition": "A circular maximum subarray is either a normal Kadane segment, or the total sum minus a minimum segment that wraps around. One scan maintains the prefix minimum and prefix maximum to obtain both quantities, then returns the larger of ans and s-smi.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0918.Maximum%20Sum%20Circular%20Subarray/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxSubarraySumCircular(self, nums: list[int]) -> int:\n        pmi, pmx = 0, -inf\n        ans, s, smi = -inf, 0, inf\n        for x in nums:\n            s += x\n            ans = max(ans, s - pmi)\n            smi = min(smi, s - pmx)\n            pmi = min(pmi, s)\n            pmx = max(pmx, s)\n        return max(ans, s - smi)",
      "java": "class Solution {\n    public int maxSubarraySumCircular(int[] nums) {\n        final int inf = 1 << 30;\n        int pmi = 0, pmx = -inf;\n        int ans = -inf, s = 0, smi = inf;\n        for (int x : nums) {\n            s += x;\n            ans = Math.max(ans, s - pmi);\n            smi = Math.min(smi, s - pmx);\n            pmi = Math.min(pmi, s);\n            pmx = Math.max(pmx, s);\n        }\n        return Math.max(ans, s - smi);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxSubarraySumCircular(vector<int>& nums) {\n        const int inf = 1 << 30;\n        int pmi = 0, pmx = -inf;\n        int ans = -inf, s = 0, smi = inf;\n        for (int x : nums) {\n            s += x;\n            ans = max(ans, s - pmi);\n            smi = min(smi, s - pmx);\n            pmi = min(pmi, s);\n            pmx = max(pmx, s);\n        }\n        return max(ans, s - smi);\n    }\n};"
    }
  },
  "number-of-recent-calls": {
    "approach": "Optimal Approach",
    "summary": "t is strictly increasing, so a request older than t-3000 never returns. Store times in a queue and pop from the front while expired; the queue size is the answer.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0933.Number%20of%20Recent%20Calls/README_EN.md",
    "code": {
      "python": "class RecentCounter:\n    def __init__(self):\n        self.q = deque()\n\n    def ping(self, t: int) -> int:\n        self.q.append(t)\n        while self.q[0] < t - 3000:\n            self.q.popleft()\n        return len(self.q)\n\n\n# Your RecentCounter object will be instantiated and called as such:\n# obj = RecentCounter()\n# param_1 = obj.ping(t)",
      "java": "class RecentCounter {\n    private Deque<Integer> q = new ArrayDeque<>();\n\n    public RecentCounter() {\n    }\n\n    public int ping(int t) {\n        q.offer(t);\n        while (q.peek() < t - 3000) {\n            q.poll();\n        }\n        return q.size();\n    }\n}\n\n/**\n * Your RecentCounter object will be instantiated and called as such:\n * RecentCounter obj = new RecentCounter();\n * int param_1 = obj.ping(t);\n */",
      "cpp": "class RecentCounter {\npublic:\n    queue<int> q;\n\n    RecentCounter() {\n    }\n\n    int ping(int t) {\n        q.push(t);\n        while (q.front() < t - 3000) q.pop();\n        return q.size();\n    }\n};\n\n/**\n * Your RecentCounter object will be instantiated and called as such:\n * RecentCounter* obj = new RecentCounter();\n * int param_1 = obj->ping(t);\n */"
    }
  },
  "rotting-oranges": {
    "approach": "BFS",
    "summary": "First, we traverse the entire grid once, count the number of fresh oranges, denoted as cnt, and add the coordinates of all rotten oranges to the queue q. Next, we perform a breadth-first search.",
    "intuition": "Rot spreads to four-neighbors each minute; we want the time until every orange is rotten. Simultaneous multi-source spread is an unweighted shortest path. Enqueue every rotten orange and count the fresh ones, then BFS by layers. The layer that zeroes the fresh count is the answer; leftover fresh oranges yield -1.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0994.Rotting%20Oranges/README_EN.md",
    "code": {
      "python": "class Solution:\n    def orangesRotting(self, grid: list[list[int]]) -> int:\n        m, n = len(grid), len(grid[0])\n        cnt = 0\n        q = deque()\n        for i, row in enumerate(grid):\n            for j, x in enumerate(row):\n                if x == 2:\n                    q.append((i, j))\n                elif x == 1:\n                    cnt += 1\n        ans = 0\n        dirs = (-1, 0, 1, 0, -1)\n        while q and cnt:\n            ans += 1\n            for _ in range(len(q)):\n                i, j = q.popleft()\n                for a, b in pairwise(dirs):\n                    x, y = i + a, j + b\n                    if 0 <= x < m and 0 <= y < n and grid[x][y] == 1:\n                        grid[x][y] = 2\n                        q.append((x, y))\n                        cnt -= 1\n                        if cnt == 0:\n                            return ans\n        return -1 if cnt else 0",
      "java": "class Solution {\n    public int orangesRotting(int[][] grid) {\n        int m = grid.length, n = grid[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        int cnt = 0;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (grid[i][j] == 1) {\n                    ++cnt;\n                } else if (grid[i][j] == 2) {\n                    q.offer(new int[] {i, j});\n                }\n            }\n        }\n        final int[] dirs = {-1, 0, 1, 0, -1};\n        for (int ans = 1; !q.isEmpty() && cnt > 0; ++ans) {\n            for (int k = q.size(); k > 0; --k) {\n                var p = q.poll();\n                for (int d = 0; d < 4; ++d) {\n                    int x = p[0] + dirs[d], y = p[1] + dirs[d + 1];\n                    if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 1) {\n                        grid[x][y] = 2;\n                        q.offer(new int[] {x, y});\n                        if (--cnt == 0) {\n                            return ans;\n                        }\n                    }\n                }\n            }\n        }\n        return cnt > 0 ? -1 : 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        queue<pair<int, int>> q;\n        int cnt = 0;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (grid[i][j] == 1) {\n                    ++cnt;\n                } else if (grid[i][j] == 2) {\n                    q.emplace(i, j);\n                }\n            }\n        }\n        const int dirs[5] = {-1, 0, 1, 0, -1};\n        for (int ans = 1; q.size() && cnt; ++ans) {\n            for (int k = q.size(); k; --k) {\n                auto [i, j] = q.front();\n                q.pop();\n                for (int d = 0; d < 4; ++d) {\n                    int x = i + dirs[d], y = j + dirs[d + 1];\n                    if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 1) {\n                        grid[x][y] = 2;\n                        q.emplace(x, y);\n                        if (--cnt == 0) {\n                            return ans;\n                        }\n                    }\n                }\n            }\n        }\n        return cnt > 0 ? -1 : 0;\n    }\n};"
    }
  },
  "max-consecutive-ones-iii": {
    "approach": "Sliding Window",
    "summary": "We can iterate through the array, using a variable cnt to record the current number of 0s in the window. When cnt > k, we move the left boundary of the window to the right by one position. After the iteration ends, the length of the window is the maximum number of consecutive 1s.",
    "intuition": "Checking every subarray for its number of zeros is O(n^2), which fails for n≤ 10^5. Flipping at most k zeros to maximize consecutive ones is the same as the longest window that contains at most k zeros. When the right end advances and the zero count exceeds k, the left end must advance to restore feasibility.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1004.Max%20Consecutive%20Ones%20III/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestOnes(self, nums: list[int], k: int) -> int:\n        l = cnt = 0\n        for x in nums:\n            cnt += x ^ 1\n            if cnt > k:\n                cnt -= nums[l] ^ 1\n                l += 1\n        return len(nums) - l",
      "java": "class Solution {\n    public int longestOnes(int[] nums, int k) {\n        int l = 0, cnt = 0;\n        for (int x : nums) {\n            cnt += x ^ 1;\n            if (cnt > k) {\n                cnt -= nums[l++] ^ 1;\n            }\n        }\n        return nums.length - l;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int longestOnes(vector<int>& nums, int k) {\n        int l = 0, cnt = 0;\n        for (int x : nums) {\n            cnt += x ^ 1;\n            if (cnt > k) {\n                cnt -= nums[l++] ^ 1;\n            }\n        }\n        return nums.size() - l;\n    }\n};"
    }
  },
  "customers-who-bought-all-products": {
    "approach": "Grouping and Subquery",
    "summary": "We can group the `Customer` table by `customer_id`, and then use the `HAVING` clause to filter out the customers who have not purchased all products. To do this, we can use a subquery to find the total number of distinct products, and then compare it with the number of distinct products purchased by each customer.",
    "intuition": "We need customers who bought every product in the catalog. After grouping by customer, the number of distinct products should equal the size of the product table. Group `Customer` by `customer_id` and compare `COUNT(DISTINCT product_key)` to a subquery that counts `Product`.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1045.Customers%20Who%20Bought%20All%20Products/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT customer_id\nFROM Customer\nGROUP BY 1\nHAVING COUNT(DISTINCT product_key) = (SELECT COUNT(1) FROM Product);"
    }
  },
  "product-sales-analysis-i": {
    "approach": "SQL Approach",
    "summary": "The result needs the year and price from sales together with the product name, joined on `product_id`. An inner join of `Sales` and `Product` selects `product_name, year, price`. `USING (product_id)` avoids repeating the join column.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1068.Product%20Sales%20Analysis%20I/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT product_name, year, price\nFROM Sales\nJOIN Product USING (product_id);"
    }
  },
  "product-sales-analysis-iii": {
    "approach": "SQL Approach",
    "summary": "For each product we need every sales row in its earliest year. Compute the minimum year per product, then fetch quantity and price for that year. A grouped subquery yields `(product_id, MIN(year))`; the outer query keeps `Sales` rows whose pair is in that set.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1070.Product%20Sales%20Analysis%20III/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    product_id,\n    year AS first_year,\n    quantity,\n    price\nFROM Sales\nWHERE\n    (product_id, year) IN (\n        SELECT\n            product_id,\n            MIN(year) AS year\n        FROM Sales\n        GROUP BY product_id\n    );"
    }
  },
  "greatest-common-divisor-of-strings": {
    "approach": "Math",
    "summary": "If a gcd string exists, then s_1+s_2=s_2+s_1. In that case the length of the longest gcd string is gcd(|s_1|,|s_2|).",
    "intuition": "Enumeration still tries many lengths. If a common divisor exists then s_1+s_2=s_2+s_1, and the longest length is gcd(|s_1|,|s_2|). We reject unequal concatenations and otherwise return the prefix of s_1 of that gcd length.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(m + n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1071.Greatest%20Common%20Divisor%20of%20Strings/README_EN.md",
    "code": {
      "python": "class Solution:\n    def gcdOfStrings(self, str1: str, str2: str) -> str:\n        if str1 + str2 != str2 + str1:\n            return ''\n        n = gcd(len(str1), len(str2))\n        return str1[:n]",
      "java": "class Solution {\n    public String gcdOfStrings(String str1, String str2) {\n        if (!(str1 + str2).equals(str2 + str1)) {\n            return \"\";\n        }\n        int len = gcd(str1.length(), str2.length());\n        return str1.substring(0, len);\n    }\n\n    private int gcd(int a, int b) {\n        return b == 0 ? a : gcd(b, a % b);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string gcdOfStrings(string str1, string str2) {\n        if (str1 + str2 != str2 + str1) return \"\";\n        int n = __gcd(str1.size(), str2.size());\n        return str1.substr(0, n);\n    }\n};"
    }
  },
  "project-employees-i": {
    "approach": "SQL Approach",
    "summary": "Average years per project come from `experience_years` of its members. The tables join on `employee_id`. After an inner join, group by `project_id` and average the years, rounded to two decimals. `ROUND(AVG(...), 2)` matches the required format.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1075.Project%20Employees%20I/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement\nSELECT project_id, ROUND(AVG(experience_years), 2) AS average_years\nFROM Project\nJOIN Employee USING (employee_id)\nGROUP BY 1;"
    }
  },
  "n-th-tribonacci-number": {
    "approach": "Dynamic Programming",
    "summary": "According to the recurrence relation given in the problem, we can use dynamic programming to solve it. We define three variables a, b, c to represent T_n-3, T_n-2, T_n-1, respectively, with initial values of 0, 1, 1. Then we decrease n to 0, updating the values of a, b, c each time, until n is 0, at which point the answer is a.",
    "intuition": "Tribonacci is a three-term recurrence. With n≤ 37, a linear scan is enough. Three rolling variables hold the last terms; after n updates the first variable is T_n, using constant extra space.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1137.N-th%20Tribonacci%20Number/README_EN.md",
    "code": {
      "python": "class Solution:\n    def tribonacci(self, n: int) -> int:\n        a, b, c = 0, 1, 1\n        for _ in range(n):\n            a, b, c = b, c, a + b + c\n        return a",
      "java": "class Solution {\n    public int tribonacci(int n) {\n        int a = 0, b = 1, c = 1;\n        while (n-- > 0) {\n            int d = a + b + c;\n            a = b;\n            b = c;\n            c = d;\n        }\n        return a;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int tribonacci(int n) {\n        long long a = 0, b = 1, c = 1;\n        while (n--) {\n            long long d = a + b + c;\n            a = b;\n            b = c;\n            c = d;\n        }\n        return (int) a;\n    }\n};"
    }
  },
  "user-activity-for-the-past-30-days-i": {
    "approach": "SQL Approach",
    "summary": "Count distinct users per day in the 30 days ending `2019-07-27`. The `WHERE` clause bounds the date window, then `GROUP BY` the day and `COUNT(DISTINCT user_id)`.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1141.User%20Activity%20for%20the%20Past%2030%20Days%20I/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT activity_date AS day, COUNT(DISTINCT user_id) AS active_users\nFROM Activity\nWHERE activity_date <= '2019-07-27' AND DATEDIFF('2019-07-27', activity_date) < 30\nGROUP BY 1;"
    }
  },
  "longest-common-subsequence": {
    "approach": "Dynamic Programming",
    "summary": "We define f[i][j] as the length of the longest common subsequence of the first i characters of text1 and the first j characters of text2. Therefore, the answer is f[m][n], where m and n are the lengths of text1 and text2, respectively.",
    "intuition": "A common subsequence need not be contiguous; enumerating subsequences is too costly. f[i][j] is the LCS of the two prefixes: matching last characters add one to f[i-1][j-1], otherwise take the better of dropping one character. Filling by prefix length uses only shorter prefixes.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        m, n = len(text1), len(text2)\n        f = [[0] * (n + 1) for _ in range(m + 1)]\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                if text1[i - 1] == text2[j - 1]:\n                    f[i][j] = f[i - 1][j - 1] + 1\n                else:\n                    f[i][j] = max(f[i - 1][j], f[i][j - 1])\n        return f[m][n]",
      "java": "class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        int m = text1.length(), n = text2.length();\n        int[][] f = new int[m + 1][n + 1];\n        for (int i = 1; i <= m; ++i) {\n            for (int j = 1; j <= n; ++j) {\n                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {\n                    f[i][j] = f[i - 1][j - 1] + 1;\n                } else {\n                    f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);\n                }\n            }\n        }\n        return f[m][n];\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        int m = text1.size(), n = text2.size();\n        int f[m + 1][n + 1];\n        memset(f, 0, sizeof f);\n        for (int i = 1; i <= m; ++i) {\n            for (int j = 1; j <= n; ++j) {\n                if (text1[i - 1] == text2[j - 1]) {\n                    f[i][j] = f[i - 1][j - 1] + 1;\n                } else {\n                    f[i][j] = max(f[i - 1][j], f[i][j - 1]);\n                }\n            }\n        }\n        return f[m][n];\n    }\n};"
    }
  },
  "article-views-i": {
    "approach": "SQL Approach",
    "summary": "Self-views are rows with `author_id = viewer_id`. Filter them, `DISTINCT` the author ids, and sort.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1148.Article%20Views%20I/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT DISTINCT author_id AS id\nFROM Views\nWHERE author_id = viewer_id\nORDER BY 1;"
    }
  },
  "maximum-level-sum-of-a-binary-tree": {
    "approach": "BFS",
    "summary": "We use BFS to traverse level by level, calculating the sum of nodes at each level, and find the level with the maximum sum. If there are multiple levels with the maximum sum, return the smallest level number. Specifically, we use a queue q to store the nodes of the current level.",
    "intuition": "Level index and level sum match a level-order scan. BFS sums every node in the current queue, records the level when the sum strictly improves, and leaves ties untouched so the smaller index remains. The tree is visited once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1161.Maximum%20Level%20Sum%20of%20a%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def maxLevelSum(self, root: Optional[TreeNode]) -> int:\n        q = deque([root])\n        mx = -inf\n        i = 0\n        while q:\n            i += 1\n            s = 0\n            for _ in range(len(q)):\n                node = q.popleft()\n                s += node.val\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            if mx < s:\n                mx = s\n                ans = i\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int maxLevelSum(TreeNode root) {\n        Deque<TreeNode> q = new ArrayDeque<>();\n        q.offer(root);\n        int mx = Integer.MIN_VALUE;\n        int i = 0;\n        int ans = 0;\n        while (!q.isEmpty()) {\n            ++i;\n            int s = 0;\n            for (int n = q.size(); n > 0; --n) {\n                TreeNode node = q.pollFirst();\n                s += node.val;\n                if (node.left != null) {\n                    q.offer(node.left);\n                }\n                if (node.right != null) {\n                    q.offer(node.right);\n                }\n            }\n            if (mx < s) {\n                mx = s;\n                ans = i;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int maxLevelSum(TreeNode* root) {\n        queue<TreeNode*> q{{root}};\n        int mx = INT_MIN;\n        int ans = 0;\n        int i = 0;\n        while (!q.empty()) {\n            ++i;\n            int s = 0;\n            for (int n = q.size(); n; --n) {\n                root = q.front();\n                q.pop();\n                s += root->val;\n                if (root->left) {\n                    q.push(root->left);\n                }\n                if (root->right) {\n                    q.push(root->right);\n                }\n            }\n            if (mx < s) {\n                mx = s;\n                ans = i;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "product-price-at-a-given-date": {
    "approach": "Subquery + Join",
    "summary": "We can use a subquery to find the price of the last price change for each product before the given date, and record it in the `P` table. Then, we can find all `product_id`s in the `T` table. Finally, we can left join the `T` table with the `P` table on `product_id` to get the final result.",
    "intuition": "Each product keeps the last price change on or before 2019-08-16, or 10 if none. A subquery takes `MAX(change_date)` in that window per product and joins back for the price. The distinct product list left-joins that result so missing prices become 10.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1164.Product%20Price%20at%20a%20Given%20Date/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nWITH\n    T AS (SELECT DISTINCT product_id FROM Products),\n    P AS (\n        SELECT product_id, new_price AS price\n        FROM Products\n        WHERE\n            (product_id, change_date) IN (\n                SELECT product_id, MAX(change_date) AS change_date\n                FROM Products\n                WHERE change_date <= '2019-08-16'\n                GROUP BY 1\n            )\n    )\nSELECT product_id, IFNULL(price, 10) AS price\nFROM T\nLEFT JOIN P USING (product_id);"
    }
  },
  "immediate-food-delivery-ii": {
    "approach": "Subquery",
    "summary": "We can use a subquery to first find the first order of each user, and then calculate the proportion of instant orders.",
    "intuition": "Only each customer's first order counts. A subquery takes `MIN(order_date)` per `customer_id`; the outer query keeps those rows and averages the date-equality flag times 100.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1174.Immediate%20Food%20Delivery%20II/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT ROUND(AVG(order_date = customer_pref_delivery_date) * 100, 2) AS immediate_percentage\nFROM Delivery\nWHERE\n    (customer_id, order_date) IN (\n        SELECT customer_id, MIN(order_date)\n        FROM Delivery\n        GROUP BY 1\n    );"
    }
  },
  "monthly-transactions-i": {
    "approach": "Grouping and Aggregation",
    "summary": "We can first group by month and country, and then use the `COUNT` and `SUM` functions to respectively calculate the number of transactions, the number of approved transactions, the total amount, and the total amount of approved transactions for each group.",
    "intuition": "Aggregate counts and amounts by year-month and country. `DATE_FORMAT` yields the month; `GROUP BY` those two keys, then `COUNT` and conditional `SUM` cover all rows versus `approved` rows.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1193.Monthly%20Transactions%20I/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    DATE_FORMAT(trans_date, '%Y-%m') AS month,\n    country,\n    COUNT(1) AS trans_count,\n    SUM(state = 'approved') AS approved_count,\n    SUM(amount) AS trans_total_amount,\n    SUM(IF(state = 'approved', amount, 0)) AS approved_total_amount\nFROM Transactions\nGROUP BY 1, 2;"
    }
  },
  "last-person-to-fit-in-the-bus": {
    "approach": "SQL Approach",
    "summary": "Boarding order is fixed by turn. A person fits iff the prefix sum of weights up to that person is at most 1000. A self-join pairs each person with everyone who boarded no later, HAVING keeps those still under the limit, and the largest turn is the last person who fits.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1204.Last%20Person%20to%20Fit%20in%20the%20Bus/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT a.person_name\nFROM\n    Queue AS a,\n    Queue AS b\nWHERE a.turn >= b.turn\nGROUP BY a.person_id\nHAVING SUM(b.weight) <= 1000\nORDER BY a.turn DESC\nLIMIT 1;"
    }
  },
  "unique-number-of-occurrences": {
    "approach": "Hash Table",
    "summary": "We use a hash table cnt to count the frequency of each number in the array arr, and then use another hash table vis to count the types of frequencies. Finally, we check whether the sizes of cnt and vis are equal.",
    "intuition": "With n ≤ 1000 it suffices to count each value and test that those frequencies are unique. One pass builds the counts; a set of the frequencies has the same size as the number of distinct values iff every frequency appears once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1207.Unique%20Number%20of%20Occurrences/README_EN.md",
    "code": {
      "python": "class Solution:\n    def uniqueOccurrences(self, arr: list[int]) -> bool:\n        cnt = Counter(arr)\n        return len(set(cnt.values())) == len(cnt)",
      "java": "class Solution {\n    public boolean uniqueOccurrences(int[] arr) {\n        Map<Integer, Integer> cnt = new HashMap<>();\n        for (int x : arr) {\n            cnt.merge(x, 1, Integer::sum);\n        }\n        return new HashSet<>(cnt.values()).size() == cnt.size();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool uniqueOccurrences(vector<int>& arr) {\n        unordered_map<int, int> cnt;\n        for (int& x : arr) {\n            ++cnt[x];\n        }\n        unordered_set<int> vis;\n        for (auto& [_, v] : cnt) {\n            if (vis.count(v)) {\n                return false;\n            }\n            vis.insert(v);\n        }\n        return true;\n    }\n};"
    }
  },
  "queries-quality-and-percentage": {
    "approach": "Grouping and Aggregation",
    "summary": "Group by query_name, compute `quality` with `AVG(rating / position)`, and compute the poor-query rate with `AVG(rating < 3)`. Round both values to two decimal places, and drop null query names with `WHERE query_name IS NOT NULL`.",
    "intuition": "Quality is the average of rating/position; the poor-query rate is the fraction with rating < 3. Both are scalars per query name, so we GROUP BY\\ query_name, take AVG of the ratio and of the boolean, and ROUND to two decimals. Null query names are dropped.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1211.Queries%20Quality%20and%20Percentage/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    query_name,\n    ROUND(AVG(rating / position), 2) AS quality,\n    ROUND(AVG(rating < 3) * 100, 2) AS poor_query_percentage\nFROM Queries\nWHERE query_name IS NOT NULL\nGROUP BY 1;"
    }
  },
  "average-selling-price": {
    "approach": "Left Join + Grouping",
    "summary": "We can use a left join to join the Prices table and the UnitsSold table on `product_id`, and the condition that `purchase_date` is between `start_date` and `end_date`. Then, we can use `GROUP BY` to group by `product_id` for aggregation, and use the `AVG` function to calculate the average price.",
    "intuition": "Average price is Σ price× units / Σ units, and prices have date ranges. A left join of Prices to UnitsSold keeps purchases whose date lies in [start,end] for that product, including products with no sales. Grouping by product, IFNULL turns a null weighted mean into 0. The join enforces the date window;",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1251.Average%20Selling%20Price/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    p.product_id,\n    IFNULL(ROUND(SUM(price * units) / SUM(units), 2), 0) AS average_price\nFROM Prices AS p\nLEFT JOIN UnitsSold AS u\n    ON p.product_id = u.product_id AND purchase_date BETWEEN start_date AND end_date\nGROUP BY 1;"
    }
  },
  "search-suggestions-system": {
    "approach": "Sorting + Trie",
    "summary": "The problem requires that after each letter of the input searchWord, recommend up to three products from the `products` array that have the same prefix as searchWord. If there are more than three products with the same prefix that can be recommended, return the three with the smallest lexicographic order.",
    "intuition": "After each extra letter we want the three lexicographically smallest products with that prefix. There are 1000 products: sort, then insert into a trie, each node keeping at most three indices in insertion order — the top three for that prefix. Walking searchWord maps those index lists back to names.",
    "timeComplexity": "O(L log n + m)",
    "spaceComplexity": "O(L)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1268.Search%20Suggestions%20System/README_EN.md",
    "code": {
      "python": "class Trie:\n    def __init__(self):\n        self.children: list[Union[Trie, None]] = [None] * 26\n        self.v: list[int] = []\n\n    def insert(self, w, i):\n        node = self\n        for c in w:\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                node.children[idx] = Trie()\n            node = node.children[idx]\n            if len(node.v) < 3:\n                node.v.append(i)\n\n    def search(self, w):\n        node = self\n        ans = [[] for _ in range(len(w))]\n        for i, c in enumerate(w):\n            idx = ord(c) - ord('a')\n            if node.children[idx] is None:\n                break\n            node = node.children[idx]\n            ans[i] = node.v\n        return ans\n\n\nclass Solution:\n    def suggestedProducts(\n        self, products: list[str], searchWord: str\n    ) -> list[list[str]]:\n        products.sort()\n        trie = Trie()\n        for i, w in enumerate(products):\n            trie.insert(w, i)\n        return [[products[i] for i in v] for v in trie.search(searchWord)]",
      "java": "class Trie {\n    Trie[] children = new Trie[26];\n    List<Integer> v = new ArrayList<>();\n\n    public void insert(String w, int i) {\n        Trie node = this;\n        for (int j = 0; j < w.length(); ++j) {\n            int idx = w.charAt(j) - 'a';\n            if (node.children[idx] == null) {\n                node.children[idx] = new Trie();\n            }\n            node = node.children[idx];\n            if (node.v.size() < 3) {\n                node.v.add(i);\n            }\n        }\n    }\n\n    public List<Integer>[] search(String w) {\n        Trie node = this;\n        int n = w.length();\n        List<Integer>[] ans = new List[n];\n        Arrays.setAll(ans, k -> new ArrayList<>());\n        for (int i = 0; i < n; ++i) {\n            int idx = w.charAt(i) - 'a';\n            if (node.children[idx] == null) {\n                break;\n            }\n            node = node.children[idx];\n            ans[i] = node.v;\n        }\n        return ans;\n    }\n}\n\nclass Solution {\n    public List<List<String>> suggestedProducts(String[] products, String searchWord) {\n        Arrays.sort(products);\n        Trie trie = new Trie();\n        for (int i = 0; i < products.length; ++i) {\n            trie.insert(products[i], i);\n        }\n        List<List<String>> ans = new ArrayList<>();\n        for (var v : trie.search(searchWord)) {\n            List<String> t = new ArrayList<>();\n            for (int i : v) {\n                t.add(products[i]);\n            }\n            ans.add(t);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Trie {\npublic:\n    void insert(string& w, int i) {\n        Trie* node = this;\n        for (int j = 0; j < w.size(); ++j) {\n            int idx = w[j] - 'a';\n            if (!node->children[idx]) {\n                node->children[idx] = new Trie();\n            }\n            node = node->children[idx];\n            if (node->v.size() < 3) {\n                node->v.push_back(i);\n            }\n        }\n    }\n\n    vector<vector<int>> search(string& w) {\n        Trie* node = this;\n        int n = w.size();\n        vector<vector<int>> ans(n);\n        for (int i = 0; i < w.size(); ++i) {\n            int idx = w[i] - 'a';\n            if (!node->children[idx]) {\n                break;\n            }\n            node = node->children[idx];\n            ans[i] = move(node->v);\n        }\n        return ans;\n    }\n\nprivate:\n    vector<Trie*> children = vector<Trie*>(26);\n    vector<int> v;\n};\n\nclass Solution {\npublic:\n    vector<vector<string>> suggestedProducts(vector<string>& products, string searchWord) {\n        sort(products.begin(), products.end());\n        Trie* trie = new Trie();\n        for (int i = 0; i < products.size(); ++i) {\n            trie->insert(products[i], i);\n        }\n        vector<vector<string>> ans;\n        for (auto& v : trie->search(searchWord)) {\n            vector<string> t;\n            for (int i : v) {\n                t.push_back(products[i]);\n            }\n            ans.push_back(move(t));\n        }\n        return ans;\n    }\n};"
    }
  },
  "students-and-examinations": {
    "approach": "Two Joins + Grouping",
    "summary": "We can first join the `Students` table and the `Subjects` table to obtain all combinations of students and subjects, and then join the `Examinations` table with the condition of `student_id` and `subject_name`. This way, we can get the number of times each student has taken each subject's test.",
    "intuition": "We count exams per student per subject, including zeros. A Cartesian product of students and subjects left-joins exam rows and groups by student and subject. The left join keeps combinations with no exam; COUNT turns a null join into zero.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1280.Students%20and%20Examinations/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT student_id, student_name, subject_name, COUNT(e.student_id) AS attended_exams\nFROM Students\nJOIN Subjects\nLEFT JOIN Examinations AS e USING (student_id, subject_name)\nGROUP BY 1, 3\nORDER BY 1, 3;"
    }
  },
  "minimum-flips-to-make-a-or-b-equal-to-c": {
    "approach": "Bit Manipulation",
    "summary": "We can enumerate each bit of the binary representation of a, b, and c, denoted as x, y, and z respectively. If the bitwise OR operation result of x and y is different from z, we then check if both x and y are 1. If so, we need to flip twice, otherwise, we only need to flip once. We accumulate all the required flip times.",
    "intuition": "We want the fewest bit flips so that a∨ b=c. Bits are independent, so we never search over integers. If c's bit is 0, every 1 in a or b must flip; if it is 1, we flip once only when both bits are 0. Summing over 32 bits is enough.",
    "timeComplexity": "O(log M)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1318.Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minFlips(self, a: int, b: int, c: int) -> int:\n        ans = 0\n        for i in range(32):\n            x, y, z = a >> i & 1, b >> i & 1, c >> i & 1\n            ans += x + y if z == 0 else int(x == 0 and y == 0)\n        return ans",
      "java": "class Solution {\n    public int minFlips(int a, int b, int c) {\n        int ans = 0;\n        for (int i = 0; i < 32; ++i) {\n            int x = a >> i & 1, y = b >> i & 1, z = c >> i & 1;\n            ans += z == 0 ? x + y : (x == 0 && y == 0 ? 1 : 0);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minFlips(int a, int b, int c) {\n        int ans = 0;\n        for (int i = 0; i < 32; ++i) {\n            int x = a >> i & 1, y = b >> i & 1, z = c >> i & 1;\n            ans += z == 0 ? x + y : (x == 0 && y == 0 ? 1 : 0);\n        }\n        return ans;\n    }\n};"
    }
  },
  "restaurant-growth": {
    "approach": "SQL Approach",
    "summary": "Each date needs the sum and daily average over the inclusive 7-day window ending that day, and the window must be full. Aggregate amount by day, then a ROWS 6 PRECEDING window sum along the ordered dates, dropping the first six ranks, yields every valid seven-day average.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1321.Restaurant%20Growth/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nWITH\n    t AS (\n        SELECT\n            visited_on,\n            SUM(amount) OVER (\n                ORDER BY visited_on\n                ROWS 6 PRECEDING\n            ) AS amount,\n            RANK() OVER (ORDER BY visited_on) AS rk\n        FROM (\n            SELECT visited_on, SUM(amount) AS amount\n            FROM Customer\n            GROUP BY visited_on\n        ) AS tt\n    )\nSELECT visited_on, amount, ROUND(amount / 7, 2) AS average_amount\nFROM t\nWHERE rk > 6\nORDER BY visited_on;"
    }
  },
  "list-the-products-ordered-in-a-period": {
    "approach": "SQL Approach",
    "summary": "We need product names whose February 2020 order units are at least 100. Join orders to products, keep that month with a date format filter, sum unit per product, and retain rows whose total meets the threshold via HAVING.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1327.List%20the%20Products%20Ordered%20in%20a%20Period/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT product_name, SUM(unit) AS unit\nFROM Orders AS o\nJOIN Products AS p ON o.product_id = p.product_id\nWHERE DATE_FORMAT(order_date, '%Y-%m') = '2020-02'\nGROUP BY o.product_id\nHAVING unit >= 100;"
    }
  },
  "movie-rating": {
    "approach": "SQL Approach",
    "summary": "Two scalars stacked as one column: the user with the most ratings (lexicographically smallest on a tie) and the February 2020 movie with the highest average (same tie-break). Each side is a join, group, order, and LIMIT 1; UNION ALL concatenates them.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1341.Movie%20Rating/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\n(\n    SELECT name AS results\n    FROM Users\n    JOIN MovieRating USING (user_id)\n    GROUP BY user_id\n    ORDER BY COUNT(1) DESC, name\n    LIMIT 1\n)\nUNION ALL\n(\n    SELECT title\n    FROM MovieRating\n    JOIN Movies USING (movie_id)\n    WHERE DATE_FORMAT(created_at, '%Y-%m') = '2020-02'\n    GROUP BY movie_id\n    ORDER BY AVG(rating) DESC, title\n    LIMIT 1\n);"
    }
  },
  "longest-zigzag-path-in-a-binary-tree": {
    "approach": "Optimal Approach",
    "summary": "A zigzag must alternate left and right while descending. Restarting from every node and direction repeats subtrees. DFS carries the length already obtained if the last step was left (l) or right (r). The left child continues with r+1 and resets the right length; the right child is symmetric. A global maximum is kept.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1372.Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def longestZigZag(self, root: TreeNode) -> int:\n        def dfs(root, l, r):\n            if root is None:\n                return\n            nonlocal ans\n            ans = max(ans, l, r)\n            dfs(root.left, r + 1, 0)\n            dfs(root.right, 0, l + 1)\n\n        ans = 0\n        dfs(root, 0, 0)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private int ans;\n\n    public int longestZigZag(TreeNode root) {\n        dfs(root, 0, 0);\n        return ans;\n    }\n\n    private void dfs(TreeNode root, int l, int r) {\n        if (root == null) {\n            return;\n        }\n        ans = Math.max(ans, Math.max(l, r));\n        dfs(root.left, r + 1, 0);\n        dfs(root.right, 0, l + 1);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int ans = 0;\n\n    int longestZigZag(TreeNode* root) {\n        dfs(root, 0, 0);\n        return ans;\n    }\n\n    void dfs(TreeNode* root, int l, int r) {\n        if (!root) return;\n        ans = max(ans, max(l, r));\n        dfs(root->left, r + 1, 0);\n        dfs(root->right, 0, l + 1);\n    }\n};"
    }
  },
  "replace-employee-id-with-the-unique-identifier": {
    "approach": "SQL Approach",
    "summary": "Attach each employee's name to their unique_id, or null if none exists. A left join keeps employees without an id, leaving unique_id null.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1378.Replace%20Employee%20ID%20With%20The%20Unique%20Identifier/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT unique_id, name\nFROM Employees\nLEFT JOIN EmployeeUNI USING (id);"
    }
  },
  "kids-with-the-greatest-number-of-candies": {
    "approach": "Optimal Approach",
    "summary": "n≤ 100. Compute the current maximum mx, then test whether each child plus the extra candies is at least mx. No need to simulate giving.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1431.Kids%20With%20the%20Greatest%20Number%20of%20Candies/README_EN.md",
    "code": {
      "python": "class Solution:\n    def kidsWithCandies(self, candies: list[int], extraCandies: int) -> list[bool]:\n        mx = max(candies)\n        return [candy + extraCandies >= mx for candy in candies]",
      "java": "class Solution {\n    public List<Boolean> kidsWithCandies(int[] candies, int extraCandies) {\n        int mx = 0;\n        for (int candy : candies) {\n            mx = Math.max(mx, candy);\n        }\n        List<Boolean> res = new ArrayList<>();\n        for (int candy : candies) {\n            res.add(candy + extraCandies >= mx);\n        }\n        return res;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<bool> kidsWithCandies(vector<int>& candies, int extraCandies) {\n        int mx = *max_element(candies.begin(), candies.end());\n        vector<bool> res;\n        for (int candy : candies) {\n            res.push_back(candy + extraCandies >= mx);\n        }\n        return res;\n    }\n};"
    }
  },
  "count-good-nodes-in-binary-tree": {
    "approach": "Optimal Approach",
    "summary": "A node is good if nothing larger appears on the path from the root. n≤ 10^5. DFS carries the path maximum mx; count the node when its value is at least mx, then update mx.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1448.Count%20Good%20Nodes%20in%20Binary%20Tree/README_EN.md",
    "code": {
      "python": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\nclass Solution:\n    def goodNodes(self, root: TreeNode) -> int:\n        def dfs(root: TreeNode, mx: int):\n            if root is None:\n                return\n            nonlocal ans\n            if mx <= root.val:\n                ans += 1\n                mx = root.val\n            dfs(root.left, mx)\n            dfs(root.right, mx)\n\n        ans = 0\n        dfs(root, -1000000)\n        return ans",
      "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    private int ans = 0;\n\n    public int goodNodes(TreeNode root) {\n        dfs(root, -100000);\n        return ans;\n    }\n\n    private void dfs(TreeNode root, int mx) {\n        if (root == null) {\n            return;\n        }\n        if (mx <= root.val) {\n            ++ans;\n            mx = root.val;\n        }\n        dfs(root.left, mx);\n        dfs(root.right, mx);\n    }\n}",
      "cpp": "/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass Solution {\npublic:\n    int goodNodes(TreeNode* root) {\n        int ans = 0;\n        function<void(TreeNode*, int)> dfs = [&](TreeNode* root, int mx) {\n            if (!root) {\n                return;\n            }\n            if (mx <= root->val) {\n                ++ans;\n                mx = root->val;\n            }\n            dfs(root->left, mx);\n            dfs(root->right, mx);\n        };\n        dfs(root, -1e6);\n        return ans;\n    }\n};"
    }
  },
  "maximum-number-of-vowels-in-a-substring-of-given-length": {
    "approach": "Sliding Window",
    "summary": "First, we count the number of vowels in the first k characters, denoted as cnt, and initialize the answer ans as cnt. Then we start traversing the string from k. For each iteration, we add the current character to the window. If the current character is a vowel, we increment cnt. We remove the first character from the window.",
    "intuition": "We want the most vowels in any length-k window. n≤ 10^5, so count the first k characters, then add/remove one character as the window slides.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1456.Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxVowels(self, s: str, k: int) -> int:\n        vowels = set(\"aeiou\")\n        ans = cnt = sum(c in vowels for c in s[:k])\n        for i in range(k, len(s)):\n            cnt += int(s[i] in vowels) - int(s[i - k] in vowels)\n            ans = max(ans, cnt)\n        return ans",
      "java": "class Solution {\n    public int maxVowels(String s, int k) {\n        int cnt = 0;\n        for (int i = 0; i < k; ++i) {\n            if (isVowel(s.charAt(i))) {\n                ++cnt;\n            }\n        }\n        int ans = cnt;\n        for (int i = k; i < s.length(); ++i) {\n            if (isVowel(s.charAt(i))) {\n                ++cnt;\n            }\n            if (isVowel(s.charAt(i - k))) {\n                --cnt;\n            }\n            ans = Math.max(ans, cnt);\n        }\n        return ans;\n    }\n\n    private boolean isVowel(char c) {\n        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxVowels(string s, int k) {\n        auto isVowel = [](char c) {\n            return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';\n        };\n        int cnt = count_if(s.begin(), s.begin() + k, isVowel);\n        int ans = cnt;\n        for (int i = k; i < s.size(); ++i) {\n            cnt += isVowel(s[i]) - isVowel(s[i - k]);\n            ans = max(ans, cnt);\n        }\n        return ans;\n    }\n};"
    }
  },
  "reorder-routes-to-make-all-paths-lead-to-the-city-zero": {
    "approach": "DFS",
    "summary": "The route map given in the problem has n nodes and n-1 edges. If we ignore the direction of the edges, then these n nodes form a tree. The problem requires us to change the direction of some edges so that each node can reach node 0. We might as well consider starting from node 0 and reaching all other nodes.",
    "intuition": "Ignoring direction, the graph is a tree; every city must reach 0. Walking outward from 0, an original forward edge must be reversed. Store cost 1 with the given direction and 0 with the reverse, then DFS the costs.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1466.Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero/README_EN.md",
    "code": {
      "python": "class Solution:\n    def minReorder(self, n: int, connections: list[list[int]]) -> int:\n        def dfs(a: int, fa: int) -> int:\n            return sum(c + dfs(b, a) for b, c in g[a] if b != fa)\n\n        g = [[] for _ in range(n)]\n        for a, b in connections:\n            g[a].append((b, 1))\n            g[b].append((a, 0))\n        return dfs(0, -1)",
      "java": "class Solution {\n    private List<int[]>[] g;\n\n    public int minReorder(int n, int[][] connections) {\n        g = new List[n];\n        Arrays.setAll(g, k -> new ArrayList<>());\n        for (var e : connections) {\n            int a = e[0], b = e[1];\n            g[a].add(new int[] {b, 1});\n            g[b].add(new int[] {a, 0});\n        }\n        return dfs(0, -1);\n    }\n\n    private int dfs(int a, int fa) {\n        int ans = 0;\n        for (var e : g[a]) {\n            int b = e[0], c = e[1];\n            if (b != fa) {\n                ans += c + dfs(b, a);\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int minReorder(int n, vector<vector<int>>& connections) {\n        vector<pair<int, int>> g[n];\n        for (auto& e : connections) {\n            int a = e[0], b = e[1];\n            g[a].emplace_back(b, 1);\n            g[b].emplace_back(a, 0);\n        }\n        function<int(int, int)> dfs = [&](int a, int fa) {\n            int ans = 0;\n            for (auto& [b, c] : g[a]) {\n                if (b != fa) {\n                    ans += c + dfs(b, a);\n                }\n            }\n            return ans;\n        };\n        return dfs(0, -1);\n    }\n};"
    }
  },
  "group-sold-products-by-the-date": {
    "approach": "SQL Approach",
    "summary": "Per day we need the number of distinct products and a sorted name list. `GROUP BY sell_date` with `COUNT(DISTINCT product)` and `GROUP_CONCAT(DISTINCT product)` produces both.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1484.Group%20Sold%20Products%20By%20The%20Date/README_EN.md",
    "code": {
      "sql": "SELECT\n    sell_date,\n    COUNT(DISTINCT product) AS num_sold,\n    GROUP_CONCAT(DISTINCT product) AS products\nFROM Activities\nGROUP BY sell_date\nORDER BY sell_date;"
    }
  },
  "longest-subarray-of-1s-after-deleting-one-element": {
    "approach": "Enumeration",
    "summary": "We can enumerate each position i to be deleted, then calculate the number of consecutive 1s on the left and right, and finally take the maximum value. Specifically, we use two arrays left and right of length n+1, where left[i] represents the number of consecutive 1s ending with nums[i-1], and right[i] represents the number of consecutive…",
    "intuition": "Exactly one element is deleted, so the answer is the ones immediately left of i plus those immediately right. n≤ 10^5. Precompute longest ones ending before i and starting after i, then maximize over the deleted index.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1493.Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element/README_EN.md",
    "code": {
      "python": "class Solution:\n    def longestSubarray(self, nums: list[int]) -> int:\n        n = len(nums)\n        left = [0] * (n + 1)\n        right = [0] * (n + 1)\n        for i, x in enumerate(nums, 1):\n            if x:\n                left[i] = left[i - 1] + 1\n        for i in range(n - 1, -1, -1):\n            if nums[i]:\n                right[i] = right[i + 1] + 1\n        return max(left[i] + right[i + 1] for i in range(n))",
      "java": "class Solution {\n    public int longestSubarray(int[] nums) {\n        int n = nums.length;\n        int[] left = new int[n + 1];\n        int[] right = new int[n + 1];\n        for (int i = 1; i <= n; ++i) {\n            if (nums[i - 1] == 1) {\n                left[i] = left[i - 1] + 1;\n            }\n        }\n        for (int i = n - 1; i >= 0; --i) {\n            if (nums[i] == 1) {\n                right[i] = right[i + 1] + 1;\n            }\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans = Math.max(ans, left[i] + right[i + 1]);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int longestSubarray(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> left(n + 1);\n        vector<int> right(n + 1);\n        for (int i = 1; i <= n; ++i) {\n            if (nums[i - 1]) {\n                left[i] = left[i - 1] + 1;\n            }\n        }\n        for (int i = n - 1; ~i; --i) {\n            if (nums[i]) {\n                right[i] = right[i + 1] + 1;\n            }\n        }\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans = max(ans, left[i] + right[i + 1]);\n        }\n        return ans;\n    }\n};"
    }
  },
  "find-users-with-valid-e-mails": {
    "approach": "REGEXP Pattern Matching",
    "summary": "We can use a regular expression to match valid email formats. The expression ensures that the username part meets the required rules and that the domain is fixed as `@leetcode.com`.",
    "intuition": "A valid address must start with a letter, continue with letters, digits, underscores, dots, or hyphens, and end with @leetcode.com. Hand-written character checks branch heavily and miss edge cases, while the rule is a regular language. The pattern `^[A-Za-z][A-Za-z0-9_.-]*@leetcode\\.com` matches the whole string.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1517.Find%20Users%20With%20Valid%20E-Mails/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT *\nFROM Users\nWHERE mail REGEXP '^[a-zA-Z][a-zA-Z0-9_.-]*@leetcode\\\\.com$' AND BINARY mail LIKE '%@leetcode.com';"
    }
  },
  "patients-with-a-condition": {
    "approach": "SQL Approach",
    "summary": "We need patients whose condition list contains a code with prefix DIAB1. Codes are space-separated; a bare LIKE\\ %DIAB1% would also match DIAB10. A matching code is either at the start (DIAB1%) or after a space (%\\ DIAB1%). The disjunction of those two prefix tests keeps the intended rows without catching a longer code.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1527.Patients%20With%20a%20Condition/README_EN.md",
    "code": {
      "sql": "SELECT\n    patient_id,\n    patient_name,\n    conditions\nFROM patients\nWHERE conditions LIKE 'DIAB1%' OR conditions LIKE '% DIAB1%';"
    }
  },
  "customer-who-visited-but-did-not-make-any-transactions": {
    "approach": "Subquery + Grouping",
    "summary": "We can use a subquery to first find all visit_ids that have not made any transactions, and then group by `customer_id` to count the number of times each customer has not made any transactions.",
    "intuition": "Count, per customer, visits that have no transaction. Purchases live in another table, so we need visits without a matching row. A subquery lists every visit_id that appears in Transactions; the outer query keeps the complement and groups by customer.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1581.Customer%20Who%20Visited%20but%20Did%20Not%20Make%20Any%20Transactions/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT customer_id, COUNT(1) AS count_no_trans\nFROM Visits\nWHERE visit_id NOT IN (SELECT visit_id FROM Transactions)\nGROUP BY 1;"
    }
  },
  "percentage-of-users-attended-a-contest": {
    "approach": "Grouping and Subquery",
    "summary": "We can group the `Register` table by `contest_id` and count the number of registrations for each contest. The registration rate of each contest is the number of registrations divided by the total number of registrations.",
    "intuition": "The percentage is registrants of one contest over the number of users. The denominator does not depend on the group, so a scalar subquery is enough. Group Register by contest_id, divide by (SELECT COUNT(1)\\ FROM Users), round to two decimals, and order by percentage descending then id ascending.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1633.Percentage%20of%20Users%20Attended%20a%20Contest/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    contest_id,\n    ROUND(COUNT(1) * 100 / (SELECT COUNT(1) FROM Users), 2) AS percentage\nFROM Register\nGROUP BY 1\nORDER BY 2 DESC, 1;"
    }
  },
  "determine-if-two-strings-are-close": {
    "approach": "Counting + Sorting",
    "summary": "According to the problem description, two strings are close if they meet the following two conditions simultaneously: 1. The strings `word1` and `word2` must contain the same types of letters. 2. The arrays obtained by sorting the counts of all characters in `word1` and `word2` must be the same.",
    "intuition": "Swapping two characters and renaming one letter globally preserve the set of letters and the multiset of frequencies (the latter up to permuting values among those letters). Hence the strings are close iff they use the same letters and their frequency lists match after sorting.",
    "timeComplexity": "O(m + n + C log C)",
    "spaceComplexity": "O(C)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1657.Determine%20if%20Two%20Strings%20Are%20Close/README_EN.md",
    "code": {
      "python": "class Solution:\n    def closeStrings(self, word1: str, word2: str) -> bool:\n        cnt1, cnt2 = Counter(word1), Counter(word2)\n        return sorted(cnt1.values()) == sorted(cnt2.values()) and set(\n            cnt1.keys()\n        ) == set(cnt2.keys())",
      "java": "class Solution {\n    public boolean closeStrings(String word1, String word2) {\n        int[] cnt1 = new int[26];\n        int[] cnt2 = new int[26];\n        for (int i = 0; i < word1.length(); ++i) {\n            ++cnt1[word1.charAt(i) - 'a'];\n        }\n        for (int i = 0; i < word2.length(); ++i) {\n            ++cnt2[word2.charAt(i) - 'a'];\n        }\n        for (int i = 0; i < 26; ++i) {\n            if ((cnt1[i] == 0) != (cnt2[i] == 0)) {\n                return false;\n            }\n        }\n        Arrays.sort(cnt1);\n        Arrays.sort(cnt2);\n        return Arrays.equals(cnt1, cnt2);\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool closeStrings(string word1, string word2) {\n        int cnt1[26]{};\n        int cnt2[26]{};\n        for (char& c : word1) {\n            ++cnt1[c - 'a'];\n        }\n        for (char& c : word2) {\n            ++cnt2[c - 'a'];\n        }\n        for (int i = 0; i < 26; ++i) {\n            if ((cnt1[i] == 0) != (cnt2[i] == 0)) {\n                return false;\n            }\n        }\n        sort(cnt1, cnt1 + 26);\n        sort(cnt2, cnt2 + 26);\n        return equal(cnt1, cnt1 + 26, cnt2);\n    }\n};"
    }
  },
  "average-time-of-process-per-machine": {
    "approach": "Grouping and Aggregation",
    "summary": "We can group by `machine_id` and use the `AVG` function to calculate the average time consumption of all process tasks on each machine. Since each process task on the machine has a pair of start and end timestamps, the time consumption of each process task can be calculated by subtracting the start timestamp from the end timestamp.",
    "intuition": "Processes come in start/end pairs per machine; the mean duration is the average of (end-start). Grouping by machine_id, negating starts and averaging, yields half the difference, so we multiply by 2. A CASE WHEN supplies the sign; AVG is then ROUNDed to three decimals.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1661.Average%20Time%20of%20Process%20per%20Machine/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    machine_id,\n    ROUND(\n        AVG(\n            CASE\n                WHEN activity_type = 'start' THEN -timestamp\n                ELSE timestamp\n            END\n        ) * 2,\n        3\n    ) AS processing_time\nFROM Activity\nGROUP BY 1;"
    }
  },
  "fix-names-in-a-table": {
    "approach": "SQL Approach",
    "summary": "Names must have a capital first letter and lowercase remainder. Concatenate UPPER(LEFT(name,1)) with LOWER(SUBSTRING(name,2)), then order by user_id.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1667.Fix%20Names%20in%20a%20Table/README_EN.md",
    "code": {
      "sql": "SELECT\n    user_id,\n    CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name\nFROM users\nORDER BY user_id;"
    }
  },
  "max-number-of-k-sum-pairs": {
    "approach": "Sorting",
    "summary": "We sort nums. Then l and r point to the first and last elements of nums respectively, and we compare the sum s of the two integers with k. - If s = k, it means that we have found two integers whose sum is k. We increment the answer and then move l and r towards the middle; - If s > k, then we move the r pointer to the left;",
    "intuition": "Pairs must sum to k and each value is used once. n is 10^5; after sorting, two pointers pair on sum k, move the right end when too large, and the left when too small.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1679.Max%20Number%20of%20K-Sum%20Pairs/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxOperations(self, nums: list[int], k: int) -> int:\n        nums.sort()\n        l, r, ans = 0, len(nums) - 1, 0\n        while l < r:\n            s = nums[l] + nums[r]\n            if s == k:\n                ans += 1\n                l, r = l + 1, r - 1\n            elif s > k:\n                r -= 1\n            else:\n                l += 1\n        return ans",
      "java": "class Solution {\n    public int maxOperations(int[] nums, int k) {\n        Arrays.sort(nums);\n        int l = 0, r = nums.length - 1;\n        int ans = 0;\n        while (l < r) {\n            int s = nums[l] + nums[r];\n            if (s == k) {\n                ++ans;\n                ++l;\n                --r;\n            } else if (s > k) {\n                --r;\n            } else {\n                ++l;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxOperations(vector<int>& nums, int k) {\n        sort(nums.begin(), nums.end());\n        int cnt = 0;\n        int i = 0, j = nums.size() - 1;\n        while (i < j) {\n            if (nums[i] + nums[j] == k) {\n                i++;\n                j--;\n                cnt++;\n            } else if (nums[i] + nums[j] > k) {\n                j--;\n            } else {\n                i++;\n            }\n        }\n        return cnt;\n    }\n};"
    }
  },
  "invalid-tweets": {
    "approach": "Using `CHAR_LENGTH` Function",
    "summary": "The `CHAR_LENGTH()` function returns the number of characters in a string. A Chinese character, a digit, and a letter each count as 1. The `LENGTH()` function returns the length of a string, where under utf8 encoding, Chinese characters are counted as 3 bytes, while numbers and letters are counted as 1 byte;",
    "intuition": "A tweet is invalid when its content has more than 15 characters. We need a character count, not a byte length, so CHAR_LENGTH rather than LENGTH. Select tweet_id where CHAR_LENGTH(content)>15.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1600-1699/1683.Invalid%20Tweets/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT tweet_id\nFROM Tweets\nWHERE CHAR_LENGTH(content) > 15;"
    }
  },
  "find-followers-count": {
    "approach": "Grouping and Aggregation",
    "summary": "We can directly group the Followers table by user_id, and use the COUNT function to count the number of followers for each user.",
    "intuition": "Each row is a follow edge. We need follower counts per user, ordered by user_id. Group Followers by user_id, COUNT the rows, and order by the first column.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1729.Find%20Followers%20Count/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT user_id, COUNT(1) AS followers_count\nFROM Followers\nGROUP BY 1\nORDER BY 1;"
    }
  },
  "the-number-of-employees-which-report-to-each-employee": {
    "approach": "Self-Join + Grouping",
    "summary": "We can use self-join to connect the information of each employee's superior manager to the information of each employee, and then use grouping and aggregation to count the number of subordinates and the average age of each manager.",
    "intuition": "Employees point to a manager via reports_to. We need each manager's report count and average age. Self-join reports to managers, then COUNT and ROUND(AVG(age)) grouped by the manager.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1731.The%20Number%20of%20Employees%20Which%20Report%20to%20Each%20Employee/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    e2.employee_id,\n    e2.name,\n    COUNT(1) AS reports_count,\n    ROUND(AVG(e1.age)) AS average_age\nFROM Employees AS e1\nJOIN Employees AS e2 ON e1.reports_to = e2.employee_id\nGROUP BY 1\nORDER BY 1;"
    }
  },
  "find-the-highest-altitude": {
    "approach": "Prefix Sum (Difference Array)",
    "summary": "We assume the altitude of each point is h_i. Since gain[i] represents the altitude difference between the ith point and the (i + 1)th point, we have gain[i] = h_i + 1 - h_i. Therefore: Σ_i = 0^n-1 gain[i] = h_1 - h_0 + h_2 - h_1 + ·s + h_n - h_n - 1 = h_n - h_0 = h_n which implies: h_i+1 = Σ_j = 0^i gain[j] We can see that the altitude…",
    "intuition": "gain stores consecutive altitude differences from a start of 0. The highest point is the maximum prefix sum of that difference array. Accumulate gain from 0 and keep the running maximum.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1732.Find%20the%20Highest%20Altitude/README_EN.md",
    "code": {
      "python": "class Solution:\n    def largestAltitude(self, gain: list[int]) -> int:\n        return max(accumulate(gain, initial=0))",
      "java": "class Solution {\n    public int largestAltitude(int[] gain) {\n        int ans = 0, h = 0;\n        for (int v : gain) {\n            h += v;\n            ans = Math.max(ans, h);\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int largestAltitude(vector<int>& gain) {\n        int ans = 0, h = 0;\n        for (int v : gain) h += v, ans = max(ans, h);\n        return ans;\n    }\n};"
    }
  },
  "recyclable-and-low-fat-products": {
    "approach": "Conditional Filtering",
    "summary": "We can directly filter the product IDs where low_fats is `Y` and recyclable is `Y`.",
    "intuition": "We need product ids that are both low-fat and recyclable. Filter rows where both low_fats and recyclable are Y, and project product_id.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1757.Recyclable%20and%20Low%20Fat%20Products/README_EN.md",
    "code": {
      "python": "import pandas as pd\n\n\ndef find_products(products: pd.DataFrame) -> pd.DataFrame:\n    rs = products[(products[\"low_fats\"] == \"Y\") & (products[\"recyclable\"] == \"Y\")]\n    rs = rs[[\"product_id\"]]\n    return rs",
      "sql": "SELECT product_id\nFROM Products\nWHERE low_fats = 'Y' AND recyclable = 'Y';"
    }
  },
  "merge-strings-alternately": {
    "approach": "Direct Simulation",
    "summary": "We traverse the two strings `word1` and `word2`, take out the characters one by one, and append them to the result string. The Python code can be simplified into one line.",
    "intuition": "Merge by alternating characters and append the leftover of the longer string. One paired walk is enough. zip_longest yields corresponding characters (empty when missing); joining them is the merge.",
    "timeComplexity": "O(m + n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1768.Merge%20Strings%20Alternately/README_EN.md",
    "code": {
      "python": "class Solution:\n    def mergeAlternately(self, word1: str, word2: str) -> str:\n        return ''.join(a + b for a, b in zip_longest(word1, word2, fillvalue=''))",
      "java": "class Solution {\n    public String mergeAlternately(String word1, String word2) {\n        int m = word1.length(), n = word2.length();\n        StringBuilder ans = new StringBuilder();\n        for (int i = 0; i < m || i < n; ++i) {\n            if (i < m) {\n                ans.append(word1.charAt(i));\n            }\n            if (i < n) {\n                ans.append(word2.charAt(i));\n            }\n        }\n        return ans.toString();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string mergeAlternately(string word1, string word2) {\n        int m = word1.size(), n = word2.size();\n        string ans;\n        for (int i = 0; i < m || i < n; ++i) {\n            if (i < m) ans += word1[i];\n            if (i < n) ans += word2[i];\n        }\n        return ans;\n    }\n};"
    }
  },
  "primary-department-for-each-employee": {
    "approach": "Merging",
    "summary": "We can first query all employees who already have a direct department, and then query all employees who belong to only one department. Finally, we can merge the two results using UNION.",
    "intuition": "If a primary flag is set, take that row; an employee in only one department is reported even when the flag is N. Union the two sets. Select rows with primary_flag='Y', then UNION employees whose group count is 1.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1789.Primary%20Department%20for%20Each%20Employee/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT employee_id, department_id\nFROM Employee\nWHERE primary_flag = 'Y'\nUNION\nSELECT employee_id, department_id\nFROM Employee\nGROUP BY 1\nHAVING COUNT(1) = 1;"
    }
  },
  "count-salary-categories": {
    "approach": "Temporary Table + Grouping + Left Join",
    "summary": "We can first create a temporary table containing all salary categories, and then count the number of bank accounts for each salary category. Finally, we use a left join to connect the temporary table with the result table to ensure that the result table contains all salary categories.",
    "intuition": "A plain GROUP BY on the income bucket drops a category that has no accounts, but the result must always contain all three rows with zeros. We therefore build a three-row category table, aggregate Accounts with a CASE, and left-join so missing buckets become 0 via IFNULL.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1907.Count%20Salary%20Categories/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nWITH\n    S AS (\n        SELECT 'Low Salary' AS category\n        UNION\n        SELECT 'Average Salary'\n        UNION\n        SELECT 'High Salary'\n    ),\n    T AS (\n        SELECT\n            CASE\n                WHEN income < 20000 THEN \"Low Salary\"\n                WHEN income > 50000 THEN 'High Salary'\n                ELSE 'Average Salary'\n            END AS category,\n            COUNT(1) AS accounts_count\n        FROM Accounts\n        GROUP BY 1\n    )\nSELECT category, IFNULL(accounts_count, 0) AS accounts_count\nFROM S\nLEFT JOIN T USING (category);"
    }
  },
  "nearest-exit-from-entrance-in-maze": {
    "approach": "BFS",
    "summary": "We can start from the entrance and perform a breadth-first search (BFS). Each time we reach a new empty cell, we mark it as visited and add it to the queue until we find an empty cell on the boundary, then return the number of steps. Specifically, we define a queue q, initially adding entrance to the queue.",
    "intuition": "The nearest exit is an unweighted shortest path. DFS does not guarantee minimality. The entrance is not an exit even if it lies on the border. BFS from the entrance, painting visited empty cells as walls. The first time a border empty cell is reached, the current distance is the answer;",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1926.Nearest%20Exit%20from%20Entrance%20in%20Maze/README_EN.md",
    "code": {
      "python": "class Solution:\n    def nearestExit(self, maze: list[list[str]], entrance: list[int]) -> int:\n        m, n = len(maze), len(maze[0])\n        i, j = entrance\n        q = deque([(i, j)])\n        maze[i][j] = \"+\"\n        ans = 0\n        while q:\n            ans += 1\n            for _ in range(len(q)):\n                i, j = q.popleft()\n                for a, b in [[0, -1], [0, 1], [-1, 0], [1, 0]]:\n                    x, y = i + a, j + b\n                    if 0 <= x < m and 0 <= y < n and maze[x][y] == \".\":\n                        if x == 0 or x == m - 1 or y == 0 or y == n - 1:\n                            return ans\n                        q.append((x, y))\n                        maze[x][y] = \"+\"\n        return -1",
      "java": "class Solution {\n    public int nearestExit(char[][] maze, int[] entrance) {\n        int m = maze.length, n = maze[0].length;\n        final int[] dirs = {-1, 0, 1, 0, -1};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(entrance);\n        maze[entrance[0]][entrance[1]] = '+';\n        for (int ans = 1; !q.isEmpty(); ++ans) {\n            for (int k = q.size(); k > 0; --k) {\n                var p = q.poll();\n                for (int d = 0; d < 4; ++d) {\n                    int x = p[0] + dirs[d], y = p[1] + dirs[d + 1];\n                    if (x >= 0 && x < m && y >= 0 && y < n && maze[x][y] == '.') {\n                        if (x == 0 || x == m - 1 || y == 0 || y == n - 1) {\n                            return ans;\n                        }\n                        maze[x][y] = '+';\n                        q.offer(new int[] {x, y});\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int nearestExit(vector<vector<char>>& maze, vector<int>& entrance) {\n        int m = maze.size(), n = maze[0].size();\n        int dirs[5] = {-1, 0, 1, 0, -1};\n        queue<pair<int, int>> q;\n        q.emplace(entrance[0], entrance[1]);\n        maze[entrance[0]][entrance[1]] = '+';\n        for (int ans = 1; !q.empty(); ++ans) {\n            for (int k = q.size(); k; --k) {\n                auto [i, j] = q.front();\n                q.pop();\n                for (int d = 0; d < 4; ++d) {\n                    int x = i + dirs[d], y = j + dirs[d + 1];\n                    if (x >= 0 && x < m && y >= 0 && y < n && maze[x][y] == '.') {\n                        if (x == 0 || x == m - 1 || y == 0 || y == n - 1) {\n                            return ans;\n                        }\n                        maze[x][y] = '+';\n                        q.emplace(x, y);\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n};"
    }
  },
  "confirmation-rate": {
    "approach": "Left Join + Grouping",
    "summary": "We can use a left join to join the `Signups` table and the `Confirmations` table on `user_id`, and then use `GROUP BY` to group by `user_id` for aggregation.",
    "intuition": "The rate is confirmed actions over all confirmation rows; users with no rows must show 0.00. An inner join would drop those signups. Left-join Confirmations onto Signups, group by user_id, and take a conditional sum over the count, filling nulls with IFNULL and rounding to two decimals.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1934.Confirmation%20Rate/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT\n    user_id,\n    ROUND(IFNULL(SUM(action = 'confirmed') / COUNT(1), 0), 2) AS confirmation_rate\nFROM SignUps\nLEFT JOIN Confirmations USING (user_id)\nGROUP BY 1;"
    }
  },
  "employees-whose-manager-left-the-company": {
    "approach": "Left Join",
    "summary": "We can use a left join to connect the employee table with itself, and then filter out the employees whose salary is less than 30000 and have a superior manager who has left the company.",
    "intuition": "We want employees paid under 30000 whose manager id is set but no longer in the table. A self left-join that fails to match the manager row detects a departed manager.",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1978.Employees%20Whose%20Manager%20Left%20the%20Company/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT e1.employee_id\nFROM Employees AS e1\nLEFT JOIN Employees AS e2 ON e1.manager_id = e2.employee_id\nWHERE e1.salary < 30000 AND e1.manager_id IS NOT NULL AND e2.employee_id IS NULL\nORDER BY 1;"
    }
  },
  "delete-the-middle-node-of-a-linked-list": {
    "approach": "Fast and Slow Pointers",
    "summary": "The fast and slow pointer technique is a common method used to solve problems related to linked lists. We can maintain two pointers, a slow pointer slow and a fast pointer fast. Initially, slow points to a dummy node, whose next pointer points to the head node head of the list, while fast points to the head node head.",
    "intuition": "Delete the middle node (the later one if even length), which needs its predecessor. Slow starts at a dummy, fast at the head; two steps versus one leaves slow just before the middle. Rewire `slow.next`. Length 1 is handled because the dummy sits before the only node.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2000-2099/2095.Delete%20the%20Middle%20Node%20of%20a%20Linked%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def deleteMiddle(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        dummy = ListNode(next=head)\n        slow, fast = dummy, head\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n        slow.next = slow.next.next\n        return dummy.next",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode deleteMiddle(ListNode head) {\n        ListNode dummy = new ListNode(0, head);\n        ListNode slow = dummy, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* deleteMiddle(ListNode* head) {\n        ListNode* dummy = new ListNode(0, head);\n        ListNode* slow = dummy;\n        ListNode* fast = head;\n        while (fast && fast->next) {\n            slow = slow->next;\n            fast = fast->next->next;\n        }\n        slow->next = slow->next->next;\n        return dummy->next;\n    }\n};"
    }
  },
  "maximum-twin-sum-of-a-linked-list": {
    "approach": "Simulation",
    "summary": "We can store the values of the nodes in the linked list into an array, then use two pointers pointing to the beginning and end of the array to calculate the twin sum for each pair of twin nodes. The maximum twin sum is the answer.",
    "intuition": "Twin nodes are values at symmetric indices; we need their maximum sum. A list does not support random access, and walking from the head for every pair would be quadratic. Copying values into an array makes index i pair with n-1-i. n is even and at most 10^5, so linear extra memory is acceptable.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2130.Maximum%20Twin%20Sum%20of%20a%20Linked%20List/README_EN.md",
    "code": {
      "python": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def pairSum(self, head: Optional[ListNode]) -> int:\n        s = []\n        while head:\n            s.append(head.val)\n            head = head.next\n        n = len(s)\n        return max(s[i] + s[-(i + 1)] for i in range(n >> 1))",
      "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public int pairSum(ListNode head) {\n        List<Integer> s = new ArrayList<>();\n        for (; head != null; head = head.next) {\n            s.add(head.val);\n        }\n        int ans = 0, n = s.size();\n        for (int i = 0; i < (n >> 1); ++i) {\n            ans = Math.max(ans, s.get(i) + s.get(n - 1 - i));\n        }\n        return ans;\n    }\n}",
      "cpp": "/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    int pairSum(ListNode* head) {\n        vector<int> s;\n        for (; head != nullptr; head = head->next) s.push_back(head->val);\n        int ans = 0, n = s.size();\n        for (int i = 0; i < (n >> 1); ++i) ans = max(ans, s[i] + s[n - i - 1]);\n        return ans;\n    }\n};"
    }
  },
  "find-the-difference-of-two-arrays": {
    "approach": "Hash Table",
    "summary": "We define two hash tables s1 and s2 to store the elements in arrays nums1 and nums2 respectively. Then we traverse each element in s1. If this element is not in s2, we add it to the first list in the answer. Similarly, we traverse each element in s2. If this element is not in s1, we add it to the second list in the answer.",
    "intuition": "We need the distinct values that appear in only nums1, and those that appear in only nums2. Linear search of the other array for every value would pass for n ≤ 10^3, but duplicates would be tested repeatedly. Convert both arrays to sets and take differences: s_1 setminus s_2 and s_2 setminus s_1.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2215.Find%20the%20Difference%20of%20Two%20Arrays/README_EN.md",
    "code": {
      "python": "class Solution:\n    def findDifference(self, nums1: list[int], nums2: list[int]) -> list[list[int]]:\n        s1, s2 = set(nums1), set(nums2)\n        return [list(s1 - s2), list(s2 - s1)]",
      "java": "class Solution {\n    public List<List<Integer>> findDifference(int[] nums1, int[] nums2) {\n        Set<Integer> s1 = convert(nums1);\n        Set<Integer> s2 = convert(nums2);\n        List<Integer> l1 = new ArrayList<>();\n        List<Integer> l2 = new ArrayList<>();\n        for (int v : s1) {\n            if (!s2.contains(v)) {\n                l1.add(v);\n            }\n        }\n        for (int v : s2) {\n            if (!s1.contains(v)) {\n                l2.add(v);\n            }\n        }\n        return List.of(l1, l2);\n    }\n\n    private Set<Integer> convert(int[] nums) {\n        Set<Integer> s = new HashSet<>();\n        for (int v : nums) {\n            s.add(v);\n        }\n        return s;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> findDifference(vector<int>& nums1, vector<int>& nums2) {\n        unordered_set<int> s1(nums1.begin(), nums1.end());\n        unordered_set<int> s2(nums2.begin(), nums2.end());\n        vector<vector<int>> ans(2);\n        for (int v : s1) {\n            if (!s2.contains(v)) {\n                ans[0].push_back(v);\n            }\n        }\n        for (int v : s2) {\n            if (!s1.contains(v)) {\n                ans[1].push_back(v);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "successful-pairs-of-spells-and-potions": {
    "approach": "Sorting + Binary Search",
    "summary": "We can sort the potion array, then traverse the spell array. For each spell v, we use binary search to find the first potion that is greater than or equal to (success/v). We mark its index as i. The length of the potion array minus i is the number of potions that can successfully combine with this spell.",
    "intuition": "Scanning every potion for each spell costs O(nm). With n, m ≤ 10^5, this does not pass. For a fixed spell v, success is potions[j] ≥ (success/v), a monotone cutoff on potion strength. Sort the potions, then binary-search the first valid bottle; the whole suffix pairs with v. Each spell needs one logarithmic query.",
    "timeComplexity": "O((m + n) log m)",
    "spaceComplexity": "O(log n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2300.Successful%20Pairs%20of%20Spells%20and%20Potions/README_EN.md",
    "code": {
      "python": "class Solution:\n    def successfulPairs(\n        self, spells: list[int], potions: list[int], success: int\n    ) -> list[int]:\n        potions.sort()\n        m = len(potions)\n        return [m - bisect_left(potions, success / v) for v in spells]",
      "java": "class Solution {\n    public int[] successfulPairs(int[] spells, int[] potions, long success) {\n        Arrays.sort(potions);\n        int n = spells.length, m = potions.length;\n        int[] ans = new int[n];\n        for (int i = 0; i < n; ++i) {\n            int left = 0, right = m;\n            while (left < right) {\n                int mid = (left + right) >> 1;\n                if ((long) spells[i] * potions[mid] >= success) {\n                    right = mid;\n                } else {\n                    left = mid + 1;\n                }\n            }\n            ans[i] = m - left;\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> successfulPairs(vector<int>& spells, vector<int>& potions, long long success) {\n        ranges::sort(potions);\n        const int m = potions.size();\n        vector<int> ans;\n        ans.reserve(spells.size());\n\n        for (int v : spells) {\n            auto it = ranges::lower_bound(potions, static_cast<double>(success) / v);\n            ans.push_back(m - static_cast<int>(it - potions.begin()));\n        }\n        return ans;\n    }\n};"
    }
  },
  "smallest-number-in-infinite-set": {
    "approach": "Ordered Set + Simulation",
    "summary": "We note that the range of elements in the set given by the problem is [1, 1000], and the operations we need to support are: - `popSmallest`: Pop the smallest element from the set - `addBack`: Add an element back to the set Therefore, we can use an ordered set to simulate this.",
    "intuition": "The set starts as all positive integers, but values and operations stay within 1000, so only [1,1000] matters. Keep present numbers in an ordered set. Pop deletes the minimum; add inserts it back. Order gives the minimum in O(log n).",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2336.Smallest%20Number%20in%20Infinite%20Set/README_EN.md",
    "code": {
      "python": "class SmallestInfiniteSet:\n    def __init__(self):\n        self.s = SortedSet(range(1, 1001))\n\n    def popSmallest(self) -> int:\n        x = self.s[0]\n        self.s.remove(x)\n        return x\n\n    def addBack(self, num: int) -> None:\n        self.s.add(num)\n\n\n# Your SmallestInfiniteSet object will be instantiated and called as such:\n# obj = SmallestInfiniteSet()\n# param_1 = obj.popSmallest()\n# obj.addBack(num)",
      "java": "class SmallestInfiniteSet {\n    private TreeSet<Integer> s = new TreeSet<>();\n\n    public SmallestInfiniteSet() {\n        for (int i = 1; i <= 1000; ++i) {\n            s.add(i);\n        }\n    }\n\n    public int popSmallest() {\n        return s.pollFirst();\n    }\n\n    public void addBack(int num) {\n        s.add(num);\n    }\n}\n\n/**\n * Your SmallestInfiniteSet object will be instantiated and called as such:\n * SmallestInfiniteSet obj = new SmallestInfiniteSet();\n * int param_1 = obj.popSmallest();\n * obj.addBack(num);\n */",
      "cpp": "class SmallestInfiniteSet {\npublic:\n    SmallestInfiniteSet() {\n        for (int i = 1; i <= 1000; ++i) {\n            s.insert(i);\n        }\n    }\n\n    int popSmallest() {\n        int x = *s.begin();\n        s.erase(s.begin());\n        return x;\n    }\n\n    void addBack(int num) {\n        s.insert(num);\n    }\n\nprivate:\n    set<int> s;\n};\n\n/**\n * Your SmallestInfiniteSet object will be instantiated and called as such:\n * SmallestInfiniteSet* obj = new SmallestInfiniteSet();\n * int param_1 = obj->popSmallest();\n * obj->addBack(num);\n */"
    }
  },
  "equal-row-and-column-pairs": {
    "approach": "Simulation",
    "summary": "We directly compare each row and column of the matrix grid. If they are equal, then it is a pair of equal row-column pairs, and we increment the answer by one.",
    "intuition": "Count pairs of a row and a column that are equal. n ≤ 200, so an O(n^3) comparison of n positions is acceptable. For each row i and column j, test grid[i][k]=grid[k][j] for all k. Hashing whole rows is unnecessary.",
    "timeComplexity": "O(n^3)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2352.Equal%20Row%20and%20Column%20Pairs/README_EN.md",
    "code": {
      "python": "class Solution:\n    def equalPairs(self, grid: list[list[int]]) -> int:\n        n = len(grid)\n        ans = 0\n        for i in range(n):\n            for j in range(n):\n                ans += all(grid[i][k] == grid[k][j] for k in range(n))\n        return ans",
      "java": "class Solution {\n    public int equalPairs(int[][] grid) {\n        int n = grid.length;\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < n; ++j) {\n                int ok = 1;\n                for (int k = 0; k < n; ++k) {\n                    if (grid[i][k] != grid[k][j]) {\n                        ok = 0;\n                        break;\n                    }\n                }\n                ans += ok;\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int equalPairs(vector<vector<int>>& grid) {\n        int n = grid.size();\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < n; ++j) {\n                int ok = 1;\n                for (int k = 0; k < n; ++k) {\n                    if (grid[i][k] != grid[k][j]) {\n                        ok = 0;\n                        break;\n                    }\n                }\n                ans += ok;\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "number-of-unique-subjects-taught-by-each-teacher": {
    "approach": "SQL Approach",
    "summary": "Count distinct subjects per teacher. The same subject may repeat across departments and must be unique’d. Group by teacher_id and COUNT(DISTINCT subject_id).",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2356.Number%20of%20Unique%20Subjects%20Taught%20by%20Each%20Teacher/README_EN.md",
    "code": {
      "sql": "# Write your MySQL query statement below\nSELECT teacher_id, COUNT(DISTINCT subject_id) AS cnt\nFROM Teacher\nGROUP BY 1;"
    }
  },
  "removing-stars-from-a-string": {
    "approach": "Stack Simulation",
    "summary": "We can use a stack to simulate the operation process. Traverse the string s, and if the current character is not an asterisk, push it onto the stack; if the current character is an asterisk, pop the top element from the stack. Finally, concatenate the elements in the stack into a string and return it.",
    "intuition": "A star deletes the closest letter to its left. n ≤ 10^5, so repeated scans would reshuffle the same characters. A stack keeps letters that still survive: push a letter, pop on a star. The join of the stack is the answer.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2390.Removing%20Stars%20From%20a%20String/README_EN.md",
    "code": {
      "python": "class Solution:\n    def removeStars(self, s: str) -> str:\n        ans = []\n        for c in s:\n            if c == '*':\n                ans.pop()\n            else:\n                ans.append(c)\n        return ''.join(ans)",
      "java": "class Solution {\n    public String removeStars(String s) {\n        StringBuilder ans = new StringBuilder();\n        for (int i = 0; i < s.length(); ++i) {\n            if (s.charAt(i) == '*') {\n                ans.deleteCharAt(ans.length() - 1);\n            } else {\n                ans.append(s.charAt(i));\n            }\n        }\n        return ans.toString();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string removeStars(string s) {\n        string ans;\n        for (char c : s) {\n            if (c == '*') {\n                ans.pop_back();\n            } else {\n                ans.push_back(c);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "total-cost-to-hire-k-workers": {
    "approach": "Priority Queue (Min Heap)",
    "summary": "First, we check if candidates × 2 is greater than or equal to n. If it is, we directly return the sum of the costs of the first k smallest workers. Otherwise, we use a min heap pq to maintain the costs of the first candidates workers and the last candidates workers.",
    "intuition": "Each of k hires picks the cheapest among the first and last candidates workers; n≤ 10^5. If those two sides cover the array, just take the k global minima. Otherwise a heap holds both sides (with indices). After popping, push the next unused worker from that side. Stop refilling when the two pointers cross.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2400-2499/2462.Total%20Cost%20to%20Hire%20K%20Workers/README_EN.md",
    "code": {
      "python": "class Solution:\n    def totalCost(self, costs: list[int], k: int, candidates: int) -> int:\n        n = len(costs)\n        if candidates * 2 >= n:\n            return sum(sorted(costs)[:k])\n        pq = []\n        for i, c in enumerate(costs[:candidates]):\n            heappush(pq, (c, i))\n        for i in range(n - candidates, n):\n            heappush(pq, (costs[i], i))\n        heapify(pq)\n        l, r = candidates, n - candidates - 1\n        ans = 0\n        for _ in range(k):\n            c, i = heappop(pq)\n            ans += c\n            if l > r:\n                continue\n            if i < l:\n                heappush(pq, (costs[l], l))\n                l += 1\n            else:\n                heappush(pq, (costs[r], r))\n                r -= 1\n        return ans",
      "java": "class Solution {\n    public long totalCost(int[] costs, int k, int candidates) {\n        int n = costs.length;\n        long ans = 0;\n        if (candidates * 2 >= n) {\n            Arrays.sort(costs);\n            for (int i = 0; i < k; ++i) {\n                ans += costs[i];\n            }\n            return ans;\n        }\n        PriorityQueue<int[]> pq\n            = new PriorityQueue<>((a, b) -> a[0] == b[0] ? a[1] - b[1] : a[0] - b[0]);\n        for (int i = 0; i < candidates; ++i) {\n            pq.offer(new int[] {costs[i], i});\n            pq.offer(new int[] {costs[n - i - 1], n - i - 1});\n        }\n        int l = candidates, r = n - candidates - 1;\n        while (k-- > 0) {\n            var p = pq.poll();\n            ans += p[0];\n            if (l > r) {\n                continue;\n            }\n            if (p[1] < l) {\n                pq.offer(new int[] {costs[l], l++});\n            } else {\n                pq.offer(new int[] {costs[r], r--});\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    long long totalCost(vector<int>& costs, int k, int candidates) {\n        int n = costs.size();\n        if (candidates * 2 > n) {\n            sort(costs.begin(), costs.end());\n            return accumulate(costs.begin(), costs.begin() + k, 0LL);\n        }\n        using pii = pair<int, int>;\n        priority_queue<pii, vector<pii>, greater<pii>> pq;\n        for (int i = 0; i < candidates; ++i) {\n            pq.emplace(costs[i], i);\n            pq.emplace(costs[n - i - 1], n - i - 1);\n        }\n        long long ans = 0;\n        int l = candidates, r = n - candidates - 1;\n        while (k--) {\n            auto [cost, i] = pq.top();\n            pq.pop();\n            ans += cost;\n            if (l > r) {\n                continue;\n            }\n            if (i < l) {\n                pq.emplace(costs[l], l++);\n            } else {\n                pq.emplace(costs[r], r--);\n            }\n        }\n        return ans;\n    }\n};"
    }
  },
  "maximum-subsequence-score": {
    "approach": "Sorting + Priority Queue (Min Heap)",
    "summary": "Sort nums2 and nums1 in descending order according to nums2, then traverse from front to back, maintaining a min heap. The heap stores elements from nums1, and the number of elements in the heap does not exceed k.",
    "intuition": "A score is the sum of k chosen nums1 values times the minimum of the matching nums2 values. Enumerating k-subsets is impossible. If the minimum is fixed as a, we may only pick among indices with nums2≥ a. Scanning pairs in decreasing nums2 makes the current a the minimum, and all earlier pairs remain eligible.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "githubUrl": "https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2542.Maximum%20Subsequence%20Score/README_EN.md",
    "code": {
      "python": "class Solution:\n    def maxScore(self, nums1: list[int], nums2: list[int], k: int) -> int:\n        nums = sorted(zip(nums2, nums1), reverse=True)\n        q = []\n        ans = s = 0\n        for a, b in nums:\n            s += b\n            heappush(q, b)\n            if len(q) == k:\n                ans = max(ans, s * a)\n                s -= heappop(q)\n        return ans",
      "java": "class Solution {\n    public long maxScore(int[] nums1, int[] nums2, int k) {\n        int n = nums1.length;\n        int[][] nums = new int[n][2];\n        for (int i = 0; i < n; ++i) {\n            nums[i] = new int[] {nums1[i], nums2[i]};\n        }\n        Arrays.sort(nums, (a, b) -> b[1] - a[1]);\n        long ans = 0, s = 0;\n        PriorityQueue<Integer> q = new PriorityQueue<>();\n        for (int i = 0; i < n; ++i) {\n            s += nums[i][0];\n            q.offer(nums[i][0]);\n            if (q.size() == k) {\n                ans = Math.max(ans, s * nums[i][1]);\n                s -= q.poll();\n            }\n        }\n        return ans;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    long long maxScore(vector<int>& nums1, vector<int>& nums2, int k) {\n        int n = nums1.size();\n        vector<pair<int, int>> nums(n);\n        for (int i = 0; i < n; ++i) {\n            nums[i] = {-nums2[i], nums1[i]};\n        }\n        sort(nums.begin(), nums.end());\n        priority_queue<int, vector<int>, greater<int>> q;\n        long long ans = 0, s = 0;\n        for (auto& [a, b] : nums) {\n            s += b;\n            q.push(b);\n            if (q.size() == k) {\n                ans = max(ans, s * -a);\n                s -= q.top();\n                q.pop();\n            }\n        }\n        return ans;\n    }\n};"
    }
  }
};
