import {
  DemonstratedSkill,
  PassportEvidence,
  SkillChallenge,
  CareerTwinAlignment,
  AcademicVsCapabilityProfile,
  GrowthRoadmap,
  ClassSkillHealth
} from '../types';

export const mockAcademicVsCapability: AcademicVsCapabilityProfile = {
  academic: {
    cgpa: 8.72,
    sgpaCurrent: 8.95,
    attendancePct: 86.4,
    creditsEarned: 84,
    totalCredits: 160,
    backlogs: 0,
  },
  capability: {
    academicMastery: 84,
    technicalSkills: 82,
    problemSolving: 79,
    projectCapability: 86,
    communication: 71,
    innovation: 76,
    industryReadiness: 80,
  },
  totalVerifiedEvidence: 24,
  demonstratedSkillsCount: 7,
  challengesCompletedCount: 5,
  topCareerAlignment: 'Data Analyst & SDE',
};

export const mockDemonstratedSkills: DemonstratedSkill[] = [
  {
    id: 'sk_python',
    name: 'Python Programming',
    category: 'Programming',
    level: 3,
    levelLabel: 'Strong / Level 3',
    capabilityScore: 82,
    evidenceStrength: 'Very High',
    evidenceSummary: [
      'Python assessments — 91% (Mid & Semester Tests)',
      '4 Completed learning modules with practical lab exercises',
      '126 Practice problems solved in NEC Learn AI',
      '2 Demonstrated projects (Student Analytics API & Automation Bot)',
      'Python Skill Challenge: Data Processing Engine — Passed'
    ],
    nextLevelRequirements: [
      'Advanced asynchronous programming (asyncio & thread pools)',
      'FastAPI microservice with JWT auth & Docker containerization',
      'Automated PyTest suite with 90%+ code coverage',
      'Production deployment on cloud container service'
    ],
    evidenceCount: 6,
    lastVerified: '2026-07-26',
    iconName: 'Code2'
  },
  {
    id: 'sk_sql',
    name: 'SQL & Database Architecture',
    category: 'Databases',
    level: 3,
    levelLabel: 'Strong / Level 3',
    capabilityScore: 85,
    evidenceStrength: 'Very High',
    evidenceSummary: [
      'DBMS Unit 3 Normalization & Relational Algebra — 94%',
      'Oracle 19c Lab Manual & 14 Experiments executed',
      'Complex subqueries & 2PL transaction simulation verified',
      'SQL Optimization Challenge: Query Performance Tuning — Passed'
    ],
    nextLevelRequirements: [
      'Database indexing optimization (B+ Tree tuning & explain plan)',
      'Partitioning & Sharding distributed databases',
      'Redis in-memory caching integration'
    ],
    evidenceCount: 5,
    lastVerified: '2026-07-24',
    iconName: 'Database'
  },
  {
    id: 'sk_dsa',
    name: 'Data Structures & Algorithms',
    category: 'Algorithms',
    level: 2,
    levelLabel: 'Proficient / Level 2',
    capabilityScore: 78,
    evidenceStrength: 'High',
    evidenceSummary: [
      'DAA Dynamic Programming & Greedy Exam Notes — Mastered',
      '74 LeetCode-style algorithmic challenges completed',
      'Graph Shortest Path (Dijkstra) implementation verified in Lab',
      'DSA Skill Challenge: LRU Cache Implementation — Passed'
    ],
    nextLevelRequirements: [
      'Advanced dynamic programming (Bitmasking & Trees)',
      'Trie & Segment Tree range query optimization',
      'NP-Completeness proof reduction methodology'
    ],
    evidenceCount: 4,
    lastVerified: '2026-07-25',
    iconName: 'Cpu'
  },
  {
    id: 'sk_web',
    name: 'React & Modern Frontend',
    category: 'Web & Cloud',
    level: 3,
    levelLabel: 'Strong / Level 3',
    capabilityScore: 81,
    evidenceStrength: 'High',
    evidenceSummary: [
      'Built responsive College Event Portal with Tailwind CSS',
      'State management with custom React hooks & context',
      'Integrated Gemini 3.6 Flash streaming APIs',
      'Frontend Challenge: Dynamic Filterable Data Grid — Passed'
    ],
    nextLevelRequirements: [
      'Server-Side Rendering (SSR) & Next.js App Router mastery',
      'End-to-end testing with Playwright / Cypress',
      'Web accessibility (WCAG 2.1 AA) compliance audit'
    ],
    evidenceCount: 4,
    lastVerified: '2026-07-22',
    iconName: 'Globe'
  },
  {
    id: 'sk_ml',
    name: 'Machine Learning & Data Science',
    category: 'Data Science',
    level: 2,
    levelLabel: 'Developing / Level 2',
    capabilityScore: 68,
    evidenceStrength: 'Moderate',
    evidenceSummary: [
      'Completed NumPy, Pandas & Matplotlib exploratory data analysis',
      'Implemented Linear Regression & Random Forest for Student Marks',
      'Scikit-learn model evaluation (RMSE, R2 score, F1-Score)',
      'ML Challenge: Student Dropout Risk Classifier — In Progress'
    ],
    nextLevelRequirements: [
      'Feature engineering & automated data pipelines',
      'Deep Learning fundamentals (PyTorch neural networks)',
      'MLOps model deployment via REST API endpoint'
    ],
    evidenceCount: 3,
    lastVerified: '2026-07-20',
    iconName: 'Sparkles'
  },
  {
    id: 'sk_os',
    name: 'Operating Systems & Linux',
    category: 'Systems & OS',
    level: 3,
    levelLabel: 'Strong / Level 3',
    capabilityScore: 84,
    evidenceStrength: 'High',
    evidenceSummary: [
      'CPU Scheduling numericals (Round Robin, SJF) — 92%',
      'Banker Algorithm deadlock avoidance simulator built',
      'POSIX Threads & Semaphore synchronization lab completed',
      'Linux bash shell scripting for automated log backups'
    ],
    nextLevelRequirements: [
      'Kernel module compilation & system call interception',
      'Memory management custom paging simulation',
      'Container internals (Namespaces & cgroups)'
    ],
    evidenceCount: 4,
    lastVerified: '2026-07-19',
    iconName: 'Terminal'
  },
  {
    id: 'sk_cloud',
    name: 'Cloud & Backend Systems',
    category: 'Web & Cloud',
    level: 2,
    levelLabel: 'Developing / Level 2',
    capabilityScore: 66,
    evidenceStrength: 'Moderate',
    evidenceSummary: [
      'Node.js & Express REST API architecture with middleware',
      'Connected Google AI Studio Gemini API backend proxy',
      'Basic Docker container build & environment secrets handling'
    ],
    nextLevelRequirements: [
      'Cloud Run / AWS Lambda serverless deployments',
      'PostgreSQL connection pooling & Drizzle ORM migrations',
      'CI/CD pipeline with GitHub Actions'
    ],
    evidenceCount: 2,
    lastVerified: '2026-07-18',
    iconName: 'Cloud'
  }
];

export const mockPassportEvidence: PassportEvidence[] = [
  {
    id: 'ev_01',
    skillId: 'sk_python',
    skillName: 'Python Programming',
    title: 'Python Skill Challenge: Real-Time Student Analytics Engine',
    source: 'Skill Challenge',
    scoreOrMetric: '100% (All 5 Test Cases Passed)',
    date: '2026-07-26',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'NEC Learn AI Automated Grader',
    details: 'Built a multi-criteria data processing engine in Python computing SGPA, attendance risk flags, and branch-level analytics with error handling.',
    artifactSnippet: `def compute_student_metrics(records):\n    df = pd.DataFrame(records)\n    return {\n        'avg_gpa': df['gpa'].mean(),\n        'at_risk_count': (df['attendance'] < 75).sum()\n    }`
  },
  {
    id: 'ev_02',
    skillId: 'sk_sql',
    skillName: 'SQL & Database Architecture',
    title: 'SQL Performance & Subquery Optimization Challenge',
    source: 'Skill Challenge',
    scoreOrMetric: '98% (Optimal Execution Plan)',
    date: '2026-07-24',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'NEC Learn AI Automated Grader',
    details: 'Constructed recursive CTEs and window functions (ROW_NUMBER, DENSE_RANK) across university exam datasets with sub-millisecond execution times.',
    artifactSnippet: `WITH RankedScores AS (\n  SELECT student_id, score,\n         DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) as rank\n  FROM exam_results\n)\nSELECT * FROM RankedScores WHERE rank <= 3;`
  },
  {
    id: 'ev_03',
    skillId: 'sk_python',
    skillName: 'Python Programming',
    title: 'Autonomous Lab Manager — Project Submission',
    source: 'Project',
    scoreOrMetric: 'Demonstrated Live Project (A+ Grade)',
    date: '2026-07-21',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'Dept. of CSE Project Evaluation Committee',
    details: 'Designed and deployed an automated lab batch scheduling system used by 180+ CSE students to track lab experiment submissions.',
  },
  {
    id: 'ev_04',
    skillId: 'sk_sql',
    skillName: 'SQL & Database Architecture',
    title: 'DBMS Unit 3 Normalization Formal Assessment',
    source: 'Assessment',
    scoreOrMetric: '48 / 50 Marks (96%)',
    date: '2026-07-15',
    verificationStatus: 'Platform Validated',
    verifier: 'Dr. M. Srinivasa Rao (HOD CSE)',
    details: 'Demonstrated flawless 1NF, 2NF, 3NF and BCNF lossless-join decompositions with functional dependency proof reductions.',
  },
  {
    id: 'ev_05',
    skillId: 'sk_dsa',
    skillName: 'Data Structures & Algorithms',
    title: 'DSA Skill Challenge: LRU Cache with O(1) Operations',
    source: 'Skill Challenge',
    scoreOrMetric: '100% (Passed Concurrency & Edge Cases)',
    date: '2026-07-25',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'NEC Learn AI Automated Grader',
    details: 'Implemented Least Recently Used (LRU) Cache utilizing Doubly Linked List paired with Hash Map ensuring strictly O(1) get and put time complexity.',
    artifactSnippet: `class Node:\n    def __init__(self, key, val):\n        self.key, self.val = key, val\n        self.prev = self.next = None`
  },
  {
    id: 'ev_06',
    skillId: 'sk_os',
    skillName: 'Operating Systems & Linux',
    title: 'Banker Algorithm Deadlock Simulation Lab',
    source: 'Lab Experiment',
    scoreOrMetric: 'Full Marks (10 / 10)',
    date: '2026-07-12',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'Prof. K. Venkateswarlu (OS Lab Incharge)',
    details: 'Simulated multi-resource safety verification algorithms and deadlock recovery vectors with dynamic process resource allocation.',
  },
  {
    id: 'ev_07',
    skillId: 'sk_web',
    skillName: 'React & Modern Frontend',
    title: 'College Innovation Portal Frontend Implementation',
    source: 'Project',
    scoreOrMetric: 'High Quality Artifact',
    date: '2026-07-18',
    verificationStatus: 'Demonstrated & Verified',
    verifier: 'NEC R&D Innovation Cell',
    details: 'Engineered a modern student portfolio and hackathon dashboard featuring dark mode persistence, smooth animations, and responsive layout.',
  },
  {
    id: 'ev_08',
    skillId: 'sk_ml',
    skillName: 'Machine Learning & Data Science',
    title: 'Exploratory Data Analysis on Engineering Placement Trends',
    source: 'Practice',
    scoreOrMetric: 'Verified Dataset & Notebook',
    date: '2026-07-10',
    verificationStatus: 'Platform Validated',
    verifier: 'NEC Learn AI AI Grader',
    details: 'Analyzed 5 years of placement records using Seaborn and Pandas, identifying key skill indicators driving top tier CTC recruitment packages.',
  }
];

export const mockSkillChallenges: SkillChallenge[] = [
  {
    id: 'ch_py_01',
    title: 'Build Student Analytics Engine',
    skillId: 'sk_python',
    skillName: 'Python Programming',
    category: 'Programming',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    points: 150,
    problemStatement: `You are asked to write a Python function \`analyze_student_batch(records)\` that takes a list of student dictionary records and returns an aggregated analytics report.\n\nEach student record contains:\n- \`"name"\`: string\n- \`"cgpa"\`: float (0.0 to 10.0)\n- \`"attendance"\`: float (0.0 to 100.0)\n- \`"backlogs"\`: integer (>= 0)\n\nReturn a dictionary containing:\n1. \`"total_students"\`: total count\n2. \`"avg_cgpa"\`: rounded to 2 decimal places\n3. \`"placement_eligible"\`: list of student names where \`cgpa >= 7.5\`, \`attendance >= 75\`, and \`backlogs == 0\` sorted alphabetically\n4. \`"at_risk_count"\`: number of students with \`attendance < 75\` OR \`backlogs > 0\``,
    skillsTested: ['List Comprehensions', 'Dictionary Aggregation', 'Edge Case Handling', 'Filtering & Sorting'],
    starterCode: `def analyze_student_batch(records):\n    # TODO: Write your implementation here\n    total_students = len(records)\n    if total_students == 0:\n        return {"total_students": 0, "avg_cgpa": 0.0, "placement_eligible": [], "at_risk_count": 0}\n        \n    total_cgpa = sum(s["cgpa"] for s in records)\n    avg_cgpa = round(total_cgpa / total_students, 2)\n    \n    eligible = [\n        s["name"] for s in records \n        if s["cgpa"] >= 7.5 and s["attendance"] >= 75.0 and s["backlogs"] == 0\n    ]\n    eligible.sort()\n    \n    at_risk = sum(\n        1 for s in records \n        if s["attendance"] < 75.0 or s["backlogs"] > 0\n    )\n    \n    return {\n        "total_students": total_students,\n        "avg_cgpa": avg_cgpa,\n        "placement_eligible": eligible,\n        "at_risk_count": at_risk\n    }`,
    expectedOutputSnippet: `{\n  "total_students": 3,\n  "avg_cgpa": 8.43,\n  "placement_eligible": ["Kavya", "Siddharth"],\n  "at_risk_count": 1\n}`,
    testCases: [
      {
        description: 'Standard Batch of 3 Students',
        input: `[{"name": "Kavya", "cgpa": 8.7, "attendance": 86, "backlogs": 0}, {"name": "Siddharth", "cgpa": 9.1, "attendance": 90, "backlogs": 0}, {"name": "Rohan", "cgpa": 7.5, "attendance": 70, "backlogs": 1}]`,
        expected: `{"total_students": 3, "avg_cgpa": 8.43, "placement_eligible": ["Kavya", "Siddharth"], "at_risk_count": 1}`
      },
      {
        description: 'Empty list edge case',
        input: `[]`,
        expected: `{"total_students": 0, "avg_cgpa": 0.0, "placement_eligible": [], "at_risk_count": 0}`
      },
      {
        description: 'All at risk students',
        input: `[{"name": "Ajay", "cgpa": 6.2, "attendance": 65, "backlogs": 2}]`,
        expected: `{"total_students": 1, "avg_cgpa": 6.2, "placement_eligible": [], "at_risk_count": 1}`
      }
    ],
    isCompleted: true,
    completedAt: '2026-07-26',
    earnedEvidenceId: 'ev_01'
  },
  {
    id: 'ch_sql_01',
    title: 'University Departmental Rank Analyzer',
    skillId: 'sk_sql',
    skillName: 'SQL & Database Architecture',
    category: 'Databases',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    points: 120,
    problemStatement: `Write an SQL query to retrieve the top 2 highest-scoring students from each engineering department along with their departmental rank.\n\nTable: \`student_scores(student_id, student_name, branch, score)\`\n\nRequirements:\n1. Use \`DENSE_RANK()\` partitioned by \`branch\` and ordered by \`score DESC\`.\n2. Filter only ranks <= 2.\n3. Output columns: \`branch\`, \`dept_rank\`, \`student_name\`, \`score\`\n4. Order result by \`branch ASC\`, \`dept_rank ASC\`.`,
    skillsTested: ['Window Functions', 'Partition By', 'CTEs', 'Sorting & Aliasing'],
    starterCode: `-- Write your SQL query below\nWITH DepartmentRanks AS (\n  SELECT \n    branch,\n    student_name,\n    score,\n    DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS dept_rank\n  FROM student_scores\n)\nSELECT \n  branch,\n  dept_rank,\n  student_name,\n  score\nFROM DepartmentRanks\nWHERE dept_rank <= 2\nORDER BY branch ASC, dept_rank ASC;`,
    expectedOutputSnippet: `| branch | dept_rank | student_name | score |\n| CSE    | 1         | Siddharth    | 98    |\n| CSE    | 2         | Kavya        | 96    |`,
    testCases: [
      {
        description: 'Multi-branch dataset',
        input: 'CSE (5 rows), ECE (4 rows), EEE (3 rows)',
        expected: 'Top 2 students per branch returned in order.'
      }
    ],
    isCompleted: true,
    completedAt: '2026-07-24',
    earnedEvidenceId: 'ev_02'
  },
  {
    id: 'ch_dsa_01',
    title: 'Implement High-Throughput LRU Cache',
    skillId: 'sk_dsa',
    skillName: 'Data Structures & Algorithms',
    category: 'Algorithms',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    points: 200,
    problemStatement: `Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache.\n\nImplement the \`LRUCache\` class:\n- \`LRUCache(int capacity)\`: Initialize the LRU cache with positive size capacity.\n- \`int get(int key)\`: Return the value of the key if it exists, otherwise return -1.\n- \`void put(int key, int value)\`: Update value if key exists; otherwise add key-value. If capacity exceeded, evict the least recently used key.\n\nBoth functions MUST run in average **O(1)** time complexity!`,
    skillsTested: ['Doubly Linked List', 'Hash Map', 'O(1) Memory Eviction', 'Pointers'],
    starterCode: `class Node:\n    def __init__(self, key, val):\n        self.key = key\n        self.val = val\n        self.prev = None\n        self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = {} # key -> node\n        self.head = Node(0, 0)\n        self.tail = Node(0, 0)\n        self.head.next = self.tail\n        self.tail.prev = self.head\n        \n    def _remove(self, node):\n        prev, nxt = node.prev, node.next\n        prev.next = nxt\n        nxt.prev = prev\n        \n    def _add(self, node):\n        nxt = self.head.next\n        self.head.next = node\n        node.prev = self.head\n        node.next = nxt\n        nxt.prev = node\n        \n    def get(self, key: int) -> int:\n        if key in self.cache:\n            node = self.cache[key]\n            self._remove(node)\n            self._add(node)\n            return node.val\n        return -1\n        \n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self._remove(self.cache[key])\n        node = Node(key, value)\n        self._add(node)\n        self.cache[key] = node\n        if len(self.cache) > self.cap:\n            lru = self.tail.prev\n            self._remove(lru)\n            del self.cache[lru.key]`,
    testCases: [
      {
        description: 'Capacity 2 with get and put sequence',
        input: 'put(1, 1), put(2, 2), get(1), put(3, 3), get(2)',
        expected: 'get(1) -> 1, get(2) -> -1 (evicted)'
      }
    ],
    isCompleted: true,
    completedAt: '2026-07-25',
    earnedEvidenceId: 'ev_05'
  },
  {
    id: 'ch_ml_01',
    title: 'Student Grade Prediction Regression Pipeline',
    skillId: 'sk_ml',
    skillName: 'Machine Learning & Data Science',
    category: 'Data Science',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    points: 160,
    problemStatement: `Construct an end-to-end Machine Learning preprocessing and regression function \`train_grade_predictor(X_train, y_train, X_test)\` using Scikit-Learn.\n\nRequirements:\n1. Standardize continuous features (e.g. Study Hours, Mid-I Score, Lab Attendance) using \`StandardScaler\`.\n2. Train a \`Ridge\` or \`LinearRegression\` model with cross-validation.\n3. Return predicted final SGPA rounded to 2 decimal places alongside computed R² score on training set.`,
    skillsTested: ['Scikit-Learn', 'Feature Scaling', 'Regression Metrics', 'Data Pipelines'],
    starterCode: `from sklearn.linear_model import Ridge\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\n\ndef train_grade_predictor(X_train, y_train, X_test):\n    # Scale features\n    scaler = StandardScaler()\n    X_train_scaled = scaler.fit_transform(X_train)\n    X_test_scaled = scaler.transform(X_test)\n    \n    # Fit Ridge Model\n    model = Ridge(alpha=1.0)\n    model.fit(X_train_scaled, y_train)\n    \n    # Predictions\n    preds = model.predict(X_test_scaled)\n    r2 = model.score(X_train_scaled, y_train)\n    \n    return {\n        "predictions": [round(float(p), 2) for p in preds],\n        "train_r2_score": round(float(r2), 3)\n    }`,
    testCases: [
      {
        description: 'Synthetic 100-student training dataset',
        input: 'Features: [study_hours, mid_score, lab_score]',
        expected: 'R² score > 0.85 with realistic SGPA bounds (0-10).'
      }
    ],
    isCompleted: false
  },
  {
    id: 'ch_web_01',
    title: 'Build Debounced Search & Filter Data Grid',
    skillId: 'sk_web',
    skillName: 'React & Modern Frontend',
    category: 'Web & Cloud',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    points: 130,
    problemStatement: `Implement a high-performance React custom hook \`useFilteredResourceList(items, searchQuery, selectedCategory)\` with debouncing.\n\nRequirements:\n1. Debounce the text query by 300ms so it doesn't trigger unnecessary re-renders.\n2. Filter items by category match and case-insensitive title/tag search.\n3. Return \`{ filteredItems, isSearching, resultCount }\`.`,
    skillsTested: ['Custom React Hooks', 'useMemo / useCallback', 'Debounce Timing', 'Array Filtering'],
    starterCode: `import { useState, useEffect, useMemo } from 'react';\n\nexport function useFilteredResourceList(items, searchQuery, selectedCategory) {\n  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);\n  const [isSearching, setIsSearching] = useState(false);\n\n  useEffect(() => {\n    setIsSearching(true);\n    const handler = setTimeout(() => {\n      setDebouncedQuery(searchQuery);\n      setIsSearching(false);\n    }, 300);\n    return () => clearTimeout(handler);\n  }, [searchQuery]);\n\n  const filteredItems = useMemo(() => {\n    return items.filter(item => {\n      const matchesCat = !selectedCategory || selectedCategory === 'ALL' || item.category === selectedCategory;\n      const matchesQuery = !debouncedQuery || item.title.toLowerCase().includes(debouncedQuery.toLowerCase());\n      return matchesCat && matchesQuery;\n    });\n  }, [items, debouncedQuery, selectedCategory]);\n\n  return {\n    filteredItems,\n    isSearching,\n    resultCount: filteredItems.length\n  };\n}`,
    testCases: [
      {
        description: 'Filter 500 items by query "DBMS"',
        input: 'Query "DBMS", Category "Databases"',
        expected: 'Only matching DBMS resources returned.'
      }
    ],
    isCompleted: true,
    completedAt: '2026-07-22',
    earnedEvidenceId: 'ev_07'
  }
];

export const mockCareerTwinAlignments: CareerTwinAlignment[] = [
  {
    id: 'car_data_analyst',
    title: 'Data Analyst & BI Specialist',
    role: 'Data Analyst',
    alignmentPct: 84,
    matchTier: 'Strong Alignment',
    description: 'Your strong SQL foundations, verified Python data analytics engines, and academic mastery in relational databases align closely with core data analytics engineering requirements.',
    skillsYouHave: [
      { skill: 'SQL & Query Optimization', evidence: 'Verified: 98% in Complex Subqueries & 2PL Challenge', level: 'Strong (Lvl 3)' },
      { skill: 'Python Analytics & Pandas', evidence: 'Verified: Student Analytics Engine challenge passed', level: 'Strong (Lvl 3)' },
      { skill: 'Relational Database Design', evidence: 'Verified: 96% in DBMS Normalization & ER Modeling', level: 'Mastery (Lvl 3)' },
      { skill: 'Exploratory Data Analysis', evidence: 'Verified: Placement trend dataset notebook', level: 'Proficient (Lvl 2)' }
    ],
    skillsToDevelop: [
      { skill: 'Tableau / Power BI Dashboarding', reason: 'Industry expects interactive executive KPI reports and real-time dashboard publishing.', priority: 'High' },
      { skill: 'Data Warehousing (Snowflake / BigQuery)', reason: 'Modern tech teams analyze multi-terabyte analytical warehouses using Star/Snowflake schemas.', priority: 'Medium' },
      { skill: 'Statistical Hypothesis Testing', reason: 'A/B testing and confidence interval calculations are essential for business intelligence decisions.', priority: 'Medium' }
    ],
    pathwaySteps: [
      { stepNumber: 1, title: 'Current Demonstrated Base (SQL + Python)', type: 'Evidence', description: 'Established strong capability in SQL querying, normalization, and Python data manipulation.', status: 'completed' },
      { stepNumber: 2, title: 'Complete Power BI / Tableau Project', type: 'Project', description: 'Build an interactive college placement & performance dashboard.', status: 'in-progress' },
      { stepNumber: 3, title: 'Take Data Warehousing Challenge', type: 'Challenge', description: 'Solve Snowflake schema design and analytical windowing challenge.', status: 'pending' },
      { stepNumber: 4, title: 'Demonstrate Hypothesis Testing', type: 'Learning', description: 'Master p-values, t-tests, and chi-squared testing on real datasets.', status: 'pending' },
      { stepNumber: 5, title: 'Verified Data Analyst Career Passport', type: 'Evidence', description: 'Achieve 90%+ demonstrated capability alignment with verified project artifacts.', status: 'pending' }
    ],
    salaryInsight: '₹5.5L - ₹11.5L LPA • Indian Tech & MNC Benchmark',
    industryDemand: 'High Demand across Bangalore, Hyderabad, Pune, Chennai'
  },
  {
    id: 'car_sde',
    title: 'Software Development Engineer (Backend / Full Stack)',
    role: 'Software Engineer',
    alignmentPct: 78,
    matchTier: 'Strong Alignment',
    description: 'Your verified proficiency in Data Structures (LRU Cache, Greedy/DP), OS Process Management, and React frontend capabilities provide a robust foundation for product engineering roles.',
    skillsYouHave: [
      { skill: 'Data Structures & Algorithms', evidence: 'Verified: 74 problems + LRU Cache challenge passed', level: 'Proficient (Lvl 2)' },
      { skill: 'Operating Systems & Concurrency', evidence: 'Verified: Banker algorithm simulation & Semaphores', level: 'Strong (Lvl 3)' },
      { skill: 'React & Frontend Engineering', evidence: 'Verified: Innovation Portal & custom hooks implementation', level: 'Strong (Lvl 3)' },
      { skill: 'Database Management & ACID', evidence: 'Verified: 96% in DBMS Normalization', level: 'Strong (Lvl 3)' }
    ],
    skillsToDevelop: [
      { skill: 'System Design & Scalability', reason: 'High-tier product companies (Amazon, Google, Uber) evaluate microservices, load balancing, and rate limiting.', priority: 'High' },
      { skill: 'Distributed Caching & Message Queues', reason: 'Hands-on experience with Redis and Apache Kafka / RabbitMQ is critical for scalable backend services.', priority: 'High' },
      { skill: 'Automated CI/CD & Cloud Deployment', reason: 'Demonstrating automated containerized deployment pipelines proves industry readiness.', priority: 'Medium' }
    ],
    pathwaySteps: [
      { stepNumber: 1, title: 'Core DSA & OS Foundations', type: 'Evidence', description: 'Demonstrated mastery in basic data structures, algorithms, and concurrency.', status: 'completed' },
      { stepNumber: 2, title: 'Build Full-Stack REST / GraphQL Service', type: 'Project', description: 'Create an end-to-end backend service with authentication and caching.', status: 'in-progress' },
      { stepNumber: 3, title: 'Complete System Design Challenge', type: 'Challenge', description: 'Design a scalable URL shortener or rate limiter with Redis caching.', status: 'pending' },
      { stepNumber: 4, title: 'Deploy on Cloud Run / AWS', type: 'Evidence', description: 'Deploy live production application with CI/CD pipeline.', status: 'pending' }
    ],
    salaryInsight: '₹7.0L - ₹18.0L LPA • Top Product & Tech Benchmark',
    industryDemand: 'Very High Demand across all major tech hubs'
  },
  {
    id: 'car_ml',
    title: 'Machine Learning & AI Engineer',
    role: 'ML Engineer',
    alignmentPct: 61,
    matchTier: 'Emerging Alignment',
    description: 'You have solid Python skills and initial machine learning regression experience. Bridging the gap with Deep Learning and MLOps deployment will unlock high capability in AI engineering.',
    skillsYouHave: [
      { skill: 'Python Fundamentals & Scripting', evidence: 'Verified: Level 3 Strong capability with verified projects', level: 'Strong (Lvl 3)' },
      { skill: 'Scikit-Learn Basics', evidence: 'Verified: Exploratory Data Analysis & Regression', level: 'Developing (Lvl 2)' },
      { skill: 'Linear Algebra & Calculus', evidence: 'Academic: S Grade in Engineering Mathematics', level: 'Strong (Lvl 3)' }
    ],
    skillsToDevelop: [
      { skill: 'Deep Learning with PyTorch', reason: 'Transformers, CNNs, and LLM fine-tuning are standard requirements for AI roles.', priority: 'High' },
      { skill: 'Model Deployment & MLOps', reason: 'Serving models with FastAPI, ONNX runtime, and Docker containerization proves practical capability.', priority: 'High' },
      { skill: 'Vector Databases & RAG Architecture', reason: 'Enterprise AI applications heavily utilize embeddings and vector retrieval engines.', priority: 'High' }
    ],
    pathwaySteps: [
      { stepNumber: 1, title: 'Complete Student Dropout ML Challenge', type: 'Challenge', description: 'Train and evaluate multi-class classification pipeline.', status: 'in-progress' },
      { stepNumber: 2, title: 'Learn PyTorch Deep Learning', type: 'Learning', description: 'Build neural networks for computer vision or NLP tasks.', status: 'pending' },
      { stepNumber: 3, title: 'Deploy RAG Pipeline on Gemini API', type: 'Project', description: 'Build an autonomous document retrieval agent with vector embeddings.', status: 'pending' }
    ],
    salaryInsight: '₹8.5L - ₹22.0L LPA • High Growth Specialized Domain',
    industryDemand: 'Exponential Growth in AI R&D and Enterprise AI'
  },
  {
    id: 'car_cloud',
    title: 'Cloud & DevOps Engineer',
    role: 'Cloud Engineer',
    alignmentPct: 67,
    matchTier: 'Moderate Alignment',
    description: 'Your understanding of Linux environments, OS system calls, and basic Docker setups establishes a good starting point for modern Cloud Infrastructure & Site Reliability roles.',
    skillsYouHave: [
      { skill: 'Linux & Shell Scripting', evidence: 'Verified: OS Lab Bash automation scripts', level: 'Strong (Lvl 3)' },
      { skill: 'Operating Systems & Networking', evidence: 'Academic & Lab: 92% in OS Process & TCP/IP units', level: 'Strong (Lvl 3)' },
      { skill: 'Docker Container Basics', evidence: 'Verified: Express backend container configuration', level: 'Developing (Lvl 2)' }
    ],
    skillsToDevelop: [
      { skill: 'Kubernetes & Container Orchestration', reason: 'Managing pods, deployments, and ingress controllers in production clusters.', priority: 'High' },
      { skill: 'Infrastructure as Code (Terraform)', reason: 'Declarative provisioning of cloud resources on GCP / AWS.', priority: 'High' },
      { skill: 'Prometheus & Grafana Monitoring', reason: 'Observability and alerting for high-availability systems.', priority: 'Medium' }
    ],
    pathwaySteps: [
      { stepNumber: 1, title: 'Linux & Shell Automation Mastery', type: 'Evidence', description: 'Demonstrated proficiency in Linux system administration.', status: 'completed' },
      { stepNumber: 2, title: 'Complete Docker & Kubernetes Challenge', type: 'Challenge', description: 'Containerize multi-tier application with health checks.', status: 'pending' },
      { stepNumber: 3, title: 'Provision GCP Infrastructure with Terraform', type: 'Project', description: 'Create reproducible cloud infrastructure scripts.', status: 'pending' }
    ],
    salaryInsight: '₹6.5L - ₹15.0L LPA • High Stability Infrastructure Role',
    industryDemand: 'Consistent High Demand across enterprises'
  },
  {
    id: 'car_founder',
    title: 'Technical Product Builder & Entrepreneur',
    role: 'Tech Entrepreneur',
    alignmentPct: 72,
    matchTier: 'Strong Alignment',
    description: 'Your balanced profile across full-stack development, database architecture, problem solving, and rapid prototype building makes you well-suited for building technical startups and zero-to-one products.',
    skillsYouHave: [
      { skill: 'Full-Stack Prototyping', evidence: 'Demonstrated: Innovation portal & student tools built', level: 'Strong (Lvl 3)' },
      { skill: 'Problem Solving & Hackathons', evidence: 'Winner in NEC Internal Innovation Hackathon', level: 'High (Lvl 3)' },
      { skill: 'AI API Integration', evidence: 'Integrated Gemini 3.6 Flash multimodality and streaming', level: 'Strong (Lvl 3)' }
    ],
    skillsToDevelop: [
      { skill: 'User Discovery & Product Metrics', reason: 'Validating product-market fit and tracking retention/churn metrics.', priority: 'High' },
      { skill: 'Monetization & Billing Systems', reason: 'Stripe / Razorpay payment gateway integration and SaaS architecture.', priority: 'Medium' }
    ],
    pathwaySteps: [
      { stepNumber: 1, title: 'Build and Launch Working MVP', type: 'Project', description: 'Launch a working tool for 500+ college peers.', status: 'in-progress' },
      { stepNumber: 2, title: 'Collect Evidence of User Traction', type: 'Evidence', description: 'Document verified daily active usage metrics.', status: 'pending' }
    ],
    salaryInsight: 'Equity & Revenue Focused • High Autonomy & Upside',
    industryDemand: 'Thriving Indian Startup Ecosystem'
  }
];

export const mockGrowthRoadmaps: Record<string, GrowthRoadmap> = {
  car_data_analyst: {
    id: 'rdm_data_01',
    targetRole: 'Data Analyst & BI Specialist',
    currentCapabilityPct: 84,
    projectedCapabilityPct: 95,
    targetTimelineWeeks: 6,
    summary: 'A 6-week evidence-driven pathway to bridge the gap from strong SQL/Python foundations to job-ready Data Analyst capability.',
    steps: [
      {
        id: 'st_01',
        stepNumber: 1,
        title: 'Master Statistical Inference & Hypothesis Testing',
        category: 'Foundation',
        description: 'Study p-values, normal distributions, and A/B testing frameworks in NEC Learn AI Study Module.',
        actionUrlOrTab: 'tutor',
        actionLabel: 'Study in AI Tutor',
        estimatedHours: 8,
        isCompleted: true,
        evidenceEarned: 'Completed Statistics Unit 1-3'
      },
      {
        id: 'st_02',
        stepNumber: 2,
        title: 'Complete Analytical SQL Windowing Challenge',
        category: 'Challenge',
        description: 'Solve the University Departmental Rank Analyzer challenge with optimal execution plan.',
        actionUrlOrTab: 'challenges',
        actionLabel: 'Take Challenge',
        estimatedHours: 4,
        isCompleted: true,
        evidenceEarned: 'Verified SQL Skill Challenge (98%)'
      },
      {
        id: 'st_03',
        stepNumber: 3,
        title: 'Build Power BI / Interactive Dashboard Project',
        category: 'Project',
        description: 'Create an interactive performance dashboard analyzing 5 years of student placement outcomes.',
        actionUrlOrTab: 'evidence',
        actionLabel: 'Submit Project Proof',
        estimatedHours: 14,
        isCompleted: false
      },
      {
        id: 'st_04',
        stepNumber: 4,
        title: 'Complete Cloud Data Warehouse Challenge',
        category: 'Challenge',
        description: 'Write Snowflake / BigQuery analytical queries with dimensional modeling.',
        actionUrlOrTab: 'challenges',
        actionLabel: 'Take Challenge',
        estimatedHours: 6,
        isCompleted: false
      },
      {
        id: 'st_05',
        stepNumber: 5,
        title: 'Verify Data Analyst Skill Passport Certification',
        category: 'Verification',
        description: 'Automated platform review recalculates capability profile and awards verified badge.',
        actionUrlOrTab: 'overview',
        actionLabel: 'Check Passport Status',
        estimatedHours: 2,
        isCompleted: false
      }
    ]
  },
  car_sde: {
    id: 'rdm_sde_01',
    targetRole: 'Software Development Engineer (Backend / Full Stack)',
    currentCapabilityPct: 78,
    projectedCapabilityPct: 92,
    targetTimelineWeeks: 8,
    summary: 'Master system design, scalable caching, and containerized backend microservices to demonstrate top tier SDE readiness.',
    steps: [
      {
        id: 'st_sde_01',
        stepNumber: 1,
        title: 'Complete Advanced Dynamic Programming Mastery',
        category: 'Practice',
        description: 'Solve 20 DP problems including 0/1 Knapsack, LCS, and Matrix Chain Multiplication in DAA module.',
        actionUrlOrTab: 'quiz',
        actionLabel: 'Practice Problems',
        estimatedHours: 12,
        isCompleted: true,
        evidenceEarned: '74 Verified DSA Solutions'
      },
      {
        id: 'st_sde_02',
        stepNumber: 2,
        title: 'Pass LRU Cache Concurrency Challenge',
        category: 'Challenge',
        description: 'Implement O(1) LRU Cache with custom Doubly Linked List and Hash Map.',
        actionUrlOrTab: 'challenges',
        actionLabel: 'View Challenge Result',
        estimatedHours: 4,
        isCompleted: true,
        evidenceEarned: 'LRU Cache Skill Challenge (100%)'
      },
      {
        id: 'st_sde_03',
        stepNumber: 3,
        title: 'Design Scalable Microservice with Redis Caching',
        category: 'Project',
        description: 'Build an Express / FastAPI service with Redis caching and rate-limiting middleware.',
        actionUrlOrTab: 'evidence',
        actionLabel: 'Submit Project Evidence',
        estimatedHours: 18,
        isCompleted: false
      },
      {
        id: 'st_sde_04',
        stepNumber: 4,
        title: 'Containerize & Deploy on Cloud Run',
        category: 'Verification',
        description: 'Set up Dockerfile, GitHub Actions CI/CD, and live Cloud Run production endpoint.',
        actionUrlOrTab: 'evidence',
        actionLabel: 'Add Live URL Proof',
        estimatedHours: 8,
        isCompleted: false
      }
    ]
  }
};

export const mockFacultyLearningIntelligence: ClassSkillHealth[] = [
  {
    subjectCode: 'CS401PC',
    subjectName: 'Database Management Systems',
    totalStudents: 128,
    overallMasteryPct: 74,
    topicsMastery: [
      {
        topic: 'Unit 3: Normalization 1NF to BCNF',
        masteryLevel: 'Low',
        studentsNeedingHelp: 31,
        commonMisconception: 'Students confuse 3NF (Prime Attribute condition) with BCNF (Strict Super Key condition) during lossless decomposition.',
        recommendedIntervention: 'Conduct 20-minute dedicated workshop on BCNF vs 3NF with 3 live decomposition examples. Deploy automated mini-quiz to track comprehension.'
      },
      {
        topic: 'Unit 4: 2PL & Conflict Serializability',
        masteryLevel: 'Medium',
        studentsNeedingHelp: 19,
        commonMisconception: 'Confusing Strict 2PL with Rigorous 2PL when handling cascading rollbacks in concurrent schedules.',
        recommendedIntervention: 'Share interactive schedule visualization notes with Gantt precedence graphs.'
      },
      {
        topic: 'Unit 1: ER Modeling & Architecture',
        masteryLevel: 'High',
        studentsNeedingHelp: 6,
        commonMisconception: 'Minor cardinality notation ambiguities in weak entity sets.',
        recommendedIntervention: 'Standardize Chen vs Crow-foot notation in upcoming lab evaluation.'
      }
    ]
  },
  {
    subjectCode: 'CS402PC',
    subjectName: 'Operating Systems',
    totalStudents: 128,
    overallMasteryPct: 79,
    topicsMastery: [
      {
        topic: 'Unit 2: Semaphore Synchronization & Deadlock Avoidance',
        masteryLevel: 'Medium',
        studentsNeedingHelp: 24,
        commonMisconception: 'Counting Semaphore value initialization in Producer-Consumer bounding buffers.',
        recommendedIntervention: 'Live code review in next lab session demonstrating binary vs counting semaphore lock states.'
      },
      {
        topic: 'Unit 4: Page Replacement (LRU vs Optimal)',
        masteryLevel: 'High',
        studentsNeedingHelp: 8,
        commonMisconception: 'Belady anomaly occurrence only in FIFO, not in LRU.',
        recommendedIntervention: 'Brief 5-minute refresher on stack algorithm properties.'
      }
    ]
  },
  {
    subjectCode: 'CS403PC',
    subjectName: 'Design & Analysis of Algorithms',
    totalStudents: 128,
    overallMasteryPct: 71,
    topicsMastery: [
      {
        topic: 'Unit 3: Dynamic Programming Recurrences (0/1 Knapsack)',
        masteryLevel: 'Low',
        studentsNeedingHelp: 38,
        commonMisconception: 'Struggling to translate 2D recurrence table relations into optimal space-reduced 1D arrays.',
        recommendedIntervention: 'Distribute one-day revision cheat sheet with step-by-step DP table filling tutorial.'
      },
      {
        topic: 'Unit 1: Master Theorem Cases for Divide & Conquer',
        masteryLevel: 'High',
        studentsNeedingHelp: 11,
        commonMisconception: 'Applying Master Theorem when recurrence condition regularity check fails.',
        recommendedIntervention: 'Provide list of non-polynomial gap cases where Master Theorem cannot be applied.'
      }
    ]
  }
];
