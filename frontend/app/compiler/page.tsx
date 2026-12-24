"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, ArrowLeft, Code2 } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import {
  MultiLangCodeViewer,
  SupportedLang,
} from "@/components/visualizer/code/multi-lang-code-viewer";
import { Badge } from "@/components/ui/badge";

interface CompilerPreset {
  id: string;
  label: string;
  title: string;
  description: string;
  stdinHint: string;
  snippets: Record<SupportedLang, string>;
}

const COMPILER_PRESETS: CompilerPreset[] = [
  {
    id: "hello-input",
    label: "Hello World & Input",
    title: "Hello World & Custom Input",
    description:
      "Reads an optional name from standard input (or defaults to VSB Student) and prints a greeting with basic arithmetic.",
    stdinHint: "Try passing a name in Custom Input, e.g. Ananya",
    snippets: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.hasNextLine() ? sc.nextLine().trim() : "";
        if (name.isEmpty()) {
            name = "VSB Student";
        }
        System.out.println("Hello, " + name + "! Welcome to Virtual Labs.");
        System.out.println("Java Runtime: " + System.getProperty("java.version"));
        int a = 12, b = 30;
        System.out.println("Sample Check: " + a + " + " + b + " = " + (a + b));
        sc.close();
    }
}`,
      python: `import sys

def main():
    raw = sys.stdin.readline().strip()
    name = raw if raw else "VSB Student"
    print(f"Hello, {name}! Welcome to Virtual Labs.")
    print(f"Python Runtime: {sys.version.split()[0]}")
    a, b = 12, 30
    print(f"Sample Check: {a} + {b} = {a + b}")

if __name__ == "__main__":
    main()`,
      cpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    getline(cin, name);
    if (name.empty()) {
        name = "VSB Student";
    }
    cout << "Hello, " << name << "! Welcome to Virtual Labs." << endl;
    cout << "Compiled with C++20 (GCC)" << endl;
    int a = 12, b = 30;
    cout << "Sample Check: " << a << " + " << b << " = " << (a + b) << endl;
    return 0;
}`,
      c: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[128] = "VSB Student";
    char buf[128];
    if (fgets(buf, sizeof(buf), stdin) != NULL) {
        size_t len = strlen(buf);
        while (len > 0 && (buf[len - 1] == '\\n' || buf[len - 1] == '\\r')) {
            buf[--len] = '\\0';
        }
        if (len > 0) {
            snprintf(name, sizeof(name), "%s", buf);
        }
    }
    printf("Hello, %s! Welcome to Virtual Labs.\\n", name);
    printf("Compiled with C (GCC)\\n");
    int a = 12, b = 30;
    printf("Sample Check: %d + %d = %d\\n", a, b, a + b);
    return 0;
}`,
    },
  },
  {
    id: "linked-list",
    label: "Singly Linked List",
    title: "Singly Linked List Operations",
    description:
      "Demonstrates dynamic node insertion, traversal, linear search, and deletion by value.",
    stdinHint: "Runs standalone with values 40 -> 30 -> 20 -> 10",
    snippets: {
      java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int v) {
        this.val = v;
        this.next = null;
    }
}

public class Main {
    private ListNode head;

    public void insertHead(int val) {
        ListNode node = new ListNode(val);
        node.next = head;
        head = node;
    }

    public boolean search(int key) {
        ListNode curr = head;
        while (curr != null) {
            if (curr.val == key) return true;
            curr = curr.next;
        }
        return false;
    }

    public void deleteValue(int key) {
        if (head == null) return;
        if (head.val == key) {
            head = head.next;
            return;
        }
        ListNode curr = head;
        while (curr.next != null && curr.next.val != key) {
            curr = curr.next;
        }
        if (curr.next != null) {
            curr.next = curr.next.next;
        }
    }

    public void display() {
        ListNode curr = head;
        while (curr != null) {
            System.out.print(curr.val + " -> ");
            curr = curr.next;
        }
        System.out.println("null");
    }

    public static void main(String[] args) {
        Main list = new Main();
        list.insertHead(10);
        list.insertHead(20);
        list.insertHead(30);
        list.insertHead(40);
        System.out.print("Initial List: ");
        list.display();
        System.out.println("Search 20: " + list.search(20));
        System.out.println("Search 99: " + list.search(99));
        list.deleteValue(20);
        System.out.print("After Deleting 20: ");
        list.display();
    }
}`,
      python: `class ListNode:
    def __init__(self, val):
        self.val = val
        self.next = None

class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def insert_head(self, val):
        node = ListNode(val)
        node.next = self.head
        self.head = node

    def search(self, key):
        curr = self.head
        while curr:
            if curr.val == key:
                return True
            curr = curr.next
        return False

    def delete_value(self, key):
        if not self.head:
            return
        if self.head.val == key:
            self.head = self.head.next
            return
        curr = self.head
        while curr.next and curr.next.val != key:
            curr = curr.next
        if curr.next:
            curr.next = curr.next.next

    def display(self):
        parts = []
        curr = self.head
        while curr:
            parts.append(str(curr.val))
            curr = curr.next
        parts.append("None")
        print(" -> ".join(parts))

if __name__ == "__main__":
    ll = SinglyLinkedList()
    for v in (10, 20, 30, 40):
        ll.insert_head(v)
    print("Initial List: ", end="")
    ll.display()
    print("Search 20:", ll.search(20))
    print("Search 99:", ll.search(99))
    ll.delete_value(20)
    print("After Deleting 20: ", end="")
    ll.display()`,
      cpp: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    explicit Node(int v) : val(v), next(nullptr) {}
};

class SinglyLinkedList {
    Node* head = nullptr;
public:
    void insertHead(int val) {
        Node* node = new Node(val);
        node->next = head;
        head = node;
    }

    bool search(int key) const {
        for (Node* curr = head; curr; curr = curr->next) {
            if (curr->val == key) return true;
        }
        return false;
    }

    void deleteValue(int key) {
        if (!head) return;
        if (head->val == key) {
            Node* tmp = head;
            head = head->next;
            delete tmp;
            return;
        }
        Node* curr = head;
        while (curr->next && curr->next->val != key) curr = curr->next;
        if (curr->next) {
            Node* tmp = curr->next;
            curr->next = tmp->next;
            delete tmp;
        }
    }

    void display() const {
        for (Node* curr = head; curr; curr = curr->next) {
            cout << curr->val << " -> ";
        }
        cout << "NULL" << endl;
    }

    ~SinglyLinkedList() {
        while (head) {
            Node* tmp = head;
            head = head->next;
            delete tmp;
        }
    }
};

int main() {
    SinglyLinkedList list;
    list.insertHead(10);
    list.insertHead(20);
    list.insertHead(30);
    list.insertHead(40);
    cout << "Initial List: ";
    list.display();
    cout << "Search 20: " << (list.search(20) ? "true" : "false") << endl;
    cout << "Search 99: " << (list.search(99) ? "true" : "false") << endl;
    list.deleteValue(20);
    cout << "After Deleting 20: ";
    list.display();
    return 0;
}`,
      c: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node* next;
} Node;

Node* insert_head(Node* head, int val) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->val = val;
    node->next = head;
    return node;
}

int search_list(Node* head, int key) {
    for (Node* curr = head; curr != NULL; curr = curr->next) {
        if (curr->val == key) return 1;
    }
    return 0;
}

Node* delete_value(Node* head, int key) {
    if (!head) return NULL;
    if (head->val == key) {
        Node* next = head->next;
        free(head);
        return next;
    }
    Node* curr = head;
    while (curr->next && curr->next->val != key) curr = curr->next;
    if (curr->next) {
        Node* tmp = curr->next;
        curr->next = tmp->next;
        free(tmp);
    }
    return head;
}

void display_list(Node* head) {
    for (Node* curr = head; curr != NULL; curr = curr->next) {
        printf("%d -> ", curr->val);
    }
    printf("NULL\\n");
}

int main(void) {
    Node* head = NULL;
    head = insert_head(head, 10);
    head = insert_head(head, 20);
    head = insert_head(head, 30);
    head = insert_head(head, 40);
    printf("Initial List: ");
    display_list(head);
    printf("Search 20: %s\\n", search_list(head, 20) ? "true" : "false");
    printf("Search 99: %s\\n", search_list(head, 99) ? "true" : "false");
    head = delete_value(head, 20);
    printf("After Deleting 20: ");
    display_list(head);
    while (head) {
        Node* tmp = head;
        head = head->next;
        free(tmp);
    }
    return 0;
}`,
    },
  },
  {
    id: "binary-search",
    label: "Binary Search",
    title: "Binary Search on Sorted Array",
    description:
      "Performs O(log n) interval bisection on a sorted array. Optionally enter a target integer in Custom Input.",
    stdinHint: "Optional target in Custom Input (defaults to 23)",
    snippets: {
      java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int binarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        Scanner sc = new Scanner(System.in);
        int target = sc.hasNextInt() ? sc.nextInt() : 23;
        int idx = binarySearch(arr, target);
        System.out.println("Array: " + Arrays.toString(arr));
        System.out.println("Target: " + target);
        if (idx != -1) {
            System.out.println("Found at index: " + idx);
        } else {
            System.out.println("Target not found (-1)");
        }
        sc.close();
    }
}`,
      python: `import sys

def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

if __name__ == "__main__":
    arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    raw = sys.stdin.read().strip()
    try:
        target = int(raw.split()[0]) if raw else 23
    except ValueError:
        target = 23
    idx = binary_search(arr, target)
    print("Array:", arr)
    print("Target:", target)
    if idx != -1:
        print("Found at index:", idx)
    else:
        print("Target not found (-1)")`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = static_cast<int>(arr.size()) - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int target = 23;
    if (!(cin >> target)) {
        target = 23;
    }
    int idx = binarySearch(arr, target);
    cout << "Array: [";
    for (size_t i = 0; i < arr.size(); i++) {
        cout << arr[i] << (i + 1 < arr.size() ? ", " : "");
    }
    cout << "]" << endl;
    cout << "Target: " << target << endl;
    if (idx != -1) {
        cout << "Found at index: " << idx << endl;
    } else {
        cout << "Target not found (-1)" << endl;
    }
    return 0;
}`,
      c: `#include <stdio.h>

int binary_search(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main(void) {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    int target = 23;
    if (scanf("%d", &target) != 1) {
        target = 23;
    }
    int idx = binary_search(arr, n, target);
    printf("Array: [");
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i + 1 < n ? ", " : "");
    }
    printf("]\\n");
    printf("Target: %d\\n", target);
    if (idx != -1) {
        printf("Found at index: %d\\n", idx);
    } else {
        printf("Target not found (-1)\\n");
    }
    return 0;
}`,
    },
  },
  {
    id: "bubble-sort",
    label: "Bubble Sort",
    title: "Bubble Sort with Early Exit",
    description:
      "Sorts an integer array using adjacent swaps with an early-termination optimization when a pass makes zero swaps.",
    stdinHint: "Runs standalone with [64, 34, 25, 12, 22, 11, 90]",
    snippets: {
      java: `import java.util.Arrays;

public class Main {
    public static int bubbleSort(int[] arr) {
        int swaps = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                    swaps++;
                }
            }
            if (!swapped) break;
        }
        return swaps;
    }

    public static void main(String[] args) {
        int[] data = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Before: " + Arrays.toString(data));
        int swaps = bubbleSort(data);
        System.out.println("After:  " + Arrays.toString(data));
        System.out.println("Total Swaps: " + swaps);
    }
}`,
      python: `def bubble_sort(arr):
    swaps = 0
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
                swaps += 1
        if not swapped:
            break
    return swaps

if __name__ == "__main__":
    data = [64, 34, 25, 12, 22, 11, 90]
    print("Before:", data)
    swaps = bubble_sort(data)
    print("After: ", data)
    print("Total Swaps:", swaps)`,
      cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int bubbleSort(vector<int>& arr) {
    int swaps = 0;
    size_t n = arr.size();
    for (size_t i = 0; i + 1 < n; i++) {
        bool swapped = false;
        for (size_t j = 0; j + 1 < n - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
                swaps++;
            }
        }
        if (!swapped) break;
    }
    return swaps;
}

void printVec(const char* label, const vector<int>& arr) {
    cout << label << "[";
    for (size_t i = 0; i < arr.size(); i++) {
        cout << arr[i] << (i + 1 < arr.size() ? ", " : "");
    }
    cout << "]" << endl;
}

int main() {
    vector<int> data = {64, 34, 25, 12, 22, 11, 90};
    printVec("Before: ", data);
    int swaps = bubbleSort(data);
    printVec("After:  ", data);
    cout << "Total Swaps: " << swaps << endl;
    return 0;
}`,
      c: `#include <stdio.h>

int bubble_sort(int arr[], int n) {
    int swaps = 0;
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = 1;
                swaps++;
            }
        }
        if (!swapped) break;
    }
    return swaps;
}

void print_arr(const char* label, const int arr[], int n) {
    printf("%s[", label);
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i + 1 < n ? ", " : "");
    }
    printf("]\\n");
}

int main(void) {
    int data[] = {64, 34, 25, 12, 22, 11, 90};
    int n = (int)(sizeof(data) / sizeof(data[0]));
    print_arr("Before: ", data, n);
    int swaps = bubble_sort(data, n);
    print_arr("After:  ", data, n);
    printf("Total Swaps: %d\\n", swaps);
    return 0;
}`,
    },
  },
];

export default function CompilerPage() {
  const [activePresetId, setActivePresetId] = useState<string>(
    COMPILER_PRESETS[0].id
  );

  const activePreset =
    COMPILER_PRESETS.find((preset) => preset.id === activePresetId) ||
    COMPILER_PRESETS[0];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-32 sm:pt-36 pb-16 bg-background">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Header Section */}
          <header className="pb-6 border-b border-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                <Link
                  href="/"
                  className="hover:text-foreground transition-colors"
                >
                  Home
                </Link>
                <span aria-hidden="true" className="text-muted-foreground/50">
                  /
                </span>
                <span className="font-mono text-primary font-medium">
                  Online Compiler
                </span>
              </div>

              <Link
                href="/labs"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Virtual Labs</span>
              </Link>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="font-mono text-[11px] gap-1.5 border-primary/30 text-primary bg-primary/5"
                  >
                    <Terminal className="h-3 w-3" />
                    <span>Multi-Language Sandbox</span>
                  </Badge>
                  <Badge
                    variant="outline"
                    className="font-mono text-[11px] text-muted-foreground"
                  >
                    Ctrl + Enter to Run
                  </Badge>
                  <Badge
                    variant="outline"
                    className="font-mono text-[11px] border-emerald-600/30 text-emerald-600 bg-emerald-600/5"
                  >
                    Fast Multi-Engine Execution
                  </Badge>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight font-heading">
                  Online Code Compiler &amp; Sandbox
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Compile and execute Java (OpenJDK 21), Python 3, C++ (GCC),
                  and C (GCC) programs directly in your browser with custom
                  input support.
                </p>
              </div>
            </div>
          </header>

          {/* Quick Preset Selector */}
          <section
            aria-label="Quick Code Presets"
            className="p-4 rounded-xl border border-border bg-card space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Code2 className="h-3.5 w-3.5 text-primary" />
                <span>Quick Presets</span>
                <span className="text-muted-foreground font-normal">
                  (loads runnable code across Java, Python, C++, and C)
                </span>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {activePreset.stdinHint}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMPILER_PRESETS.map((preset) => {
                const isActive = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActivePresetId(preset.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-primary/50 hover:text-primary"
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-muted-foreground">
              {activePreset.description}
            </p>
          </section>

          {/* Multi-Language Compiler IDE */}
          <section aria-label="Code Editor and Output Terminal">
            <MultiLangCodeViewer
              title={activePreset.title}
              subtitle="Live Multi-Language Compiler · Java, Python, C++, C"
              snippets={activePreset.snippets}
              defaultLanguage="java"
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
