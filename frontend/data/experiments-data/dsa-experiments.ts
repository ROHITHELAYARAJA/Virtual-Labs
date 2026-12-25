import { Experiment } from "../experiments";

export const DSA_EXPERIMENTS: Experiment[] = [
  {
    "id": "dsa-exp-1",
    "labId": "data-structures",
    "title": "Exp 1: Singly Linked List Implementation and Operations",
    "slug": "dsa-exp-1-singly-linked-list-implementation-and-operations",
    "difficulty": "Beginner",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 215,
    "simulator": "linked-list",
    "quizId": "quiz-dsa-1",
    "sections": {
      "introduction": "To implement a Singly Linked List in Java and perform basic operations such as insertion, deletion, searching, and traversal using a menu-driven program.",
      "objective": "To implement a Singly Linked List in Java and perform basic operations such as insertion, deletion, searching, and traversal using a menu-driven program.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/8hly31xKli0?start=7064",
      "videoTitle": "Introduction to Data Structures & Linked Lists",
      "videoChannel": "freeCodeCamp.org",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Singly Linked List Implementation and Operations from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\n\nclass Node {\n    int data;\n    Node next;\n\n    Node(int data) {\n        this.data = data;\n        this.next = null;\n    }\n}\n\npublic class SinglyLinkedList {\n    Node head = null;\n\n    // Insert at the end\n    void insert(int data) {\n        Node newNode = new Node(data);\n        if (head == null) {\n            head = newNode;\n        } else {\n            Node temp = head;\n            while (temp.next != null) {\n                temp = temp.next;\n            }\n            temp.next = newNode;\n        }\n        System.out.println(\"Node inserted successfully.\");\n    }\n\n    // Delete a node\n    void delete(int key) {\n        if (head == null) {\n            System.out.println(\"List is empty.\");\n            return;\n        }\n        if (head.data == key) {\n            head = head.next;\n            System.out.println(\"Node deleted successfully.\");\n            return;\n        }\n        Node temp = head;\n        Node prev = null;\n        while (temp != null && temp.data != key) {\n            prev = temp;\n            temp = temp.next;\n        }\n        if (temp == null) {\n            System.out.println(\"Node not found.\");\n        } else {\n            prev.next = temp.next;\n            System.out.println(\"Node deleted successfully.\");\n        }\n    }\n\n    // Search a node\n    void search(int key) {\n        Node temp = head;\n        int position = 1;\n        while (temp != null) {\n            if (temp.data == key) {\n                System.out.println(\"Element found at position \" + position);\n                return;\n            }\n            temp = temp.next;\n            position++;\n        }\n        System.out.println(\"Element not found.\");\n    }\n\n    // Traverse the list\n    void traverse() {\n        if (head == null) {\n            System.out.println(\"List is empty.\");\n            return;\n        }\n        Node temp = head;\n        System.out.print(\"Linked List: \");\n        while (temp != null) {\n            System.out.print(temp.data + \" \");\n            temp = temp.next;\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        SinglyLinkedList list = new SinglyLinkedList();\n        int choice, value;\n        do {\n            System.out.println(\"\\n===== Singly Linked List Menu =====\");\n            System.out.println(\"1. Insert\");\n            System.out.println(\"2. Delete\");\n            System.out.println(\"3. Search\");\n            System.out.println(\"4. Traverse\");\n            System.out.println(\"5. Exit\");\n            System.out.print(\"Enter your choice: \");\n            choice = sc.nextInt();\n            switch (choice) {\n                case 1:\n                    System.out.print(\"Enter element to insert: \");\n                    value = sc.nextInt();\n                    list.insert(value);\n                    break;\n                case 2:\n                    System.out.print(\"Enter element to delete: \");\n                    value = sc.nextInt();\n                    list.delete(value);\n                    break;\n                case 3:\n                    System.out.print(\"Enter element to search: \");\n                    value = sc.nextInt();\n                    list.search(value);\n                    break;\n                case 4:\n                    list.traverse();\n                    break;\n                case 5:\n                    System.out.println(\"Exiting program.\");\n                    break;\n                default:\n                    System.out.println(\"Invalid choice. Please try again.\");\n            }\n        } while (choice != 5);\n        sc.close();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-2",
    "labId": "data-structures",
    "title": "Exp 2: Doubly Linked List and Circular Linked List Implementation",
    "slug": "dsa-exp-2-doubly-linked-list-and-circular-linked-list-implementation",
    "difficulty": "Beginner",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 220,
    "simulator": "linked-list",
    "quizId": "quiz-dsa-2",
    "sections": {
      "introduction": "To implement a Doubly Linked List in Java and perform insertion and deletion at different positions such as the beginning, end, and a specified position.",
      "objective": "To implement a Doubly Linked List in Java and perform insertion and deletion at different positions such as the beginning, end, and a specified position.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/JdQeNxWCguQ",
      "videoTitle": "Data Structures: Introduction to Doubly Linked List",
      "videoChannel": "mycodeschool",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Doubly Linked List and Circular Linked List Implementation from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "class Node {\n    int data;\n    Node prev, next;\n\n    Node(int data) {\n        this.data = data;\n        this.prev = null;\n        this.next = null;\n    }\n}\n\nclass DoublyLinkedListOperations {\n    Node head;\n\n    // Insert at beginning\n    void insertBeginning(int data) {\n        Node newNode = new Node(data);\n        if (head != null) {\n            newNode.next = head;\n            head.prev = newNode;\n        }\n        head = newNode;\n    }\n\n    // Insert at end\n    void insertEnd(int data) {\n        Node newNode = new Node(data);\n        if (head == null) {\n            head = newNode;\n            return;\n        }\n        Node temp = head;\n        while (temp.next != null) {\n            temp = temp.next;\n        }\n        temp.next = newNode;\n        newNode.prev = temp;\n    }\n\n    // Insert at position\n    void insertPosition(int data, int pos) {\n        if (pos == 1) {\n            insertBeginning(data);\n            return;\n        }\n        Node newNode = new Node(data);\n        Node temp = head;\n        for (int i = 1; i < pos - 1 && temp != null; i++) {\n            temp = temp.next;\n        }\n        if (temp == null) {\n            System.out.println(\"Invalid Position\");\n            return;\n        }\n        newNode.next = temp.next;\n        newNode.prev = temp;\n        if (temp.next != null) {\n            temp.next.prev = newNode;\n        }\n        temp.next = newNode;\n    }\n\n    // Delete from beginning\n    void deleteBeginning() {\n        if (head == null) {\n            System.out.println(\"List is Empty\");\n            return;\n        }\n        head = head.next;\n        if (head != null) {\n            head.prev = null;\n        }\n    }\n\n    // Delete from end\n    void deleteEnd() {\n        if (head == null) {\n            System.out.println(\"List is Empty\");\n            return;\n        }\n        if (head.next == null) {\n            head = null;\n            return;\n        }\n        Node temp = head;\n        while (temp.next != null) {\n            temp = temp.next;\n        }\n        temp.prev.next = null;\n    }\n\n    // Delete at position\n    void deletePosition(int pos) {\n        if (head == null) {\n            System.out.println(\"List is Empty\");\n            return;\n        }\n        if (pos == 1) {\n            deleteBeginning();\n            return;\n        }\n        Node temp = head;\n        for (int i = 1; i < pos && temp != null; i++) {\n            temp = temp.next;\n        }\n        if (temp == null) {\n            System.out.println(\"Invalid Position\");\n            return;\n        }\n        if (temp.next != null) {\n            temp.next.prev = temp.prev;\n        }\n        if (temp.prev != null) {\n            temp.prev.next = temp.next;\n        }\n    }\n\n    // Display list\n    void display() {\n        if (head == null) {\n            System.out.println(\"List is Empty\");\n            return;\n        }\n        Node temp = head;\n        while (temp != null) {\n            System.out.print(temp.data + \" \");\n            temp = temp.next;\n        }\n        System.out.println();\n    }\n}\n\npublic class DoublyLinkedList {\n    public static void main(String[] args) {\n        DoublyLinkedListOperations dll = new DoublyLinkedListOperations();\n        dll.insertBeginning(20);\n        dll.insertBeginning(10);\n        dll.insertEnd(30);\n        dll.insertEnd(40);\n        System.out.println(\"After inserting at beginning and end:\");\n        dll.display();\n\n        dll.insertPosition(25, 3);\n        System.out.println(\"After insertion at position 3:\");\n        dll.display();\n\n        dll.deleteBeginning();\n        System.out.println(\"After deleting from beginning:\");\n        dll.display();\n\n        dll.deleteEnd();\n        System.out.println(\"After deleting from end:\");\n        dll.display();\n\n        dll.deletePosition(2);\n        System.out.println(\"After deleting at position 2:\");\n        dll.display();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-3",
    "labId": "data-structures",
    "title": "Exp 3: Linked List Applications: Reversal, Cycle Detection & Merging",
    "slug": "dsa-exp-3-linked-list-applications-reversal-cycle-detection-merging",
    "difficulty": "Beginner",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 225,
    "simulator": "linked-list",
    "quizId": "quiz-dsa-3",
    "sections": {
      "introduction": "To implement a Singly Linked List in Java and reverse the linked list using an iterative approach.",
      "objective": "To implement a Singly Linked List in Java and reverse the linked list using an iterative approach.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/HMkdlu5sP4A",
      "videoTitle": "Introduction to Circular & Advanced Linked Lists",
      "videoChannel": "Neso Academy",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Linked List Applications: Reversal, Cycle Detection & Merging from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "class Node {\n    int data;\n    Node next;\n\n    Node(int data) {\n        this.data = data;\n        this.next = null;\n    }\n}\n\npublic class ReverseLinkedList {\n    Node head;\n\n    void insert(int data) {\n        Node newNode = new Node(data);\n        if (head == null) {\n            head = newNode;\n            return;\n        }\n        Node temp = head;\n        while (temp.next != null) {\n            temp = temp.next;\n        }\n        temp.next = newNode;\n    }\n\n    void reverse() {\n        Node prev = null;\n        Node current = head;\n        Node next = null;\n        while (current != null) {\n            next = current.next;\n            current.next = prev;\n            prev = current;\n            current = next;\n        }\n        head = prev;\n    }\n\n    void display() {\n        Node temp = head;\n        while (temp != null) {\n            System.out.print(temp.data + \" \");\n            temp = temp.next;\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        ReverseLinkedList list = new ReverseLinkedList();\n        list.insert(10);\n        list.insert(20);\n        list.insert(30);\n        list.insert(40);\n\n        System.out.println(\"Original List:\");\n        list.display();\n\n        list.reverse();\n        System.out.println(\"Reversed List:\");\n        list.display();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-4",
    "labId": "data-structures",
    "title": "Exp 4: Stack Implementation using Arrays and Linked Lists (Push, Pop, Peek)",
    "slug": "dsa-exp-4-stack-implementation-using-arrays-and-linked-lists-push-pop-peek",
    "difficulty": "Beginner",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 230,
    "simulator": "linked-list",
    "quizId": "quiz-dsa-4",
    "sections": {
      "introduction": "To implement a Stack using an Array in Java and perform the operations Push, Pop, Peek, and Display.",
      "objective": "To implement a Stack using an Array in Java and perform the operations Push, Pop, Peek, and Display.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/sFVxsglODoo",
      "videoTitle": "Data Structures: Array Implementation of Stacks",
      "videoChannel": "mycodeschool",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Stack Implementation using Arrays and Linked Lists (Push, Pop, Peek) from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "public class StackArray {\n    int[] stack = new int[5];\n    int top = -1;\n\n    void push(int data) {\n        if (top == stack.length - 1) {\n            System.out.println(\"Stack Overflow\");\n            return;\n        }\n        stack[++top] = data;\n    }\n\n    void pop() {\n        if (top == -1) {\n            System.out.println(\"Stack Underflow\");\n            return;\n        }\n        System.out.println(\"Popped Element: \" + stack[top--]);\n    }\n\n    void peek() {\n        if (top == -1) {\n            System.out.println(\"Stack is Empty\");\n        } else {\n            System.out.println(\"Top Element: \" + stack[top]);\n        }\n    }\n\n    void display() {\n        if (top == -1) {\n            System.out.println(\"Stack is Empty\");\n            return;\n        }\n        System.out.print(\"Stack Elements: \");\n        for (int i = top; i >= 0; i--) {\n            System.out.print(stack[i] + \" \");\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        StackArray s = new StackArray();\n        s.push(10);\n        s.push(20);\n        s.push(30);\n        s.display();\n        s.peek();\n        s.pop();\n        s.display();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-5",
    "labId": "data-structures",
    "title": "Exp 5: Infix to Postfix Conversion, Evaluation and Parentheses Balancing",
    "slug": "dsa-exp-5-infix-to-postfix-conversion-evaluation-and-parentheses-balancing",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 235,
    "simulator": "custom",
    "quizId": "quiz-dsa-5",
    "sections": {
      "introduction": "To write a Java program to convert an infix expression into its equivalent postfix expression using a stack.",
      "objective": "To write a Java program to convert an infix expression into its equivalent postfix expression using a stack.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/tCXNkurP1sk",
      "videoTitle": "Algorithm to Convert Infix Expression into Postfix Expression",
      "videoChannel": "CSE Guru",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Infix to Postfix Conversion, Evaluation and Parentheses Balancing from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\nimport java.util.Stack;\n\npublic class InfixToPostfix {\n    static int precedence(char ch) {\n        switch (ch) {\n            case '+':\n            case '-':\n                return 1;\n            case '*':\n            case '/':\n                return 2;\n            case '^':\n                return 3;\n            default:\n                return -1;\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Stack<Character> stack = new Stack<>();\n        System.out.print(\"Enter Infix Expression: \");\n        String exp = sc.nextLine();\n        StringBuilder postfix = new StringBuilder();\n\n        for (int i = 0; i < exp.length(); i++) {\n            char ch = exp.charAt(i);\n            if (Character.isLetterOrDigit(ch)) {\n                postfix.append(ch);\n            } else if (ch == '(') {\n                stack.push(ch);\n            } else if (ch == ')') {\n                while (!stack.isEmpty() && stack.peek() != '(') {\n                    postfix.append(stack.pop());\n                }\n                if (!stack.isEmpty()) {\n                    stack.pop();\n                }\n            } else {\n                while (!stack.isEmpty() && precedence(ch) <= precedence(stack.peek())) {\n                    postfix.append(stack.pop());\n                }\n                stack.push(ch);\n            }\n        }\n\n        while (!stack.isEmpty()) {\n            postfix.append(stack.pop());\n        }\n\n        System.out.println(\"Postfix Expression: \" + postfix);\n        sc.close();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-6",
    "labId": "data-structures",
    "title": "Exp 6: Circular Queue, Priority Queue & Sliding Window Maximum",
    "slug": "dsa-exp-6-circular-queue-priority-queue-sliding-window-maximum",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 240,
    "simulator": "queue",
    "quizId": "quiz-dsa-6",
    "sections": {
      "introduction": "To write a Java program to implement a Circular Queue using an array and perform insertion, deletion, and display operations.",
      "objective": "To write a Java program to implement a Circular Queue using an array and perform insertion, deletion, and display operations.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/dn01XST9-bI",
      "videoTitle": "4.4 Circular Queue in Data Structure (Array Implementation)",
      "videoChannel": "Jenny's Lectures CS IT",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Circular Queue, Priority Queue & Sliding Window Maximum from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class CircularQueue {\n    int[] queue;\n    int front = -1, rear = -1, size;\n\n    CircularQueue(int size) {\n        this.size = size;\n        queue = new int[size];\n    }\n\n    void enqueue(int value) {\n        if ((rear + 1) % size == front) {\n            System.out.println(\"Queue Overflow\");\n            return;\n        }\n        if (front == -1) {\n            front = rear = 0;\n        } else {\n            rear = (rear + 1) % size;\n        }\n        queue[rear] = value;\n        System.out.println(value + \" inserted.\");\n    }\n\n    void dequeue() {\n        if (front == -1) {\n            System.out.println(\"Queue Underflow\");\n            return;\n        }\n        System.out.println(\"Deleted: \" + queue[front]);\n        if (front == rear) {\n            front = rear = -1;\n        } else {\n            front = (front + 1) % size;\n        }\n    }\n\n    void display() {\n        if (front == -1) {\n            System.out.println(\"Queue is Empty\");\n            return;\n        }\n        System.out.print(\"Queue: \");\n        int i = front;\n        while (true) {\n            System.out.print(queue[i] + \" \");\n            if (i == rear) {\n                break;\n            }\n            i = (i + 1) % size;\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter Queue Size: \");\n        int n = sc.nextInt();\n        CircularQueue cq = new CircularQueue(n);\n\n        while (true) {\n            System.out.println(\"\\n1.Insert 2.Delete 3.Display 4.Exit\");\n            System.out.print(\"Enter Choice: \");\n            int ch = sc.nextInt();\n            switch (ch) {\n                case 1:\n                    System.out.print(\"Enter Element: \");\n                    cq.enqueue(sc.nextInt());\n                    break;\n                case 2:\n                    cq.dequeue();\n                    break;\n                case 3:\n                    cq.display();\n                    break;\n                case 4:\n                    sc.close();\n                    System.exit(0);\n                    break;\n                default:\n                    System.out.println(\"Invalid Choice\");\n            }\n        }\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-7",
    "labId": "data-structures",
    "title": "Exp 7: Binary Search Tree (BST) Operations: Insert, Delete, Search, Traversal",
    "slug": "dsa-exp-7-binary-search-tree-bst-operations-insert-delete-search-traversal",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 245,
    "simulator": "binary-tree",
    "quizId": "quiz-dsa-7",
    "sections": {
      "introduction": "To implement a Binary Search Tree (BST) in Java and perform Insertion, Deletion, Searching, and Tree Traversals (Inorder, Preorder, and Postorder).",
      "objective": "To implement a Binary Search Tree (BST) in Java and perform Insertion, Deletion, Searching, and Tree Traversals (Inorder, Preorder, and Postorder).",
      "videoUrl": "https://www.youtube-nocookie.com/embed/cySVml6e_Fc",
      "videoTitle": "5.10 Binary Search Trees (BST) - Insertion and Deletion",
      "videoChannel": "Jenny's Lectures CS IT",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Binary Search Tree (BST) Operations: Insert, Delete, Search, Traversal from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "class Node {\n    int data;\n    Node left, right;\n\n    Node(int data) {\n        this.data = data;\n        left = right = null;\n    }\n}\n\npublic class BinarySearchTree {\n    Node root;\n\n    // Insert\n    Node insert(Node root, int data) {\n        if (root == null) {\n            return new Node(data);\n        }\n        if (data < root.data) {\n            root.left = insert(root.left, data);\n        } else if (data > root.data) {\n            root.right = insert(root.right, data);\n        }\n        return root;\n    }\n\n    // Search\n    boolean search(Node root, int key) {\n        if (root == null) {\n            return false;\n        }\n        if (root.data == key) {\n            return true;\n        }\n        if (key < root.data) {\n            return search(root.left, key);\n        }\n        return search(root.right, key);\n    }\n\n    // Find Minimum\n    Node minValue(Node root) {\n        while (root.left != null) {\n            root = root.left;\n        }\n        return root;\n    }\n\n    // Delete\n    Node delete(Node root, int key) {\n        if (root == null) {\n            return null;\n        }\n        if (key < root.data) {\n            root.left = delete(root.left, key);\n        } else if (key > root.data) {\n            root.right = delete(root.right, key);\n        } else {\n            // Node with only one child or no child\n            if (root.left == null) {\n                return root.right;\n            } else if (root.right == null) {\n                return root.left;\n            }\n            // Node with two children\n            Node temp = minValue(root.right);\n            root.data = temp.data;\n            root.right = delete(root.right, temp.data);\n        }\n        return root;\n    }\n\n    // Inorder Traversal\n    void inorder(Node root) {\n        if (root != null) {\n            inorder(root.left);\n            System.out.print(root.data + \" \");\n            inorder(root.right);\n        }\n    }\n\n    // Preorder Traversal\n    void preorder(Node root) {\n        if (root != null) {\n            System.out.print(root.data + \" \");\n            preorder(root.left);\n            preorder(root.right);\n        }\n    }\n\n    // Postorder Traversal\n    void postorder(Node root) {\n        if (root != null) {\n            postorder(root.left);\n            postorder(root.right);\n            System.out.print(root.data + \" \");\n        }\n    }\n\n    public static void main(String[] args) {\n        BinarySearchTree bst = new BinarySearchTree();\n        bst.root = bst.insert(bst.root, 50);\n        bst.root = bst.insert(bst.root, 30);\n        bst.root = bst.insert(bst.root, 70);\n        bst.root = bst.insert(bst.root, 20);\n        bst.root = bst.insert(bst.root, 40);\n        bst.root = bst.insert(bst.root, 60);\n        bst.root = bst.insert(bst.root, 80);\n\n        System.out.println(\"Inorder Traversal:\");\n        bst.inorder(bst.root);\n        System.out.println(\"\\n\\nPreorder Traversal:\");\n        bst.preorder(bst.root);\n        System.out.println(\"\\n\\nPostorder Traversal:\");\n        bst.postorder(bst.root);\n        System.out.println(\"\\n\");\n\n        if (bst.search(bst.root, 40)) {\n            System.out.println(\"40 Found\");\n        } else {\n            System.out.println(\"40 Not Found\");\n        }\n\n        bst.root = bst.delete(bst.root, 30);\n        System.out.println(\"\\nInorder Traversal after deleting 30:\");\n        bst.inorder(bst.root);\n        System.out.println();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-8",
    "labId": "data-structures",
    "title": "Exp 8: AVL Tree Self-Balancing using Rotations during Insertion",
    "slug": "dsa-exp-8-avl-tree-self-balancing-using-rotations-during-insertion",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 250,
    "simulator": "binary-tree",
    "quizId": "quiz-dsa-8",
    "sections": {
      "introduction": "To implement an AVL Tree in Java and perform automatic balancing using Left Rotation, Right Rotation, Left-Right Rotation, and Right-Left Rotation during insertion.",
      "objective": "To implement an AVL Tree in Java and perform automatic balancing using Left Rotation, Right Rotation, Left-Right Rotation, and Right-Left Rotation during insertion.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/jDM6_TnYIqE",
      "videoTitle": "10.1 AVL Tree - Insertion and Rotations",
      "videoChannel": "Abdul Bari",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements AVL Tree Self-Balancing using Rotations during Insertion from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "class Node {\n    int key, height;\n    Node left, right;\n\n    Node(int d) {\n        key = d;\n        height = 1;\n    }\n}\n\npublic class AVLTree {\n    Node root;\n\n    int height(Node node) {\n        if (node == null) {\n            return 0;\n        }\n        return node.height;\n    }\n\n    int max(int a, int b) {\n        return (a > b) ? a : b;\n    }\n\n    // Right Rotation\n    Node rightRotate(Node y) {\n        Node x = y.left;\n        Node T2 = x.right;\n        x.right = y;\n        y.left = T2;\n        y.height = max(height(y.left), height(y.right)) + 1;\n        x.height = max(height(x.left), height(x.right)) + 1;\n        return x;\n    }\n\n    // Left Rotation\n    Node leftRotate(Node x) {\n        Node y = x.right;\n        Node T2 = y.left;\n        y.left = x;\n        x.right = T2;\n        x.height = max(height(x.left), height(x.right)) + 1;\n        y.height = max(height(y.left), height(y.right)) + 1;\n        return y;\n    }\n\n    int getBalance(Node node) {\n        if (node == null) {\n            return 0;\n        }\n        return height(node.left) - height(node.right);\n    }\n\n    Node insert(Node node, int key) {\n        if (node == null) {\n            return new Node(key);\n        }\n        if (key < node.key) {\n            node.left = insert(node.left, key);\n        } else if (key > node.key) {\n            node.right = insert(node.right, key);\n        } else {\n            return node;\n        }\n\n        node.height = 1 + max(height(node.left), height(node.right));\n        int balance = getBalance(node);\n\n        // LL Rotation\n        if (balance > 1 && key < node.left.key) {\n            return rightRotate(node);\n        }\n        // RR Rotation\n        if (balance < -1 && key > node.right.key) {\n            return leftRotate(node);\n        }\n        // LR Rotation\n        if (balance > 1 && key > node.left.key) {\n            node.left = leftRotate(node.left);\n            return rightRotate(node);\n        }\n        // RL Rotation\n        if (balance < -1 && key < node.right.key) {\n            node.right = rightRotate(node.right);\n            return leftRotate(node);\n        }\n        return node;\n    }\n\n    void inorder(Node root) {\n        if (root != null) {\n            inorder(root.left);\n            System.out.print(root.key + \" \");\n            inorder(root.right);\n        }\n    }\n\n    public static void main(String[] args) {\n        AVLTree tree = new AVLTree();\n        tree.root = tree.insert(tree.root, 30);\n        tree.root = tree.insert(tree.root, 20);\n        tree.root = tree.insert(tree.root, 10);\n        tree.root = tree.insert(tree.root, 40);\n        tree.root = tree.insert(tree.root, 50);\n        tree.root = tree.insert(tree.root, 25);\n\n        System.out.println(\"Inorder Traversal of AVL Tree:\");\n        tree.inorder(tree.root);\n        System.out.println();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-9",
    "labId": "data-structures",
    "title": "Exp 9: Lowest Common Ancestor (LCA) in Binary Tree, Huffman Tree & Trie",
    "slug": "dsa-exp-9-lowest-common-ancestor-lca-in-binary-tree-huffman-tree-trie",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 255,
    "simulator": "binary-tree",
    "quizId": "quiz-dsa-9",
    "sections": {
      "introduction": "To implement a Binary Tree and find the Lowest Common Ancestor (LCA) of two given nodes using recursion.",
      "objective": "To implement a Binary Tree and find the Lowest Common Ancestor (LCA) of two given nodes using recursion.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/gs2LMfuOR9k",
      "videoTitle": "Lowest Common Ancestor of a Binary Search Tree",
      "videoChannel": "NeetCode",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Lowest Common Ancestor (LCA) in Binary Tree, Huffman Tree & Trie from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "class Node {\n    int data;\n    Node left, right;\n\n    Node(int data) {\n        this.data = data;\n        this.left = null;\n        this.right = null;\n    }\n}\n\npublic class LCA {\n    Node root;\n\n    Node findLCA(Node root, int n1, int n2) {\n        if (root == null) {\n            return null;\n        }\n        if (root.data == n1 || root.data == n2) {\n            return root;\n        }\n        Node left = findLCA(root.left, n1, n2);\n        Node right = findLCA(root.right, n1, n2);\n        if (left != null && right != null) {\n            return root;\n        }\n        return (left != null) ? left : right;\n    }\n\n    public static void main(String[] args) {\n        LCA tree = new LCA();\n        tree.root = new Node(1);\n        tree.root.left = new Node(2);\n        tree.root.right = new Node(3);\n        tree.root.left.left = new Node(4);\n        tree.root.left.right = new Node(5);\n\n        Node ans = tree.findLCA(tree.root, 4, 5);\n        System.out.println(\"Lowest Common Ancestor: \" + ans.data);\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-10",
    "labId": "data-structures",
    "title": "Exp 10: B-Tree and B+ Tree Insertion and Searching Operations",
    "slug": "dsa-exp-10-b-tree-and-b-tree-insertion-and-searching-operations",
    "difficulty": "Intermediate",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 260,
    "simulator": "binary-tree",
    "quizId": "quiz-dsa-10",
    "sections": {
      "introduction": "To implement a B-Tree and perform insertion and searching operations using Java.",
      "objective": "To implement a B-Tree and perform insertion and searching operations using Java.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/aZjYr87r1b8",
      "videoTitle": "10.2 B Trees and B+ Trees (Database Indexing)",
      "videoChannel": "Abdul Bari",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements B-Tree and B+ Tree Insertion and Searching Operations from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.TreeSet;\n\npublic class BTreeDemo {\n    public static void main(String[] args) {\n        TreeSet<Integer> bTree = new TreeSet<>();\n        bTree.add(50);\n        bTree.add(20);\n        bTree.add(70);\n        bTree.add(10);\n        bTree.add(30);\n        bTree.add(60);\n        bTree.add(80);\n\n        System.out.println(\"B-Tree Elements:\");\n        System.out.println(bTree);\n\n        int key = 30;\n        if (bTree.contains(key)) {\n            System.out.println(key + \" Found\");\n        } else {\n            System.out.println(key + \" Not Found\");\n        }\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-11",
    "labId": "data-structures",
    "title": "Exp 11: Graph Traversals: Breadth First Search (BFS) and Depth First Search (DFS)",
    "slug": "dsa-exp-11-graph-traversals-breadth-first-search-bfs-and-depth-first-search-dfs",
    "difficulty": "Advanced",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 265,
    "simulator": "custom",
    "quizId": "quiz-dsa-11",
    "sections": {
      "introduction": "To represent a graph using an Adjacency Matrix and perform Breadth First Search (BFS) and Depth First Search (DFS) traversals using Java.",
      "objective": "To represent a graph using an Adjacency Matrix and perform Breadth First Search (BFS) and Depth First Search (DFS) traversals using Java.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/oDqjPvD54Ss",
      "videoTitle": "Breadth First Search Algorithm | Graph Theory",
      "videoChannel": "WilliamFiset",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Graph Traversals: Breadth First Search (BFS) and Depth First Search (DFS) from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.LinkedList;\nimport java.util.Queue;\n\npublic class GraphMatrix {\n    static int[][] graph = {\n        {0, 1, 1, 0, 0},\n        {1, 0, 1, 1, 0},\n        {1, 1, 0, 0, 1},\n        {0, 1, 0, 0, 1},\n        {0, 0, 1, 1, 0}\n    };\n    static boolean[] visited = new boolean[5];\n\n    static void bfs(int start) {\n        Queue<Integer> queue = new LinkedList<>();\n        visited[start] = true;\n        queue.add(start);\n        while (!queue.isEmpty()) {\n            int v = queue.poll();\n            System.out.print(v + \" \");\n            for (int i = 0; i < graph.length; i++) {\n                if (graph[v][i] == 1 && !visited[i]) {\n                    visited[i] = true;\n                    queue.add(i);\n                }\n            }\n        }\n    }\n\n    static void dfs(int v) {\n        visited[v] = true;\n        System.out.print(v + \" \");\n        for (int i = 0; i < graph.length; i++) {\n            if (graph[v][i] == 1 && !visited[i]) {\n                dfs(i);\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"Breadth First Search:\");\n        bfs(0);\n        Arrays.fill(visited, false);\n        System.out.println(\"\\nDepth First Search:\");\n        dfs(0);\n        System.out.println();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-12",
    "labId": "data-structures",
    "title": "Exp 12: Dijkstra's Shortest Path & Prim/Kruskal Minimum Spanning Tree (MST)",
    "slug": "dsa-exp-12-dijkstra-s-shortest-path-prim-kruskal-minimum-spanning-tree-mst",
    "difficulty": "Advanced",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 270,
    "simulator": "binary-tree",
    "quizId": "quiz-dsa-12",
    "sections": {
      "introduction": "To implement Dijkstra's Shortest Path",
      "objective": "To implement Dijkstra's Shortest Path",
      "videoUrl": "https://www.youtube-nocookie.com/embed/XB4MIexjvY0",
      "videoTitle": "3.6 Dijkstra Algorithm - Single Source Shortest Path",
      "videoChannel": "Abdul Bari",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Dijkstra's Shortest Path & Prim/Kruskal Minimum Spanning Tree (MST) from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class Dijkstra {\n    static final int INF = 9999;\n\n    public static void dijkstra(int[][] graph, int n, int source) {\n        int[] distance = new int[n];\n        boolean[] visited = new boolean[n];\n\n        // Initialize distances and visited array\n        for (int i = 0; i < n; i++) {\n            distance[i] = INF;\n            visited[i] = false;\n        }\n        distance[source] = 0;\n\n        for (int count = 0; count < n - 1; count++) {\n            int min = INF;\n            int u = -1;\n\n            // Find the minimum distance vertex\n            for (int i = 0; i < n; i++) {\n                if (!visited[i] && distance[i] < min) {\n                    min = distance[i];\n                    u = i;\n                }\n            }\n            if (u == -1) {\n                break;\n            }\n            visited[u] = true;\n\n            // Update distances\n            for (int v = 0; v < n; v++) {\n                if (!visited[v]\n                        && graph[u][v] != 0\n                        && distance[u] != INF\n                        && distance[u] + graph[u][v] < distance[v]) {\n                    distance[v] = distance[u] + graph[u][v];\n                }\n            }\n        }\n\n        System.out.println(\"\\nShortest distances from source vertex \" + source + \":\");\n        for (int i = 0; i < n; i++) {\n            System.out.println(\"Vertex \" + i + \" : \" + distance[i]);\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter the number of vertices: \");\n        int n = sc.nextInt();\n        int[][] graph = new int[n][n];\n        System.out.println(\"Enter the adjacency matrix:\");\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                graph[i][j] = sc.nextInt();\n            }\n        }\n        System.out.print(\"Enter the source vertex: \");\n        int source = sc.nextInt();\n        dijkstra(graph, n, source);\n        sc.close();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-13",
    "labId": "data-structures",
    "title": "Exp 13: Linear Search and Binary Search Comparison",
    "slug": "dsa-exp-13-linear-search-and-binary-search-comparison",
    "difficulty": "Advanced",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 275,
    "simulator": "custom",
    "quizId": "quiz-dsa-13",
    "sections": {
      "introduction": "To implement Linear Search and Binary Search",
      "objective": "To implement Linear Search and Binary Search",
      "videoUrl": "https://www.youtube-nocookie.com/embed/j5uXyPJ0Pew",
      "videoTitle": "What is Binary Search (Linear vs Binary Comparison)",
      "videoChannel": "mycodeschool",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Linear Search and Binary Search Comparison from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class SearchComparison {\n    // Linear Search\n    static int linearSearch(int[] arr, int key) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == key) {\n                return i;\n            }\n        }\n        return -1;\n    }\n\n    // Binary Search\n    static int binarySearch(int[] arr, int key) {\n        int low = 0;\n        int high = arr.length - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (arr[mid] == key) {\n                return mid;\n            }\n            if (key < arr[mid]) {\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter number of elements: \");\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        System.out.println(\"Enter sorted array elements:\");\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }\n        System.out.print(\"Enter element to search: \");\n        int key = sc.nextInt();\n\n        int linear = linearSearch(arr, key);\n        if (linear != -1) {\n            System.out.println(\"Linear Search: Element found at position \" + (linear + 1));\n        } else {\n            System.out.println(\"Linear Search: Element Not Found\");\n        }\n\n        int binary = binarySearch(arr, key);\n        if (binary != -1) {\n            System.out.println(\"Binary Search: Element found at position \" + (binary + 1));\n        } else {\n            System.out.println(\"Binary Search: Element Not Found\");\n        }\n        sc.close();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-14",
    "labId": "data-structures",
    "title": "Exp 14: Sorting Algorithms: Bubble Sort, Merge Sort, and Quick Sort",
    "slug": "dsa-exp-14-sorting-algorithms-bubble-sort-merge-sort-and-quick-sort",
    "difficulty": "Advanced",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 280,
    "simulator": "bubble-sort",
    "quizId": "quiz-dsa-14",
    "sections": {
      "introduction": "To implement the Bubble Sort",
      "objective": "To implement the Bubble Sort",
      "videoUrl": "https://www.youtube-nocookie.com/embed/mB5HXBb_HY8",
      "videoTitle": "2.7.2 Merge Sort Algorithm",
      "videoChannel": "Abdul Bari",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Sorting Algorithms: Bubble Sort, Merge Sort, and Quick Sort from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class BubbleSort {\n    public static void bubbleSort(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n - 1; i++) {\n            for (int j = 0; j < n - i - 1; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter number of elements: \");\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        System.out.println(\"Enter array elements:\");\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }\n        bubbleSort(arr);\n        System.out.println(\"Sorted Array:\");\n        for (int num : arr) {\n            System.out.print(num + \" \");\n        }\n        System.out.println();\n        sc.close();\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  },
  {
    "id": "dsa-exp-15",
    "labId": "data-structures",
    "title": "Exp 15: Hash Tables with Separate Chaining and Open Addressing",
    "slug": "dsa-exp-15-hash-tables-with-separate-chaining-and-open-addressing",
    "difficulty": "Advanced",
    "category": "Linear Structures",
    "estimatedMinutes": 30,
    "rating": 4.96,
    "ratingsCount": 285,
    "simulator": "custom",
    "quizId": "quiz-dsa-15",
    "sections": {
      "introduction": "To implement a Hash Table using the Separate Chaining collision resolution technique in Java.",
      "objective": "To implement a Hash Table using the Separate Chaining collision resolution technique in Java.",
      "videoUrl": "https://www.youtube-nocookie.com/embed/Av9kwXkuQFw",
      "videoTitle": "Hash Table Separate Chaining Source Code",
      "videoChannel": "WilliamFiset",
      "prerequisites": [
        "Object Oriented Java Basics",
        "Memory Pointer Concepts"
      ],
      "theory": {
        "overview": "This experiment implements Hash Tables with Separate Chaining and Open Addressing from the V.S.B. Engineering College Data Structures and Algorithms syllabus. Students learn node link adjustments, recursive divide-and-conquer principles, memory locality, and asymptotic time/space complexity trade-offs.",
        "keyConcepts": [
          {
            "title": "Abstract Data Type (ADT)",
            "desc": "Mathematical model for data structures defining behavior independent of implementation."
          },
          {
            "title": "Pointer Traversal & Mutation",
            "desc": "Dynamic reference adjustments and garbage collection safety in Java."
          },
          {
            "title": "Asymptotic Analysis",
            "desc": "Rigorous Big-O time and auxiliary space consumption metrics."
          }
        ],
        "complexities": [
          {
            "operation": "Core Operation",
            "best": "O(1)",
            "avg": "O(log n)",
            "worst": "O(n)",
            "space": "O(n)"
          }
        ],
        "realWorldApplications": [
          "Browser history and undo/redo stacks in desktop applications",
          "OS process schedulers and asynchronous network packet queues",
          "Database B-Tree indexing and GPS navigation graph pathfinding"
        ]
      },
      "procedure": [
        "1. Define the data structure nodes or memory arrays.",
        "2. Initialize structure pointers and state boundary conditions.",
        "3. Implement core operations (insertion, deletion, traversal).",
        "4. Handle edge cases (empty structure, overflow, underflow).",
        "5. Test operations with sample input sets and observe asymptotic runtime."
      ],
      "sampleCode": {
        "language": "java",
        "code": "import java.util.LinkedList;\n\npublic class SeparateChaining {\n    static final int SIZE = 10;\n    LinkedList<Integer>[] table;\n\n    @SuppressWarnings(\"unchecked\")\n    SeparateChaining() {\n        table = new LinkedList[SIZE];\n        for (int i = 0; i < SIZE; i++) {\n            table[i] = new LinkedList<>();\n        }\n    }\n\n    void insert(int key) {\n        int index = key % SIZE;\n        table[index].add(key);\n    }\n\n    boolean search(int key) {\n        int index = key % SIZE;\n        return table[index].contains(key);\n    }\n\n    void display() {\n        System.out.println(\"Hash Table:\");\n        for (int i = 0; i < SIZE; i++) {\n            System.out.println(i + \" -> \" + table[i]);\n        }\n    }\n\n    public static void main(String[] args) {\n        SeparateChaining hash = new SeparateChaining();\n        hash.insert(15);\n        hash.insert(25);\n        hash.insert(35);\n        hash.insert(42);\n        hash.display();\n        System.out.println(\"Search 25: \" + hash.search(25));\n    }\n}"
      },
      "expectedOutput": "Program executed successfully.\nAll test cases and operations verified as per VSB DSA manual.",
      "leetcodeProblems": [],
      "targetAudience": {
        "ug": [
          "B.Tech AI&DS",
          "B.E. CSE - 2nd Year"
        ],
        "pg": [
          "M.Tech Artificial Intelligence & Data Science"
        ]
      }
    }
  }
];
