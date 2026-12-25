export interface ResourceItem {
  id?: string;
  subject: string;
  title: string;
  unit: number | 'All';
  type: 'Lab Material' | 'Lab Manual' | 'Video Tutorial' | 'Virtual Lab';
  provider: 'Academic Curriculum' | 'Official Docs' | 'Virtual Labs Manual' | 'YouTube Video' | 'Simulation Studio' | string;
  format: 'Web Guide' | 'Interactive Tutorial' | 'PDF Manual' | 'Documentation' | 'Video Guide' | 'Interactive Simulator';
  fileUrl: string;
  description: string;
  tags?: string[];
  duration?: string;
  language?: string;
  difficulty?: string;
}

export function getResourceId(res: { id?: string; subject?: string; title?: string }): string {
  if (res.id) return res.id;
  return `${res.subject || "material"}-${res.title || "guide"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getYouTubeEmbedUrl(url: string): string {
  if (!url) return "";
  try {
    if (url.includes("list=")) {
      const listMatch = url.match(/[?&]list=([^&#]+)/);
      if (listMatch && listMatch[1]) {
        return `https://www.youtube.com/embed/videoseries?list=${listMatch[1]}&rel=0`;
      }
    }
    if (url.includes("watch?v=")) {
      const vMatch = url.match(/[?&]v=([^&#]+)/);
      if (vMatch && vMatch[1]) {
        return `https://www.youtube.com/embed/${vMatch[1]}?rel=0`;
      }
    }
    if (url.includes("youtu.be/")) {
      const idMatch = url.match(/youtu\.be\/([^?&#]+)/);
      if (idMatch && idMatch[1]) {
        return `https://www.youtube.com/embed/${idMatch[1]}?rel=0`;
      }
    }
    if (url.includes("youtube.com/embed/")) {
      return url;
    }
  } catch (e) {
    console.error("Error parsing YouTube URL:", e);
  }
  return url;
}

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: 'video-dsa-tamil-masterclass',
    subject: 'Data Structures & Algorithms',
    title: 'DSA Mastery Playlist (Data Structures & Algorithms) in Tamil — code io',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLhP5RsB7fhE3eB5L3KXR7CH7tyP1NP7yL',
    description: '36-video Tamil playlist by code io covering ADTs, Big-O complexity, arrays, linked lists, stacks, queues, trees, BSTs, and dynamic programming.',
    duration: '36 Videos',
    language: 'Tamil',
    tags: ['DSA', 'Tamil Tutorial', 'Linked Lists', 'Trees', 'DP']
  },
  {
    id: 'video-datascience-tamil-masterclass',
    subject: 'Data Science & Analytics',
    title: 'Data Science & Machine Learning Full Course in Tamil — AI Coach John',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/watch?v=k6HOBjkUkE4',
    description: '18h 20m Tamil course by AI Coach John covering Python basics, Pandas, Matplotlib & Seaborn, statistics & hypothesis testing, regression, K-Means, and Streamlit deployment.',
    duration: '18h 20m',
    language: 'Tamil',
    tags: ['Data Science', 'Pandas', 'Statistics', 'Regression', 'Tamil']
  },
  {
    id: 'video-ml-tamil-series',
    subject: 'Machine Learning',
    title: 'Machine Learning in Tamil Playlist — Chill and Grow',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLorkqpg7qgkw8xqc-RmuCgfCWRWCRnN-u',
    description: '34-video Tamil playlist covering regression, decision trees, KNN, Random Forest, SVM, Naive Bayes, NumPy, cross-validation, Flask deployment, and intro GenAI/LLMs.',
    duration: '34 Videos',
    language: 'Tamil',
    tags: ['Machine Learning', 'Decision Trees', 'SVM', 'NumPy', 'Tamil']
  },
  {
    id: 'video-dbms-sql-tamil',
    subject: 'Database Management Systems',
    title: 'SQL Mastery Playlist (MySQL, Joins, Triggers & Normalization) in Tamil — code io',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLhP5RsB7fhE1z732ybmqvdrsWr0wNUgi5',
    description: '25-video Tamil playlist by code io covering MySQL setup, DDL/DML, constraints, keys, joins, triggers, normalization (1NF–5NF), ERD, and an 8-hour SQL full course.',
    duration: '25 Videos',
    language: 'Tamil',
    tags: ['DBMS', 'SQL', 'MySQL', 'Normalization', 'Tamil']
  },
  {
    id: 'video-os-gatesmashers',
    subject: 'Operating Systems',
    title: 'Operating Systems Complete Playlist — Gate Smashers (Hindi)',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p',
    description: '92-video Operating Systems playlist by Gate Smashers in Hindi (with English subtitles on select lectures) covering processes, fork(), scheduling, synchronization, deadlocks, memory, and security.',
    duration: '92 Videos',
    language: 'Hindi',
    tags: ['OS', 'Scheduling', 'Deadlocks', 'Semaphores']
  },
  {
    id: 'video-java-oop-tamil',
    subject: 'Java OOP',
    title: 'Object-Oriented Programming in Java (3h 38m) in Tamil — code io',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/watch?v=nqB3qAtDLKU',
    description: '3h 38m Tamil session by code io covering methods, recursion, classes, constructors, encapsulation, abstraction, inheritance, polymorphism, interfaces, exception handling, and file I/O.',
    duration: '3h 38m',
    language: 'Tamil',
    tags: ['Java', 'OOP', 'Exception Handling', 'File I/O', 'Tamil']
  },
  {
    id: 'video-c-programming-tamil',
    subject: 'C Programming',
    title: 'C Programming Playlist in Tamil — code io',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLhP5RsB7fhE3JWGm72JF7KoXbJmhLXlxB',
    description: '38-video Tamil playlist by code io covering data types, operators, conditionals, loops, arrays, pointers, structures, unions, file handling, dynamic memory allocation, and a complete course video.',
    duration: '38 Videos',
    language: 'Tamil',
    tags: ['C Programming', 'Pointers', 'Memory', 'File I/O', 'Tamil']
  },
  {
    id: 'video-networks-tamil',
    subject: 'Computer Networks',
    title: 'Computer Networks Playlist in Tamil — code io',
    unit: 'All',
    type: 'Video Tutorial',
    provider: 'YouTube Video',
    format: 'Video Guide',
    fileUrl: 'https://www.youtube.com/playlist?list=PLhP5RsB7fhE2SKgjmuWUdi2oedHqm1zi4',
    description: '64-video Tamil playlist by code io covering topologies, OSI 7 layers, transmission media, switching, TELNET, SSH, DNS, SNMP, and a full-syllabus revision video.',
    duration: '64 Videos',
    language: 'Tamil',
    tags: ['Networks', 'OSI Model', 'Switching', 'DNS', 'Tamil']
  },

  {
    id: 'sim-dsa-suite',
    subject: 'Data Structures & Algorithms',
    title: 'Interactive DSA Simulator & Visualizer Suite',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/data-structures',
    description: 'Interactive real-time execution engine for Singly/Doubly Linked Lists, Stacks, Queues, BSTs, AVL Rotations, and Sorting.',
    difficulty: 'Intermediate',
    tags: ['DSA Simulator', 'Visualizer', 'Trees', 'Sorting']
  },
  {
    id: 'sim-dbms-sql',
    subject: 'Database Management Systems',
    title: 'DBMS Live SQL Console & Query Simulation Studio',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/dbms-lab',
    description: 'Browser-based SQL engine with live table relations, join visualizers, PL/SQL cursors, and ACID transaction tests.',
    difficulty: 'Intermediate',
    tags: ['SQL Studio', 'DBMS Lab', 'Query Engine']
  },
  {
    id: 'sim-ai-ml',
    subject: 'Machine Learning',
    title: 'Machine Learning & Neural Network Interactive Simulator',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/ai-machine-learning',
    description: 'Live interactive models for Candidate-Elimination, ID3 Decision Trees, Backpropagation ANN, and Naïve Bayes classifiers.',
    difficulty: 'Advanced',
    tags: ['ML Lab', 'Neural Nets', 'Decision Trees']
  },
  {
    id: 'sim-os-scheduling',
    subject: 'Operating Systems',
    title: 'Operating Systems CPU Scheduling & Deadlock Simulator',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/operating-systems',
    description: 'Gantt chart CPU scheduling (FCFS, SJF, RR), Semaphore race condition debugger, and Banker\'s safety vector generator.',
    difficulty: 'Intermediate',
    tags: ['OS Simulator', 'Scheduling', 'Bankers Algorithm']
  },
  {
    id: 'sim-data-science',
    subject: 'Data Science & Analytics',
    title: 'Data Science NumPy & Pandas Vectorized Computing Lab',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/data-science-analytics',
    description: 'Statistical hypothesis testing suite (Z-test, T-test, ANOVA), Pandas DataFrame pipeline, and regression analysis.',
    difficulty: 'Intermediate',
    tags: ['Data Science', 'Statistics', 'Z-Test', 'NumPy']
  },
  {
    id: 'sim-java-oop',
    subject: 'Java OOP',
    title: 'Java Object-Oriented Programming Interactive Sandbox',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/oops-java',
    description: 'Class hierarchy visualizer, inheritance models, exception handling sandbox, and Collections Framework testbed.',
    difficulty: 'Intermediate',
    tags: ['Java Lab', 'OOP Sandbox', 'Collections']
  },
  {
    id: 'sim-c-pointers',
    subject: 'C Programming',
    title: 'C Pointer & Memory Layout Visualizer Studio',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/c-programming',
    description: 'Stack frame inspector, heap allocation (malloc/free) tracker, and pointer dereference visualizer.',
    difficulty: 'Beginner',
    tags: ['C Visualizer', 'Pointers', 'Memory Allocation']
  },
  {
    id: 'sim-networks-sockets',
    subject: 'Computer Networks',
    title: 'Computer Networks Packet Sniffer & Socket Lab',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/computer-networks',
    description: 'Packet dissection, TCP/UDP client-server simulator, ARP/RARP translation, and Dijkstra shortest path routing.',
    difficulty: 'Intermediate',
    tags: ['Networks Lab', 'Sockets', 'Routing']
  },
  {
    id: 'sim-ai-search',
    subject: 'Artificial Intelligence',
    title: 'AI Heuristic Search & Minimax Game Tree Studio',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/labs/artificial-intelligence',
    description: 'A* Search on 8-puzzle with Manhattan distance, Minimax with Alpha-Beta pruning, and N-Queens backtracking solver.',
    difficulty: 'Advanced',
    tags: ['AI Studio', 'A* Search', 'Minimax', 'CSP']
  },
  {
    id: 'sim-dsa-visualizer-engine',
    subject: 'DSA Visualizer',
    title: 'Step-by-Step Interactive DSA Visualizer Engine',
    unit: 'All',
    type: 'Virtual Lab',
    provider: 'Simulation Studio',
    format: 'Interactive Simulator',
    fileUrl: '/dsa-visualization',
    description: 'Animated step-by-step visualizer for Bubble/Quick/Merge Sort, Stack/Queue operations, and BST traversals.',
    downloadCount: 5200,
    difficulty: 'Beginner',
    tags: ['DSA Visualizer', 'Animations', 'Sorting']
  },

  {
    id: 'dsa-complete-guide',
    subject: 'Data Structures & Algorithms',
    title: 'Data Structures & Algorithms Complete Academic Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/dsa-complete-guide',
    description: 'Comprehensive academic guide to linear and non-linear data structures: Arrays, Linked Lists, Stacks, Queues, Trees, and Graph traversals.',
    downloadCount: 1540,
    tags: ['DSA', 'Arrays', 'Linked List', 'Stacks', 'Queues']
  },
  {
    id: 'dsa-trees-gfg',
    subject: 'Data Structures & Algorithms',
    title: 'Self-Balancing Trees & Graph Traversal Master Guide',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/dsa-trees-gfg',
    description: 'Binary Search Trees (BST), AVL balance factor rotations, Graph BFS/DFS, and Dijkstra shortest path algorithm.',
    downloadCount: 1220,
    tags: ['Trees', 'AVL Tree', 'Graphs', 'BFS', 'DFS']
  },
  {
    id: 'dsa-java-w3schools',
    subject: 'Data Structures & Algorithms',
    title: 'Java Data Structures & Collections Framework Reference',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/dsa-java-w3schools',
    description: 'In-depth reference for Java ArrayList, LinkedList, HashMap, HashSet, Iterators, and computational complexity.',
    downloadCount: 1480,
    tags: ['Java', 'Collections', 'ArrayList', 'HashMap']
  },
  {
    id: 'dsa-lab-manual',
    subject: 'Data Structures Lab',
    title: 'Data Structures & Algorithms Virtual Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/dsa-lab-manual',
    description: 'Official department laboratory manual containing problem statements, Java code skeletons, test cases, and viva questions.',
    downloadCount: 1250,
    tags: ['Lab Manual', 'Java', 'Data Structures', 'VSB Engineering College']
  },

  {
    id: 'os-scheduling-gfg',
    subject: 'Operating Systems',
    title: 'CPU Scheduling Algorithms & Gantt Chart Simulation',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/os-scheduling-gfg',
    description: 'Preemptive vs Non-Preemptive scheduling, FCFS, Shortest Job First (SJF), Round Robin (RR), and priority scheduling.',
    downloadCount: 1380,
    tags: ['OS', 'Scheduling', 'FCFS', 'Round Robin', 'Gantt Chart']
  },
  {
    id: 'os-deadlocks-gfg',
    subject: 'Operating Systems',
    title: 'Process Synchronization, Semaphores & Banker\'s Algorithm',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/os-deadlocks-gfg',
    description: 'Mutex locks, counting semaphores, Producer-Consumer problem, Dining Philosophers, and Banker\'s safety state evaluation.',
    downloadCount: 1190,
    tags: ['OS', 'Semaphores', 'Deadlock', 'Bankers Algorithm']
  },
  {
    id: 'os-linux-w3schools',
    subject: 'Operating Systems',
    title: 'Linux Shell Scripting & POSIX System Calls Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/os-linux-w3schools',
    description: 'Comprehensive guide for POSIX shell commands, system calls (fork, exec, wait), pipe IPC, and permissions.',
    downloadCount: 1160,
    tags: ['Linux', 'Shell', 'POSIX', 'Fork']
  },
  {
    id: 'os-lab-manual',
    subject: 'Operating Systems Lab',
    title: 'Operating Systems Virtual Laboratory Manual & C Code Experiments',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'Virtual Labs Manual',
    format: 'PDF Manual',
    fileUrl: '/labs/operating-systems',
    description: 'Complete lab guide covering fork(), pthread, semaphores, Banker\'s algorithm, and page replacement in C.',
    downloadCount: 980,
    tags: ['Lab Manual', 'OS', 'C Programming']
  },

  {
    id: 'dbms-sql-guide',
    subject: 'Database Management Systems',
    title: 'Relational Database Design, Complex Joins & PL/SQL Stored Procedures',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/dbms-sql-guide',
    description: 'Relational schema definitions, INNER/LEFT/RIGHT/FULL OUTER JOINs, grouping aggregations, and PL/SQL triggers.',
    downloadCount: 1650,
    tags: ['DBMS', 'SQL', 'Joins', 'PL/SQL', 'Triggers']
  },
  {
    id: 'dbms-normalization-gfg',
    subject: 'Database Management Systems',
    title: 'Database Normalization & Relational Integrity Guide',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/dbms-normalization-gfg',
    description: 'Functional dependencies, lossless join decomposition, 1NF, 2NF, 3NF, BCNF, and ACID transaction isolation levels.',
    downloadCount: 1340,
    tags: ['DBMS', 'Normalization', '1NF', 'BCNF', 'ACID']
  },
  {
    id: 'dbms-w3schools-sql',
    subject: 'Database Management Systems',
    title: 'SQL Syntax, DDL/DML Commands & Query Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/dbms-w3schools-sql',
    description: 'Complete SQL syntax cheatsheet, table constraints, aggregation functions, views, and index creation.',
    downloadCount: 1780,
    tags: ['SQL', 'Constraints', 'Aggregations', 'Indexes']
  },
  {
    id: 'dbms-lab-manual',
    subject: 'Database Management Systems Lab',
    title: 'DBMS Laboratory Manual — SQL & PL/SQL Stored Procedures',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/dbms-lab-manual',
    description: 'Standard laboratory manual with database schema creation, integrity constraints, triggers, views, and complex join queries.',
    downloadCount: 1150,
    tags: ['Lab Manual', 'SQL', 'PostgreSQL', 'Oracle', 'VSB Engineering College']
  },

  {
    id: 'ml-foundations-gfg',
    subject: 'Machine Learning',
    title: 'Concept Learning & Candidate-Elimination Algorithm',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/ml-foundations-gfg',
    description: 'Find-S algorithm, version spaces, specific and general boundary sets, positive and negative training instances.',
    downloadCount: 1210,
    tags: ['Machine Learning', 'Candidate Elimination', 'Find-S']
  },
  {
    id: 'ml-decision-trees-gfg',
    subject: 'Machine Learning',
    title: 'Decision Tree Induction & ID3 Algorithm',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/ml-decision-trees-gfg',
    description: 'Shannon Entropy, Information Gain, iterative dichotomizer 3 (ID3), recursive tree splitting, and tree pruning.',
    downloadCount: 1390,
    tags: ['Machine Learning', 'Decision Trees', 'Entropy', 'Information Gain']
  },
  {
    id: 'ml-neural-networks-gfg',
    subject: 'Machine Learning',
    title: 'Artificial Neural Networks & Backpropagation',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/ml-neural-networks-gfg',
    description: 'Multi-layer perceptron (MLP), forward feed, gradient descent weight updates, sigmoid activation, and backpropagation.',
    downloadCount: 1470,
    tags: ['Neural Networks', 'Backpropagation', 'Perceptron', 'Deep Learning']
  },
  {
    id: 'ml-w3schools',
    subject: 'Machine Learning',
    title: 'Python Machine Learning & Scikit-Learn Guide',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/ml-w3schools',
    description: 'Linear regression, polynomial regression, KNN classification, train-test splitting, and evaluation metrics in Python.',
    downloadCount: 1530,
    tags: ['Machine Learning', 'Scikit-Learn', 'Regression', 'KNN']
  },
  {
    id: 'ai-search-gfg',
    subject: 'Artificial Intelligence',
    title: 'Informed Search Strategies & Heuristic Evaluation',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/ai-search-gfg',
    description: 'Evaluation function f(n) = g(n) + h(n), admissible heuristics, 8-puzzle Manhattan solver, and Greedy Best-First Search.',
    downloadCount: 1140,
    tags: ['AI', 'A* Search', 'Heuristics', '8-Puzzle']
  },
  {
    id: 'ai-minimax-gfg',
    subject: 'Artificial Intelligence',
    title: 'Adversarial Game Search & Alpha-Beta Pruning',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/ai-minimax-gfg',
    description: 'Minimax decision rules, zero-sum game trees, branch pruning conditions (alpha >= beta), and Tic-Tac-Toe engine.',
    downloadCount: 1090,
    tags: ['AI', 'Minimax', 'Alpha-Beta Pruning', 'Game Theory']
  },
  {
    id: 'ai-w3schools-python',
    subject: 'Artificial Intelligence',
    title: 'Python for AI & Heuristic Solvers Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/ai-w3schools-python',
    description: 'Priority queues, state-space representations, heuristic cost functions, and CSP backtracking algorithms in Python.',
    downloadCount: 1280,
    tags: ['AI', 'Python', 'Priority Queue', 'CSP']
  },
  {
    id: 'dl-lab-manual',
    subject: 'Deep Learning & AI Lab',
    title: 'Deep Learning & AI Laboratory Manual with PyTorch & TensorFlow',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/dl-lab-manual',
    description: 'Department lab manual with neural network architectures, CNN image classifiers, LSTMs, and transfer learning experiments.',
    downloadCount: 1320,
    tags: ['Lab Manual', 'Deep Learning', 'AI', 'CNN', 'LSTM', 'VSB Engineering College']
  },

  {
    id: 'data-science-numpy-gfg',
    subject: 'Data Science & Analytics',
    title: 'NumPy Vectorized Computing & Multi-Dimensional Array Processing',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/data-science-numpy-gfg',
    description: 'Contiguous memory ndarray layout, vectorization vs loops, broadcasting rules, matrix math, and boolean masking.',
    downloadCount: 1410,
    tags: ['Data Science', 'NumPy', 'Vectorization', 'Broadcasting']
  },
  {
    id: 'data-science-pandas-gfg',
    subject: 'Data Science & Analytics',
    title: 'Pandas DataFrames, Data Cleaning & Feature Wrangling',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/data-science-pandas-gfg',
    description: 'DataFrame structures, missing value imputation (fillna, dropna), group-by split-apply-combine, and pivot tables.',
    downloadCount: 1520,
    tags: ['Data Science', 'Pandas', 'Data Cleaning', 'GroupBy']
  },
  {
    id: 'data-science-stats-gfg',
    subject: 'Data Science & Analytics',
    title: 'Applied Statistical Hypothesis Testing — Z-Test, T-Test & ANOVA',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/data-science-stats-gfg',
    description: 'Null and alternative hypotheses, p-value decision rule, two-sample Z/T-tests, F-distribution, and One-Way ANOVA.',
    downloadCount: 1290,
    tags: ['Data Science', 'Statistics', 'Hypothesis Testing', 'Z-Test', 'T-Test', 'ANOVA']
  },
  {
    id: 'data-science-w3schools',
    subject: 'Data Science & Analytics',
    title: 'Python for Data Science & Matplotlib Visualization Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/data-science-w3schools',
    description: 'Hands-on tutorial for NumPy math functions, Pandas data exploration, and publication-ready Matplotlib graphs.',
    downloadCount: 1610,
    tags: ['Data Science', 'Matplotlib', 'Pandas']
  },
  {
    id: 'business-analytics-manual',
    subject: 'Business Analytics Lab',
    title: 'Business Analytics & Data Science Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/business-analytics-manual',
    description: 'Official laboratory manual covering statistical modeling, Z-test, T-test, ANOVA, data preprocessing, and predictive regression forecasting.',
    downloadCount: 1440,
    tags: ['Lab Manual', 'Business Analytics', 'Data Science', 'ANOVA', 'VSB Engineering College']
  },

  {
    id: 'big-data-hadoop-gfg',
    subject: 'Big Data Analytics',
    title: 'Hadoop Architecture, HDFS Distributed Storage & MapReduce Paradigm',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/big-data-hadoop-gfg',
    description: 'Characteristics of Big Data (5 V\'s), HDFS NameNode/DataNode architecture, block replication, and MapReduce WordCount.',
    downloadCount: 1120,
    tags: ['Big Data', 'Hadoop', 'HDFS', 'MapReduce']
  },
  {
    id: 'big-data-spark-gfg',
    subject: 'Big Data Analytics',
    title: 'Apache Spark & PySpark In-Memory Analytics & RDDs',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/big-data-spark-gfg',
    description: 'In-memory distributed computing, RDD transformations vs actions, Spark SQL DataFrames, and lazy evaluation engine.',
    downloadCount: 1260,
    tags: ['Big Data', 'Spark', 'PySpark', 'RDD', 'Spark SQL']
  },
  {
    id: 'big-data-mongodb-w3schools',
    subject: 'Big Data Analytics',
    title: 'NoSQL MongoDB Aggregation Pipeline & Document Store',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/big-data-mongodb-w3schools',
    description: 'JSON document model, BSON data types, CRUD queries, multi-stage aggregation pipelines ($match, $group, $sort).',
    downloadCount: 1330,
    tags: ['MongoDB', 'NoSQL', 'Aggregation', 'JSON']
  },
  {
    id: 'bigdata-lab-manual',
    subject: 'Big Data Analytics Lab',
    title: 'Big Data Analytics Virtual Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/bigdata-lab-manual',
    description: 'Hadoop cluster setup guide, MapReduce job submissions, PySpark DataFrame analytics, and Hive data warehousing lab exercises.',
    downloadCount: 890,
    tags: ['Lab Manual', 'Hadoop', 'Spark', 'Hive', 'VSB Engineering College']
  },

  {
    id: 'cloud-computing-gfg',
    subject: 'Cloud Service Management',
    title: 'Cloud Computing Architectures, Service Models & Virtualization',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/cloud-computing-gfg',
    description: 'IaaS, PaaS, SaaS delivery models, public/private deployment models, hypervisors, and elastic cloud scalability.',
    downloadCount: 1180,
    tags: ['Cloud', 'IaaS', 'PaaS', 'SaaS', 'Virtualization']
  },
  {
    id: 'cloud-docker-gfg',
    subject: 'Cloud Service Management',
    title: 'Containerization with Docker & Container Orchestration',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/cloud-docker-gfg',
    description: 'Container virtualization vs VMs, Dockerfile syntax, layer caching, Docker Compose, and Kubernetes pod architectures.',
    downloadCount: 1420,
    tags: ['Docker', 'DevOps', 'Containers', 'Kubernetes']
  },
  {
    id: 'cloud-w3schools-aws',
    subject: 'Cloud Service Management',
    title: 'AWS Cloud Infrastructure & Serverless Microservices Guide',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/cloud-w3schools-aws',
    description: 'AWS EC2 compute provisioning, S3 bucket storage policies, IAM roles, and event-driven AWS Lambda microservices.',
    downloadCount: 1390,
    tags: ['AWS', 'EC2', 'S3', 'Lambda', 'Serverless']
  },
  {
    id: 'cloud-lab-manual',
    subject: 'Cloud Service Management Lab',
    title: 'Cloud Computing & Containerization Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/cloud-lab-manual',
    description: 'Step-by-step instructions for AWS EC2 instance launch, S3 bucket policy setup, Dockerfile creation, docker-compose orchestration, and K8s Pods.',
    downloadCount: 960,
    tags: ['Lab Manual', 'AWS', 'Docker', 'Kubernetes', 'VSB Engineering College']
  },

  {
    id: 'networks-architecture-gfg',
    subject: 'Computer Networks',
    title: 'OSI 7-Layer & TCP/IP Protocol Stack Reference',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/networks-architecture-gfg',
    description: 'Encapsulation and decapsulation, headers, CRC error detection, Sliding Window flow control, and IP subnetting.',
    downloadCount: 1240,
    tags: ['Networks', 'OSI Model', 'TCP/IP', 'CRC']
  },
  {
    id: 'networks-sockets-gfg',
    subject: 'Computer Networks',
    title: 'Network Socket Programming & Client-Server Architecture',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/networks-sockets-gfg',
    description: 'Berkeley sockets API, TCP 3-way handshake, reliable byte stream vs UDP datagram, and multi-client echo server in C.',
    downloadCount: 1310,
    tags: ['Networks', 'Sockets', 'TCP', 'UDP', 'Client-Server']
  },
  {
    id: 'networks-routing-gfg',
    subject: 'Computer Networks',
    title: 'Network Routing Algorithms — Dijkstra & Distance Vector',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/networks-routing-gfg',
    description: 'Link-state shortest path routing, Bellman-Ford distance vector updates, count-to-infinity problem, and routing tables.',
    downloadCount: 1170,
    tags: ['Networks', 'Routing', 'Dijkstra', 'Distance Vector']
  },
  {
    id: 'networks-w3schools',
    subject: 'Computer Networks',
    title: 'Computer Networking Basics & IP Subnetting Tutorial',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/networks-w3schools',
    description: 'IPv4 vs IPv6 addressing, CIDR notation, subnet masks, DNS resolution, and HTTP/HTTPS protocol mechanics.',
    downloadCount: 1450,
    tags: ['Networks', 'Subnetting', 'IPv4', 'CIDR', 'DNS']
  },
  {
    id: 'networks-lab-manual',
    subject: 'Computer Networks Lab',
    title: 'Computer Networks Virtual Laboratory Manual & Socket Programs',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'Virtual Labs Manual',
    format: 'PDF Manual',
    fileUrl: '/labs/computer-networks',
    description: 'C and Python network socket programming, Wireshark packet capture analysis, simulation of CSMA/CD, and routing table implementations.',
    downloadCount: 1010,
    tags: ['Lab Manual', 'Networks', 'Sockets', 'Wireshark']
  },

  {
    id: 'c-programming-guide',
    subject: 'C Programming',
    title: 'C Programming Fundamentals & Structured Software Design',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/c-programming-guide',
    description: 'Compilation phases, data types, control flow, functions, call-by-value vs call-by-reference, and arrays.',
    downloadCount: 1680,
    tags: ['C Programming', 'Functions', 'Compilation', 'Arrays']
  },
  {
    id: 'c-pointers-gfg',
    subject: 'C Programming',
    title: 'Pointers, Dynamic Memory Allocation & Structs in C',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/c-pointers-gfg',
    description: 'Pointer arithmetic, dereferencing, heap memory (malloc, calloc, realloc, free), memory leaks, and linked structs.',
    downloadCount: 1590,
    tags: ['C Programming', 'Pointers', 'Dynamic Memory', 'Malloc', 'Structs']
  },
  {
    id: 'c-programming-w3schools',
    subject: 'C Programming',
    title: 'C Programming Syntax, Operators & File I/O Handbook',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/c-programming-w3schools',
    description: 'Interactive syntax reference, operators, loops, string functions, file operations (fopen, fread, fwrite), and header files.',
    downloadCount: 1820,
    tags: ['C Programming', 'Syntax', 'File IO', 'Strings']
  },
  {
    id: 'c-programming-lab-manual',
    subject: 'C Programming Lab',
    title: 'Programming in C Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/c-programming-lab-manual',
    description: 'Official department laboratory manual with control statements, arrays, matrix operations, pointers, and file management.',
    downloadCount: 1530,
    tags: ['Lab Manual', 'C Programming', 'Pointers', 'Structures', 'VSB Engineering College']
  },

  {
    id: 'java-oop-gfg',
    subject: 'Java OOP',
    title: 'Object-Oriented Programming Principles in Java',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/java-oop-gfg',
    description: 'The 4 pillars of OOP: Encapsulation, Inheritance (extends), Polymorphism (overloading/overriding), and Abstraction.',
    downloadCount: 1720,
    tags: ['Java', 'OOP', 'Inheritance', 'Polymorphism', 'Abstraction']
  },
  {
    id: 'java-collections-gfg',
    subject: 'Java OOP',
    title: 'Java Collections Framework & Generics Master Guide',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/java-collections-gfg',
    description: 'List, Set, Map hierarchies, ArrayList vs LinkedList, HashMap hashing collisions, TreeSet Red-Black trees, and Generics.',
    downloadCount: 1490,
    tags: ['Java', 'Collections', 'Generics', 'HashMap', 'ArrayList']
  },
  {
    id: 'java-oop-w3schools',
    subject: 'Java OOP',
    title: 'Java Classes, Interfaces & Exception Handling Tutorial',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/java-oop-w3schools',
    description: 'Class syntax, constructors, access modifiers (public, private, protected), abstract classes vs interfaces, try-catch-finally.',
    downloadCount: 1640,
    tags: ['Java', 'Classes', 'Interfaces', 'Exceptions']
  },
  {
    id: 'oops-java-manual',
    subject: 'Java OOP Lab',
    title: 'Object-Oriented Programming (Java) Laboratory Manual',
    unit: 'All',
    type: 'Lab Manual',
    provider: 'VSB Autonomous Curriculum',
    format: 'Web Guide',
    fileUrl: '/resources/oops-java-manual',
    description: 'Official laboratory manual covering 4 pillars of OOP, interfaces, packages, exception handling, and multithreading.',
    downloadCount: 1470,
    tags: ['Lab Manual', 'Java', 'OOP', 'Multithreading', 'VSB Engineering College']
  },

  {
    id: 'python-basics-gfg',
    subject: 'Python Programming',
    title: 'Python Language Fundamentals & Built-in Data Structures',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/python-basics-gfg',
    description: 'Dynamic typing, mutable vs immutable types, list comprehensions, dictionary hashing, tuple unpacking, and generators.',
    downloadCount: 1850,
    tags: ['Python', 'Basics', 'List Comprehensions', 'Dictionaries']
  },
  {
    id: 'python-oop-gfg',
    subject: 'Python Programming',
    title: 'Python Object-Oriented Programming & Magic Dunder Methods',
    unit: 'All',
    type: 'Lab Material',
    provider: 'GeeksforGeeks',
    format: 'Web Guide',
    fileUrl: '/resources/python-oop-gfg',
    description: 'Classes, __init__, self parameter, inheritance, Method Resolution Order (MRO), operator overloading, and decorators.',
    downloadCount: 1580,
    tags: ['Python', 'OOP', 'Dunder Methods', 'Decorators', 'MRO']
  },
  {
    id: 'python-w3schools',
    subject: 'Python Programming',
    title: 'Python Complete Syntax, Modules & Exception Handling Tutorial',
    unit: 'All',
    type: 'Lab Material',
    provider: 'W3Schools',
    format: 'Interactive Tutorial',
    fileUrl: '/resources/python-w3schools',
    description: 'Clean Python syntax cheatsheet, built-in functions, lambda expressions, module imports, and file operations.',
    downloadCount: 1910,
    tags: ['Python', 'Syntax', 'Modules', 'Lambda']
  }
];
