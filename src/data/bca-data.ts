export type SemesterNumber = 4;

export interface SyllabusUnit {
  unitNumber: number;
  title: string;
  topics: string[];
  weightagePercent: number;
  completed: boolean;
  mcqCount: number;
}

export interface BcaSubject {
  id: string;
  code: string;
  name: string;
  semester: SemesterNumber;
  credits: number;
  category: "Core Theory" | "Programming" | "Systems";
  progress: number;
  mcqSolved: number;
  mcqTotal: number;
  pyqCount: number;
  examWeightage: "High" | "Medium";
  summary: string;
  units: SyllabusUnit[];
}

export interface McqQuestion {
  id: string;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  semester: SemesterNumber;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  askedIn?: string;
}

export interface PaperQuestion {
  number: string;
  section: "Section A · Short Answer" | "Section B · Analytical" | "Section C · Long / Case";
  marks: number;
  prompt: string;
  modelOutline: string;
  topicTag: string;
}

export interface PreviousPaper {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  university: "IGNOU" | "GGSIPU" | "Bangalore Univ" | "Pune Univ" | "CCS Univ";
  semester: SemesterNumber;
  year: number;
  session: "May/June" | "Nov/Dec";
  examType: "End-Semester" | "Mid-Semester" | "Supplementary";
  durationMinutes: number;
  maxMarks: number;
  solvedAvailable: boolean;
  downloadCount: number;
  questions: PaperQuestion[];
}

export interface AdminErrataItem {
  id: string;
  questionId: string;
  subjectCode: string;
  reportedBy: string;
  issueType: "Key Mismatch" | "Formula Formatting" | "Syllabus Tag";
  summary: string;
  reportedAt: string;
  status: "Open" | "Resolved";
}

export const UNIVERSITIES = [
  "IGNOU",
  "GGSIPU",
  "Bangalore Univ",
  "Pune Univ",
  "CCS Univ",
] as const;

export const ACTIVE_SEMESTER = 4 as const;

export const BCA_SUBJECTS: BcaSubject[] = [
  {
    id: "dbms",
    code: "BCA-302",
    name: "Database Management Systems",
    semester: 4,
    credits: 4,
    category: "Core Theory",
    progress: 65,
    mcqSolved: 117,
    mcqTotal: 180,
    pyqCount: 16,
    examWeightage: "High",
    summary: "ER modeling, relational algebra, SQL queries, normalization up to BCNF, and ACID transactions.",
    units: [
      {
        unitNumber: 1,
        title: "ER Model & Relational Algebra",
        topics: ["Cardinality & weak entities", "Selection, projection, joins", "Tuple calculus"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 45,
      },
      {
        unitNumber: 2,
        title: "SQL & Integrity Constraints",
        topics: ["Joins & subqueries", "Views & triggers", "Referential integrity"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 45,
      },
      {
        unitNumber: 3,
        title: "Functional Dependencies & Normalization",
        topics: ["1NF, 2NF, 3NF, BCNF", "Lossless join decomposition", "Canonical cover"],
        weightagePercent: 30,
        completed: false,
        mcqCount: 50,
      },
      {
        unitNumber: 4,
        title: "Transactions, Concurrency & Indexing",
        topics: ["2PL & timestamp ordering", "Conflict serializability", "B+ tree indexing"],
        weightagePercent: 20,
        completed: false,
        mcqCount: 40,
      },
    ],
  },
  {
    id: "operating-systems",
    code: "BCA-304",
    name: "Operating Systems",
    semester: 4,
    credits: 4,
    category: "Systems",
    progress: 58,
    mcqSolved: 92,
    mcqTotal: 160,
    pyqCount: 15,
    examWeightage: "High",
    summary: "Process scheduling, deadlocks, semaphores, paging, virtual memory, and disk scheduling.",
    units: [
      {
        unitNumber: 1,
        title: "Processes, Threads & CPU Scheduling",
        topics: ["PCB & context switch", "FCFS, SJF, Round Robin", "Multilevel queues"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 40,
      },
      {
        unitNumber: 2,
        title: "Synchronization & Deadlocks",
        topics: ["Critical section & semaphores", "Producer-Consumer", "Banker's algorithm"],
        weightagePercent: 30,
        completed: true,
        mcqCount: 45,
      },
      {
        unitNumber: 3,
        title: "Memory Management & Paging",
        topics: ["Paging & TLB", "Page replacement (LRU, FIFO, Optimal)", "Thrashing"],
        weightagePercent: 25,
        completed: false,
        mcqCount: 40,
      },
      {
        unitNumber: 4,
        title: "File Systems & Disk Scheduling",
        topics: ["Inodes & allocation", "SSTF, SCAN, C-SCAN", "RAID levels"],
        weightagePercent: 20,
        completed: false,
        mcqCount: 35,
      },
    ],
  },
  {
    id: "java-oop",
    code: "BCA-306",
    name: "Object-Oriented Programming with Java",
    semester: 4,
    credits: 4,
    category: "Programming",
    progress: 81,
    mcqSolved: 122,
    mcqTotal: 150,
    pyqCount: 14,
    examWeightage: "Medium",
    summary: "JVM architecture, inheritance, interfaces, exception handling, collections, and multithreading.",
    units: [
      {
        unitNumber: 1,
        title: "Classes, Objects & JVM Internals",
        topics: ["Bytecode & classloaders", "Constructors & static", "Method overloading"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 35,
      },
      {
        unitNumber: 2,
        title: "Inheritance, Interfaces & Packages",
        topics: ["Dynamic dispatch", "Abstract classes vs interfaces", "Access modifiers"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 38,
      },
      {
        unitNumber: 3,
        title: "Exceptions & Multithreading",
        topics: ["Checked vs unchecked", "Thread lifecycle & synchronized", "Executor basics"],
        weightagePercent: 25,
        completed: true,
        mcqCount: 40,
      },
      {
        unitNumber: 4,
        title: "Collections & JDBC",
        topics: ["List, Set, Map contracts", "Generics", "PreparedStatement & transactions"],
        weightagePercent: 25,
        completed: false,
        mcqCount: 37,
      },
    ],
  },
];

export const MCQ_BANK: McqQuestion[] = [
  {
    id: "q-dbms-1",
    subjectId: "dbms",
    subjectCode: "BCA-302",
    subjectName: "Database Management Systems",
    semester: 4,
    topic: "Normalization",
    difficulty: "Medium",
    question:
      "A relation R(A, B, C, D) is in 3NF, yet contains a non-trivial functional dependency X → Y where X is NOT a superkey and Y is a prime attribute. Which normal form does R violate?",
    options: [
      "Second Normal Form (2NF)",
      "Boyce-Codd Normal Form (BCNF)",
      "First Normal Form (1NF)",
      "Fourth Normal Form (4NF)",
    ],
    correctIndex: 1,
    explanation:
      "3NF allows X → Y if Y is a prime attribute even when X is not a superkey. BCNF strictly requires that for every non-trivial dependency X → Y, X must be a superkey.",
    askedIn: "Bangalore Univ 2024",
  },
  {
    id: "q-dbms-2",
    subjectId: "dbms",
    subjectCode: "BCA-302",
    subjectName: "Database Management Systems",
    semester: 4,
    topic: "Transactions & ACID",
    difficulty: "Easy",
    question:
      "Which ACID property guarantees that once a database transaction commits, its updates survive subsequent power loss or system crashes?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    correctIndex: 3,
    explanation:
      "Durability ensures committed changes are persisted to non-volatile storage (typically via write-ahead logging) so they are not lost on crash.",
    askedIn: "CCS Univ 2023",
  },
  {
    id: "q-dbms-3",
    subjectId: "dbms",
    subjectCode: "BCA-302",
    subjectName: "Database Management Systems",
    semester: 4,
    topic: "Indexing",
    difficulty: "Hard",
    question:
      "Why do relational databases prefer B+ trees over standard B-trees for range queries on indexed columns?",
    options: [
      "B+ trees store data records in internal nodes to reduce height",
      "B+ tree leaf nodes are linked sequentially for fast range scans",
      "B+ trees forbid duplicate search keys",
      "B+ trees require no rebalancing after deletions",
    ],
    correctIndex: 1,
    explanation:
      "In a B+ tree, all data pointers reside in leaf nodes connected as a doubly/singly linked list. Once the starting key is found, a range scan simply traverses leaf links sequentially without revisiting internal nodes.",
    askedIn: "IGNOU June 2024",
  },
  {
    id: "q-os-1",
    subjectId: "operating-systems",
    subjectCode: "BCA-304",
    subjectName: "Operating Systems",
    semester: 4,
    topic: "Memory Management",
    difficulty: "Medium",
    question:
      "Which page replacement algorithm can exhibit Belady's Anomaly, where allocating more physical frames results in MORE page faults?",
    options: [
      "Least Recently Used (LRU)",
      "Optimal Page Replacement",
      "First-In First-Out (FIFO)",
      "Least Frequently Used with stack property",
    ],
    correctIndex: 2,
    explanation:
      "FIFO is not a stack algorithm, so increasing available memory frames does not guarantee a subset of pages stays resident. LRU and Optimal satisfy the inclusion property and never suffer Belady's Anomaly.",
    askedIn: "IGNOU June 2024",
  },
  {
    id: "q-os-2",
    subjectId: "operating-systems",
    subjectCode: "BCA-304",
    subjectName: "Operating Systems",
    semester: 4,
    topic: "Deadlocks",
    difficulty: "Medium",
    question:
      "In Banker's Algorithm with n processes and m resource types, what condition must hold for a process Pi to be safely allocated in the safety check?",
    options: [
      "Allocation[i] <= Work",
      "Need[i] <= Work",
      "Max[i] <= Available",
      "Request[i] > Work",
    ],
    correctIndex: 1,
    explanation:
      "The safety algorithm scans for an unfinished process Pi whose remaining Need[i] vector is component-wise less than or equal to the current Work vector, simulating completion and releasing Allocation[i] back to Work.",
    askedIn: "Pune Univ 2024",
  },
  {
    id: "q-os-3",
    subjectId: "operating-systems",
    subjectCode: "BCA-304",
    subjectName: "Operating Systems",
    semester: 4,
    topic: "CPU Scheduling",
    difficulty: "Easy",
    question:
      "Which CPU scheduling algorithm is provably optimal in minimizing average waiting time for a given set of processes?",
    options: [
      "First-Come First-Served (FCFS)",
      "Shortest Job First (SJF)",
      "Round Robin (RR)",
      "Static Priority Scheduling",
    ],
    correctIndex: 1,
    explanation:
      "Moving a short process ahead of a long process decreases the waiting time of the short process more than it increases the waiting time of the long process, giving SJF the minimum average waiting time.",
    askedIn: "GGSIPU 2024",
  },
  {
    id: "q-java-1",
    subjectId: "java-oop",
    subjectCode: "BCA-306",
    subjectName: "Object-Oriented Programming with Java",
    semester: 4,
    topic: "JVM & Polymorphism",
    difficulty: "Easy",
    question:
      "In Java, which mechanism resolves an overridden instance method call when a parent reference points to a child object?",
    options: [
      "Static binding at compile time",
      "Dynamic method dispatch at runtime",
      "Operator overloading",
      "Pre-processor macro expansion",
    ],
    correctIndex: 1,
    explanation:
      "Java uses dynamic method dispatch (runtime polymorphism) based on the actual object type on the heap rather than the declared reference type.",
    askedIn: "Bangalore Univ 2023",
  },
  {
    id: "q-java-2",
    subjectId: "java-oop",
    subjectCode: "BCA-306",
    subjectName: "Object-Oriented Programming with Java",
    semester: 4,
    topic: "Collections & Hashing",
    difficulty: "Medium",
    question:
      "If two Java objects are considered equal by `equals()`, what contract must `hashCode()` satisfy for reliable use in `HashMap` or `HashSet`?",
    options: [
      "They must return different hash codes",
      "They must return the exact same integer hash code",
      "Their hash code must be strictly positive",
      "hashCode() is ignored when equals() is overridden",
    ],
    correctIndex: 1,
    explanation:
      "Equal objects must produce identical hash codes so hash-based collections place and retrieve them from the same bucket.",
    askedIn: "Pune Univ 2024",
  },
];

export const PREVIOUS_PAPERS: PreviousPaper[] = [
  {
    id: "pyq-dbms-2024-ignou",
    title: "Database Management Systems (BCS-041 Equivalent)",
    subjectCode: "BCA-302",
    subjectName: "Database Management Systems",
    university: "IGNOU",
    semester: 4,
    year: 2024,
    session: "May/June",
    examType: "End-Semester",
    durationMinutes: 180,
    maxMarks: 100,
    solvedAvailable: true,
    downloadCount: 3410,
    questions: [
      {
        number: "Q1",
        section: "Section A · Short Answer",
        marks: 10,
        prompt:
          "Design an ER diagram for a University Examination Portal capturing Students, Subjects, Exam Centers, and Marks. Indicate primary keys and cardinality ratios.",
        modelOutline:
          "Entities: Student(RollNo), Subject(SubCode), Center(CenterID). Relationship: Appears_In(RollNo, SubCode, Sem, Marks) as M:N with descriptive attribute Marks.",
        topicTag: "ER Modeling",
      },
      {
        number: "Q2",
        section: "Section B · Analytical",
        marks: 20,
        prompt:
          "Given R(A, B, C, D, E) and F = {A → BC, CD → E, B → D, E → A}, find all candidate keys and decompose R into lossless BCNF.",
        modelOutline:
          "Compute attribute closures: A+ = ABCDE, E+ = ABCDE, CD+ = ABCDE, BC+ = ABCDE. Verify lossless-join property via intersection key test at each split.",
        topicTag: "Normalization",
      },
      {
        number: "Q3",
        section: "Section C · Long / Case",
        marks: 20,
        prompt:
          "Test conflict serializability for schedule S: R1(X), W1(X), R2(X), W2(Y), R1(Y), W1(Y) using a precedence graph.",
        modelOutline:
          "Edges from T1 → T2 on X (W1(X) before R2(X)), and T2 → T1 on Y (W2(Y) before R1(Y)). Cycle exists → NOT conflict serializable.",
        topicTag: "Concurrency",
      },
    ],
  },
  {
    id: "pyq-os-2024-bu",
    title: "Operating Systems — Semester IV University Paper",
    subjectCode: "BCA-304",
    subjectName: "Operating Systems",
    university: "Bangalore Univ",
    semester: 4,
    year: 2024,
    session: "May/June",
    examType: "End-Semester",
    durationMinutes: 180,
    maxMarks: 70,
    solvedAvailable: true,
    downloadCount: 1920,
    questions: [
      {
        number: "Q1",
        section: "Section A · Short Answer",
        marks: 6,
        prompt:
          "Explain the five-state process transition diagram and list fields stored in a Process Control Block (PCB).",
        modelOutline:
          "States: New, Ready, Running, Waiting/Blocked, Terminated. PCB stores PID, PC, CPU registers, scheduling priority, memory pointers, open file descriptors.",
        topicTag: "Processes",
      },
      {
        number: "Q2",
        section: "Section B · Analytical",
        marks: 14,
        prompt:
          "Compare FCFS, Preemptive SJF (SRTF), and Round Robin (q = 3ms) scheduling for 4 arriving processes; compute average waiting and turnaround times.",
        modelOutline:
          "Draw Gantt charts for each policy, compute CT, TAT = CT − AT, WT = TAT − BT, and verify SRTF yields minimum average waiting time.",
        topicTag: "CPU Scheduling",
      },
      {
        number: "Q3",
        section: "Section C · Long / Case",
        marks: 15,
        prompt:
          "For reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with 3 frames, compute page faults under FIFO, LRU, and Optimal.",
        modelOutline:
          "Step-by-step frame table: FIFO = 10 faults, LRU = 9 faults, Optimal = 7 faults (numbers verified per standard 3-frame trace).",
        topicTag: "Virtual Memory",
      },
    ],
  },
  {
    id: "pyq-java-2024-ggsipu",
    title: "Object-Oriented Programming with Java — End-Semester Paper",
    subjectCode: "BCA-306",
    subjectName: "Object-Oriented Programming with Java",
    university: "GGSIPU",
    semester: 4,
    year: 2024,
    session: "May/June",
    examType: "End-Semester",
    durationMinutes: 180,
    maxMarks: 75,
    solvedAvailable: true,
    downloadCount: 2150,
    questions: [
      {
        number: "Q1",
        section: "Section A · Short Answer",
        marks: 10,
        prompt:
          "Compare abstract classes and interfaces in Java. When should default methods be preferred over abstract classes?",
        modelOutline:
          "Abstract classes can hold instance state and constructors (single inheritance); interfaces define behavioral contracts supporting multiple implementation.",
        topicTag: "Interfaces",
      },
      {
        number: "Q2",
        section: "Section B · Analytical",
        marks: 15,
        prompt:
          "Explain the Java thread lifecycle and demonstrate producer-consumer synchronization using `wait()` and `notifyAll()`.",
        modelOutline:
          "Cover NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED. Always guard `wait()` inside a `while` loop checking shared buffer condition.",
        topicTag: "Multithreading",
      },
      {
        number: "Q3",
        section: "Section C · Long / Case",
        marks: 15,
        prompt:
          "Write a parameterized JDBC routine using `PreparedStatement` to update student marks inside an explicit transaction with rollback on SQL failure.",
        modelOutline:
          "Disable auto-commit (`conn.setAutoCommit(false)`), bind parameters safely to avoid SQL injection, call `commit()`, and `rollback()` in the catch block.",
        topicTag: "JDBC",
      },
    ],
  },
];

export const WEEKLY_ACTIVITY = [
  { day: "Mon", mcqs: 24, minutes: 48 },
  { day: "Tue", mcqs: 32, minutes: 64 },
  { day: "Wed", mcqs: 18, minutes: 35 },
  { day: "Thu", mcqs: 41, minutes: 78 },
  { day: "Fri", mcqs: 29, minutes: 52 },
  { day: "Sat", mcqs: 46, minutes: 90 },
  { day: "Sun", mcqs: 36, minutes: 68 },
];

export const WEAK_TOPICS = [
  {
    id: "wt-1",
    subjectId: "dbms",
    subjectCode: "BCA-302",
    topic: "BCNF & Lossless Join Decomposition",
    accuracy: 52,
    attempts: 25,
  },
  {
    id: "wt-2",
    subjectId: "operating-systems",
    subjectCode: "BCA-304",
    topic: "Page Replacement & Thrashing",
    accuracy: 58,
    attempts: 19,
  },
  {
    id: "wt-3",
    subjectId: "java-oop",
    subjectCode: "BCA-306",
    topic: "equals() & hashCode() Contract",
    accuracy: 61,
    attempts: 16,
  },
];

export const INITIAL_ERRATA: AdminErrataItem[] = [
  {
    id: "err-102",
    questionId: "q-dbms-1",
    subjectCode: "BCA-302",
    reportedBy: "Ananya Nair (Sem 4, Bangalore Univ)",
    issueType: "Formula Formatting",
    summary: "Render functional dependency arrow consistently in explanation.",
    reportedAt: "Yesterday",
    status: "Open",
  },
  {
    id: "err-103",
    questionId: "q-os-2",
    subjectCode: "BCA-304",
    reportedBy: "Kabir Mehta (Sem 4, IGNOU)",
    issueType: "Key Mismatch",
    summary: "Verified Need[i] <= Work against Silberschatz 10th ed. — confirmed correct.",
    reportedAt: "3 days ago",
    status: "Resolved",
  },
];
