import {
  Subject,
  UserProfile,
  Announcement,
  LeaderboardUser,
  AttendanceRecord,
  CGPACourse,
  Quiz,
  Flashcard,
  FacultyUpload,
  AdminStats,
  Resource
} from '../types';

export const mockCurrentUser: UserProfile = {
  id: 'usr_001',
  name: 'Kavya Reddy',
  email: 'kavyareddy.22nec@gmail.com',
  role: 'student',
  rollNo: '22NE1A0582',
  branch: 'CSE',
  semester: 4,
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  streakDays: 14,
  xpPoints: 3450,
  coins: 820,
  level: 8,
  collegeName: 'Narasaraopeta Engineering College (Autonomous)',
  savedNoteIds: ['res_dbms_01', 'res_os_01'],
  downloadedResourceIds: ['res_dbms_01', 'res_daa_01'],
  badges: [
    {
      id: 'bdg_01',
      title: '7-Day Streak Master',
      description: 'Studied consistently for 7 days in a row',
      icon: '🔥',
      isUnlocked: true,
      unlockedAt: '2026-07-20'
    },
    {
      id: 'bdg_02',
      title: 'AI PDF Explorer',
      description: 'Chatted with 10+ PDF engineering textbooks',
      icon: '📄',
      isUnlocked: true,
      unlockedAt: '2026-07-24'
    },
    {
      id: 'bdg_03',
      title: 'Quiz Titan',
      description: 'Scored 100% on 5 subject quizzes',
      icon: '⚡',
      isUnlocked: true,
      unlockedAt: '2026-07-25'
    },
    {
      id: 'bdg_04',
      title: 'Exam One-Day Hero',
      description: 'Generated complete one-day exam revision notes',
      icon: '🎓',
      isUnlocked: true,
      unlockedAt: '2026-07-26'
    },
    {
      id: 'bdg_05',
      title: 'Semester Topper',
      description: 'Maintain SGPA above 9.0 in current semester',
      icon: '🏆',
      isUnlocked: false
    }
  ]
};

export const mockSubjects: Subject[] = [
  {
    id: 'sbj_dbms',
    code: 'CS401PC',
    name: 'Database Management Systems',
    branch: 'CSE',
    semester: 4,
    credits: 4,
    description: 'Relational Model, SQL queries, Normalization, ER Diagrams, Transactions & Indexing.',
    iconName: 'Database',
    units: [
      {
        unitNumber: 1,
        title: 'Introduction & ER Modeling',
        description: 'Database System Architecture, Data Independence, Entity-Relationship Model, Extended ER features.',
        topics: ['DBMS vs File System', '3-Schema Architecture', 'ER Diagrams', 'Keys & Attributes', 'Generalization & Specialization'],
        resourceCount: 8
      },
      {
        unitNumber: 2,
        title: 'Relational Model & Algebra',
        description: 'Relational algebra operations, Tuple Relational Calculus, Domain Relational Calculus, Codd Laws.',
        topics: ['Relational Algebra Operators', 'Joins & Set Operations', 'Integrity Constraints', 'Relational Calculus'],
        resourceCount: 6
      },
      {
        unitNumber: 3,
        title: 'SQL & Schema Normalization',
        description: 'DDL, DML, Subqueries, Functional Dependencies, 1NF, 2NF, 3NF, BCNF, 4NF, Lossless Join Decomposition.',
        topics: ['Complex Subqueries & Joins', 'Views & Triggers', 'Functional Dependency Rules', 'BCNF vs 3NF', 'Multi-valued Dependency'],
        resourceCount: 12
      },
      {
        unitNumber: 4,
        title: 'Transaction Management & Concurrency',
        description: 'ACID Properties, Schedule serializability, 2PL, Lock-based protocols, Deadlock handling, Timestamp ordering.',
        topics: ['ACID Properties', 'Conflict & View Serializability', 'Two-Phase Locking (2PL)', 'Deadlock Prevention & Detection'],
        resourceCount: 7
      },
      {
        unitNumber: 5,
        title: 'Indexing, B-Trees & Storage',
        description: 'RAID levels, File organizations, B-Trees, B+ Trees indexing, Static & Dynamic Hashing.',
        topics: ['B-Tree Insertion & Deletion', 'B+ Tree Indexing Structure', 'Dense vs Sparse Index', 'Static & Dynamic Hashing'],
        resourceCount: 5
      }
    ]
  },
  {
    id: 'sbj_os',
    code: 'CS402PC',
    name: 'Operating Systems',
    branch: 'CSE',
    semester: 4,
    credits: 4,
    description: 'Process management, CPU scheduling, Semaphores, Deadlocks, Virtual Memory & File Systems.',
    iconName: 'Cpu',
    units: [
      {
        unitNumber: 1,
        title: 'OS Structure & System Calls',
        description: 'Functions of Operating System, Dual-mode execution, System Calls, Process Control Block (PCB).',
        topics: ['Monolithic vs Microkernel', 'System Calls', 'Process Control Block', 'Context Switching'],
        resourceCount: 7
      },
      {
        unitNumber: 2,
        title: 'CPU Scheduling & Process Synchronization',
        description: 'FCFS, SJF, Priority, Round-Robin scheduling, Critical Section Problem, Peterson Solution, Semaphores.',
        topics: ['Preemptive Scheduling', 'Gantt Chart calculations', 'Semaphores & Mutex', 'Producer-Consumer Problem'],
        resourceCount: 9
      },
      {
        unitNumber: 3,
        title: 'Deadlocks & Prevention',
        description: 'Deadlock characterization, Banker Algorithm for avoidance, Detection and Recovery mechanisms.',
        topics: ['4 Deadlock Conditions', 'Resource Allocation Graph', 'Banker Algorithm', 'Deadlock Recovery'],
        resourceCount: 6
      },
      {
        unitNumber: 4,
        title: 'Memory Management & Virtual Memory',
        description: 'Paging, Segmentation, Page Replacement Algorithms (FIFO, LRU, Optimal), Thrashing.',
        topics: ['Paging & TLB', 'Page Fault Handling', 'LRU & Optimal Page Replacement', 'Thrashing & Working Set'],
        resourceCount: 8
      },
      {
        unitNumber: 5,
        title: 'Disk Scheduling & File Systems',
        description: 'FCFS, SSTF, SCAN, C-SCAN disk scheduling, File allocation methods (Contiguous, Linked, Indexed).',
        topics: ['Disk Seek Time Calculation', 'SCAN & C-SCAN', 'File Allocation Tables', 'Directory Structure'],
        resourceCount: 5
      }
    ]
  },
  {
    id: 'sbj_daa',
    code: 'CS403PC',
    name: 'Design & Analysis of Algorithms',
    branch: 'CSE',
    semester: 4,
    credits: 4,
    description: 'Asymptotic notation, Divide & Conquer, Greedy, Dynamic Programming, Backtracking, NP-Completeness.',
    iconName: 'Code2',
    units: [
      {
        unitNumber: 1,
        title: 'Algorithm Analysis & Divide and Conquer',
        description: 'Asymptotic notation (Big-O, Omega, Theta), Master Theorem, Quick Sort, Merge Sort, Binary Search.',
        topics: ['Master Theorem Cases', 'Merge Sort Time Complexity', 'Quick Sort Worst Case', 'Recurrence Relations'],
        resourceCount: 10
      },
      {
        unitNumber: 2,
        title: 'Greedy Method',
        description: 'Knapsack Problem, Prim & Kruskal MST, Dijkstra Shortest Path, Huffman Coding.',
        topics: ['Fractional Knapsack', 'Prim vs Kruskal MST', 'Dijkstra Algorithm', 'Huffman Codes'],
        resourceCount: 8
      },
      {
        unitNumber: 3,
        title: 'Dynamic Programming',
        description: '0/1 Knapsack, Matrix Chain Multiplication, Longest Common Subsequence (LCS), All-Pairs Shortest Path.',
        topics: ['0/1 Knapsack DP Table', 'LCS Recurrence', 'Floyd-Warshall Algorithm', 'Bellman-Ford'],
        resourceCount: 11
      },
      {
        unitNumber: 4,
        title: 'Backtracking & Branch and Bound',
        description: 'N-Queens Problem, Subset Sum, Graph Coloring, Hamiltonian Cycle, Traveling Salesperson (TSP).',
        topics: ['8-Queens State Space Tree', 'Graph 3-Coloring', 'TSP Branch & Bound', 'Subset Sum'],
        resourceCount: 6
      },
      {
        unitNumber: 5,
        title: 'NP-Hard & NP-Complete Problems',
        description: 'P vs NP class, NP-Completeness reductions, SAT, 3-SAT, Clique Problem, Vertex Cover.',
        topics: ['Polynomial Time Verification', 'Polynomial Reduction', '3-SAT Problem', 'NP-Hard Definitions'],
        resourceCount: 5
      }
    ]
  },
  {
    id: 'sbj_dsp',
    code: 'EC401PC',
    name: 'Digital Signal Processing',
    branch: 'ECE',
    semester: 4,
    credits: 4,
    description: 'DFT, FFT algorithms, FIR/IIR Filter Design, Chebyshev & Butterworth Filters, DSP Processors.',
    iconName: 'Activity',
    units: [
      {
        unitNumber: 1,
        title: 'Discrete Fourier Transform (DFT)',
        description: 'Properties of DFT, Circular Convolution, Overlap-Add and Overlap-Save methods.',
        topics: ['DFT Formula', 'Circular Convolution Matrix', 'Properties of DFT', 'Linear vs Circular Convolution'],
        resourceCount: 6
      },
      {
        unitNumber: 2,
        title: 'Fast Fourier Transform (FFT)',
        description: 'Decimation-in-Time (DIT) and Decimation-in-Frequency (DIF) Radix-2 FFT algorithms.',
        topics: ['DIT FFT Butterfly Diagram', 'DIF FFT Algorithm', 'Computational Complexity Reduction'],
        resourceCount: 7
      },
      {
        unitNumber: 3,
        title: 'IIR Filter Design',
        description: 'Butterworth & Chebyshev low-pass filter design, Impulse Invariance & Bilinear Transformation.',
        topics: ['Butterworth Order Calculation', 'Chebyshev Poles', 'Bilinear Transformation Mapping'],
        resourceCount: 8
      },
      {
        unitNumber: 4,
        title: 'FIR Filter Design',
        description: 'Linear phase FIR filters, Windowing techniques (Rectangular, Hamming, Hanning, Blackman).',
        topics: ['Window Method Principles', 'Hamming Window Function', 'Frequency Sampling Method'],
        resourceCount: 5
      },
      {
        unitNumber: 5,
        title: 'DSP Architectures & Applications',
        description: 'TMS320C67xx architecture, MAC unit, Pipelining, Fixed-point vs Floating-point hardware.',
        topics: ['MAC Unit Architecture', 'Harvard vs Von Neumann', 'Fixed Point Arithmetic'],
        resourceCount: 4
      }
    ]
  },
  {
    id: 'sbj_power_sys',
    code: 'EE401PC',
    name: 'Power Systems - I',
    branch: 'EEE',
    semester: 4,
    credits: 4,
    description: 'Thermal, Hydro, Nuclear Power Generation, Transmission Line Parameters, Underground Cables & Economics.',
    iconName: 'Zap',
    units: [
      {
        unitNumber: 1,
        title: 'Power Generation & Hydro Plants',
        description: 'Layout of Hydro, Thermal, and Nuclear plants, Energy storage & Load duration curves.',
        topics: ['Thermal Power Plant Cycle', 'Load Duration Curve', 'Plant Factor & Demand Factor'],
        resourceCount: 5
      },
      {
        unitNumber: 2,
        title: 'Transmission Line Constants (R, L, C)',
        description: 'Resistance, Inductance of single phase and 3-phase symmetrical/asymmetrical transposed lines.',
        topics: ['GMD & GMR Concepts', '3-Phase Transposed Inductance', 'Capacitance Calculation'],
        resourceCount: 7
      },
      {
        unitNumber: 3,
        title: 'Performance of Transmission Lines',
        description: 'Short, Medium (Nominal T & Pi), Long transmission lines, Ferranti effect, ABCD Constants.',
        topics: ['ABCD Parameters', 'Ferranti Effect Explanation', 'Voltage Regulation & Efficiency'],
        resourceCount: 6
      },
      {
        unitNumber: 4,
        title: 'Insulators & Underground Cables',
        description: 'Pin, Suspension, Strain insulators, String efficiency, Cable capacitance and Grading.',
        topics: ['String Efficiency Formula', 'Capacitive Grading', 'Intersheath Grading'],
        resourceCount: 5
      },
      {
        unitNumber: 5,
        title: 'Distribution Systems & Tariffs',
        description: 'DC and AC distribution systems, Radial & Ring main feeders, Tariff types.',
        topics: ['Radial vs Ring Main System', 'Two-Part Tariff', 'Power Factor Improvement'],
        resourceCount: 4
      }
    ]
  }
];

export const mockResources: Resource[] = [
  {
    id: 'res_dbms_01',
    subjectId: 'sbj_dbms',
    subjectCode: 'CS401PC',
    unitNumber: 3,
    title: 'Unit 3: SQL Subqueries, Triggers & Complete Normalization Notes',
    type: 'note',
    description: 'Handcrafted faculty notes covering 1NF to BCNF with step-by-step decomposition solved examples.',
    fileSize: '4.2 MB',
    author: 'Dr. M. Srinivasa Rao (HOD CSE)',
    date: '2026-07-22',
    downloadsCount: 1420,
    isAiGenerated: false,
    textContent: `# Unit 3: Normalization & Relational Database Design

## 1. Functional Dependencies (FD)
A functional dependency $X \\rightarrow Y$ holds if whenever two tuples have equal values for attribute set $X$, they must also have equal values for attribute set $Y$.

### Armstrong's Axioms:
1. **Reflexivity Rule**: If $Y \\subseteq X$, then $X \\rightarrow Y$.
2. **Augmentation Rule**: If $X \\rightarrow Y$, then $XZ \\rightarrow YZ$.
3. **Transitivity Rule**: If $X \\rightarrow Y$ and $Y \\rightarrow Z$, then $X \\rightarrow Z$.

---

## 2. Normal Forms
### 1NF (First Normal Form)
- Attributes must be atomic (no multi-valued or composite attributes).

### 2NF (Second Normal Form)
- Must be in 1NF.
- No partial dependencies (No non-prime attribute should be dependent on a proper subset of any candidate key).

### 3NF (Third Normal Form)
- Must be in 2NF.
- For every non-trivial functional dependency $X \\rightarrow Y$, either:
  - $X$ is a Super Key, OR
  - $Y$ is a Prime Attribute (part of a candidate key).

### BCNF (Boyce-Codd Normal Form)
- Must be in 3NF.
- For every non-trivial functional dependency $X \\rightarrow Y$, $X$ MUST be a Super Key.`
  },
  {
    id: 'res_dbms_pdf_01',
    subjectId: 'sbj_dbms',
    subjectCode: 'CS401PC',
    unitNumber: 3,
    title: 'DBMS JNTUK Previous 5-Years Mid & End Exam Question Papers PDF',
    type: 'pdf',
    description: 'Complete compiled PDF of 2021-2025 question papers with verified solutions.',
    fileSize: '8.7 MB',
    author: 'NEC Learn AI Library',
    date: '2026-07-15',
    downloadsCount: 2310,
    isAiGenerated: false
  },
  {
    id: 'res_os_01',
    subjectId: 'sbj_os',
    subjectCode: 'CS402PC',
    unitNumber: 2,
    title: 'Operating Systems CPU Scheduling & Banker Algorithm Solved Numerical Guide',
    type: 'note',
    description: 'Comprehensive solved numericals for Round Robin, SJF Preemptive, and Banker Algorithm.',
    fileSize: '3.1 MB',
    author: 'Prof. K. Venkateswarlu',
    date: '2026-07-18',
    downloadsCount: 1890,
    isAiGenerated: false
  },
  {
    id: 'res_daa_01',
    subjectId: 'sbj_daa',
    subjectCode: 'CS403PC',
    unitNumber: 3,
    title: 'One-Day Before Exam Revision Notes: Dynamic Programming & Greedy Algorithms',
    type: 'note',
    description: 'AI Generated high-yield notes highlighting 100% expected 10-mark exam derivation questions.',
    fileSize: '2.5 MB',
    author: 'NEC Learn AI Generator',
    date: '2026-07-26',
    downloadsCount: 3120,
    isAiGenerated: true,
    textContent: `# One-Day Before Exam Revision Sheet: DAA (CS403PC)

## Must-Prepare 10-Mark Exam Questions:
1. **0/1 Knapsack Problem using Dynamic Programming vs Greedy Method**:
   - Greedy fails for 0/1 Knapsack because items cannot be broken into fractions.
   - DP Recurrence: $V[i, w] = \\max(V[i-1, w], v_i + V[i-1, w-w_i])$.
   - Time Complexity: $O(n \\times W)$.

2. **Longest Common Subsequence (LCS)**:
   - If $X[i] == Y[j]$, $LCS[i,j] = 1 + LCS[i-1, j-1]$.
   - Else, $LCS[i,j] = \\max(LCS[i-1, j], LCS[i, j-1])$.

3. **Dijkstra Algorithm**:
   - Single source shortest path for non-negative edge weights.
   - Time complexity with Min-Heap: $O((V+E) \\log V)$.`
  },
  {
    id: 'res_lab_01',
    subjectId: 'sbj_dbms',
    subjectCode: 'CS401PC',
    unitNumber: 1,
    title: 'DBMS Lab Manual & Oracle 19c Queries Execution Commands',
    type: 'lab_manual',
    description: 'Complete 14 lab experiment queries with output screenshots and schema definitions.',
    fileSize: '5.4 MB',
    author: 'Dept. of CSE Labs',
    date: '2026-07-10',
    downloadsCount: 1780,
    isAiGenerated: false
  }
];

export const mockAnnouncements: Announcement[] = [
  {
    id: 'anc_01',
    title: '📢 JNTUK B.Tech IV Sem Mid-II Examination Timetable Released',
    content: 'The Mid-II examinations for 2nd B.Tech 2nd Semester (R20/R23) are scheduled from August 10th, 2026. Hall tickets available in student portal.',
    authorName: 'Controller of Examinations',
    authorRole: 'Admin',
    branch: 'ALL',
    semester: 4,
    date: '2026-07-26',
    tag: 'Exam',
    isUrgent: true
  },
  {
    id: 'anc_02',
    title: '🚀 NEC Hackathon 2026: AI & Cloud Innovation Challenge',
    content: 'Compete for ₹1,50,000 cash prizes! Registration closes July 30th. Teams up to 4 students. Mentored by Google & AWS engineers.',
    authorName: 'R&D Cell',
    authorRole: 'Faculty',
    branch: 'ALL',
    semester: 0,
    date: '2026-07-25',
    tag: 'Event',
    isUrgent: false
  },
  {
    id: 'anc_03',
    title: '💻 DBMS Assignment #3 Submission Deadline Extended',
    content: 'Assignment 3 on SQL Triggers & PL/SQL Stored Procedures deadline extended to July 29th, 11:59 PM on NEC Learn AI Portal.',
    authorName: 'Dr. M. Srinivasa Rao',
    authorRole: 'Faculty',
    branch: 'CSE',
    semester: 4,
    date: '2026-07-24',
    tag: 'Assignment',
    isUrgent: false
  }
];

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Siddharth Varma', rollNo: '22NE1A0512', branch: 'CSE', semester: 4, xpPoints: 5420, streakDays: 32, avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150' },
  { rank: 2, name: 'Kavya Reddy', rollNo: '22NE1A0582', branch: 'CSE', semester: 4, xpPoints: 3450, streakDays: 14, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
  { rank: 3, name: 'Pavan Kalyan', rollNo: '22NE1A0419', branch: 'ECE', semester: 4, xpPoints: 3210, streakDays: 19, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
  { rank: 4, name: 'Ananya Sharma', rollNo: '22NE1A0504', branch: 'CSE', semester: 4, xpPoints: 2980, streakDays: 11, avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
  { rank: 5, name: 'Tarun Kumar', rollNo: '22NE1A0208', branch: 'EEE', semester: 4, xpPoints: 2750, streakDays: 8, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' }
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: 'att_01', subjectId: 'sbj_dbms', subjectName: 'Database Management Systems', subjectCode: 'CS401PC', totalClasses: 48, attendedClasses: 42, targetPercentage: 75 },
  { id: 'att_02', subjectId: 'sbj_os', subjectName: 'Operating Systems', subjectCode: 'CS402PC', totalClasses: 45, attendedClasses: 36, targetPercentage: 75 },
  { id: 'att_03', subjectId: 'sbj_daa', subjectName: 'Design & Analysis of Algorithms', subjectCode: 'CS403PC', totalClasses: 50, attendedClasses: 44, targetPercentage: 75 },
  { id: 'att_04', subjectId: 'sbj_se', subjectName: 'Software Engineering', subjectCode: 'CS404PC', totalClasses: 40, attendedClasses: 31, targetPercentage: 75 },
  { id: 'att_05', subjectId: 'sbj_java', subjectName: 'Java Programming Lab', subjectCode: 'CS405PC', totalClasses: 30, attendedClasses: 28, targetPercentage: 75 }
];

export const mockCGPACourses: CGPACourse[] = [
  { id: 'cgp_01', subjectName: 'Database Management Systems', credits: 4, grade: 'S', semester: 4 },
  { id: 'cgp_02', subjectName: 'Operating Systems', credits: 4, grade: 'A+', semester: 4 },
  { id: 'cgp_03', subjectName: 'Design & Analysis of Algorithms', credits: 4, grade: 'S', semester: 4 },
  { id: 'cgp_04', subjectName: 'Software Engineering', credits: 3, grade: 'A', semester: 4 },
  { id: 'cgp_05', subjectName: 'DBMS & OS Lab', credits: 2, grade: 'O', semester: 4 }
];

export const mockSampleQuizzes: Quiz[] = [
  {
    id: 'qz_dbms_01',
    title: 'DBMS Normalization & SQL Challenge',
    topic: 'Normalization 1NF to BCNF',
    timeLimitMinutes: 10,
    totalPoints: 50,
    difficulty: 'Medium',
    questions: [
      {
        id: 'q1',
        type: 'mcq',
        question: 'Which normal form deals with removing Partial Dependencies?',
        options: ['First Normal Form (1NF)', 'Second Normal Form (2NF)', 'Third Normal Form (3NF)', 'Boyce-Codd Normal Form (BCNF)'],
        correctAnswer: 'Second Normal Form (2NF)',
        explanation: '2NF removes partial functional dependencies where a non-prime attribute depends on a proper subset of a candidate key.',
        points: 10
      },
      {
        id: 'q2',
        type: 'boolean',
        question: 'Every relation in BCNF is guaranteed to be in 3NF.',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: 'BCNF is a stricter version of 3NF. Hence, any relation satisfying BCNF automatically satisfies 3NF.',
        points: 10
      },
      {
        id: 'q3',
        type: 'fill',
        question: 'The rule stating that if X → Y and Y → Z then X → Z is known as Armstrong\'s __________ rule.',
        correctAnswer: 'Transitivity',
        explanation: 'Transitivity rule states that functionally dependent relations chain transitively.',
        points: 10
      },
      {
        id: 'q4',
        type: 'coding',
        question: 'Write an SQL query to find the second highest salary from the Employee table.',
        starterCode: 'SELECT MAX(salary) FROM Employee WHERE salary < (...);',
        correctAnswer: 'SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);',
        explanation: 'Using subquery to exclude the top maximum salary gives the second maximum salary.',
        points: 20
      }
    ]
  }
];

export const mockSampleFlashcards: Flashcard[] = [
  { id: 'fc_01', front: 'What is 3NF in DBMS?', back: 'A relation is in **3NF** if it is in 2NF and for every non-trivial dependency X → Y, X is a **Super Key** OR Y is a **Prime Attribute**.', tag: 'DBMS Normalization', masteryLevel: 'learning' },
  { id: 'fc_02', front: 'What are the 4 conditions for Deadlock in OS?', back: '1. **Mutual Exclusion**\n2. **Hold and Wait**\n3. **No Preemption**\n4. **Circular Wait**', tag: 'Operating Systems', masteryLevel: 'review' },
  { id: 'fc_03', front: 'What is the Master Theorem formula for T(n) = a T(n/b) + f(n)?', back: 'Compares $f(n)$ with $n^{\\log_b a}$.\n- Case 1: $f(n) = O(n^{\\log_b a - \\epsilon}) \\implies T(n) = \\Theta(n^{\\log_b a})$.\n- Case 2: $f(n) = \\Theta(n^{\\log_b a}) \\implies T(n) = \\Theta(n^{\\log_b a} \\log n)$.', tag: 'Algorithms', masteryLevel: 'mastered' }
];

export const mockFacultyUploads: FacultyUpload[] = [
  { id: 'fup_01', title: 'DBMS Unit-4 Transactions & Concurrency 2PL Notes', type: 'note', subjectCode: 'CS401PC', branch: 'CSE', semester: 4, unitNumber: 4, uploadedBy: 'Dr. M. Srinivasa Rao', date: '2026-07-25', status: 'Approved', downloads: 340 },
  { id: 'fup_02', title: 'OS Lab Assignment 4: Thread Synchronization with Semaphores', type: 'assignment', subjectCode: 'CS402PC', branch: 'CSE', semester: 4, unitNumber: 2, uploadedBy: 'Prof. K. Venkateswarlu', date: '2026-07-24', status: 'Approved', downloads: 510 },
  { id: 'fup_03', title: 'DAA Mid-II Model Question Paper 2026', type: 'previous_paper', subjectCode: 'CS403PC', branch: 'CSE', semester: 4, unitNumber: 3, uploadedBy: 'Dr. Ch. Ramesh', date: '2026-07-26', status: 'Approved', downloads: 890 }
];

export const mockAdminStats: AdminStats = {
  totalStudents: 4850,
  totalFaculty: 210,
  activeSubjects: 142,
  totalNotesPDFs: 3840,
  aiQueriesToday: 12450,
  storageUsedGB: 142.5,
  storageLimitGB: 500,
  systemHealthPercent: 99.8
};
