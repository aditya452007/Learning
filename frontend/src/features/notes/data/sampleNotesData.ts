import type { SubjectNotePreview } from '../types/note';

export const SAMPLE_NOTES_DATA: Record<string, SubjectNotePreview> = {
  'cs-303': {
    subjectId: 'cs-303',
    subjectCode: 'CS-303',
    subjectTitle: 'Data Structures',
    semester: 'Sem 3',
    totalUnits: 5,
    freeUnitNumber: 1,
    telegramUrl: 'https://t.me/mahigoyal0610',
    pages: [
      {
        pageNumber: 1,
        unitTitle: 'UNIT 1: Linear Data Structures & Analysis',
        topicTitle: 'Topic 1: Asymptotic Notations & Stacks',
        handwrittenContent: {
          heading: '1. Definition & Asymptotic Bounds (Big-O, Ω, Θ)',
          bulletPoints: [
            'Algorithm efficiency measured in Time Complexity T(n) & Space Complexity S(n).',
            'Big-O Notation: Upper bound O(g(n)) ➔ Worst-case scenario. 0 ≤ f(n) ≤ c·g(n) for n ≥ n₀.',
            'Big-Omega (Ω): Lower bound ➔ Best-case performance.',
            'Theta (Θ): Tight bound ➔ Exact growth rate.',
          ],
          highlightText: '★ High Frequency RGPV Question (7 Marks in Dec 2023 & June 2022 Exam)',
          diagram: {
            title: 'Stack ADT (LIFO - Last In First Out)',
            type: 'stack-queue',
            caption: 'PUSH operation inserts item at TOP. POP removes element from TOP.',
          },
          examTip: 'RGPV Tip: Always write algorithm steps along with C code snippets to score maximum marks in 7-marker questions.',
        },
      },
      {
        pageNumber: 2,
        unitTitle: 'UNIT 1: Linear Data Structures & Analysis',
        topicTitle: 'Topic 2: Solved PYQs — Infix to Postfix Conversion',
        handwrittenContent: {
          heading: '2. Solved RGPV PYQ: Convert (A + B) * (C - D) to Postfix',
          bulletPoints: [
            'Step 1: Scan expression left to right token by token.',
            'Step 2: Operand "A" & "B" pushed to Output string directly.',
            'Step 3: Operators "+" & "*" pushed onto Stack based on precedence rules.',
            'Step 4: Pop remaining operators when closing bracket ")" is encountered.',
          ],
          highlightText: 'Final Postfix Result: AB+CD-*',
          diagram: {
            title: 'Operator Precedence Hierarchy',
            type: 'formula',
            caption: '1. Parentheses ()  ➔  2. Power ^  ➔  3. Multi/Div *, /  ➔  4. Add/Sub +, -',
          },
          pyqQuestion: 'Q [RGPV June 2023]: Write an algorithm for Infix to Postfix evaluation using Stack with an example.',
          pyqAnswer: 'Solution: Initialize empty stack. Loop through input string. If operand, output it. If operator, check top of stack precedence...',
        },
      },
    ],
  },
  'cs-404': {
    subjectId: 'cs-404',
    subjectCode: 'CS-404',
    subjectTitle: 'Database Management Systems',
    semester: 'Sem 4',
    totalUnits: 5,
    freeUnitNumber: 1,
    telegramUrl: 'https://t.me/mahigoyal0610',
    pages: [
      {
        pageNumber: 1,
        unitTitle: 'UNIT 1: DBMS Architecture & ER Modeling',
        topicTitle: 'Topic 1: 3-Schema Architecture & ER Diagrams',
        handwrittenContent: {
          heading: '1. Database Architecture (External, Conceptual, Internal)',
          bulletPoints: [
            'Physical Level: Describes HOW data is actually stored on disk (B-Trees, Data files).',
            'Conceptual Level: Describes WHAT data is stored & relationships between tables.',
            'External Level: Custom user views tailored for specific roles/applications.',
            'Data Independence: Physical Data Independence vs Logical Data Independence.',
          ],
          highlightText: '★ Key Concept: 3-Schema Architecture insulates user applications from storage changes.',
          diagram: {
            title: 'Entity-Relationship (ER) Diagram Anatomy',
            type: 'er-diagram',
            caption: 'Rectangle = Entity, Ellipse = Attribute, Diamond = Relationship, Double Ellipse = Multivalued.',
          },
          examTip: 'RGPV Tip: Draw neat ER diagrams using pencil and label Weak Entity Sets with double rectangles.',
        },
      },
      {
        pageNumber: 2,
        unitTitle: 'UNIT 1: DBMS Architecture & ER Modeling',
        topicTitle: 'Topic 2: Solved PYQs — Relational Algebra & ER to Schema',
        handwrittenContent: {
          heading: '2. Relational Algebra Operations (Selection σ, Projection π)',
          bulletPoints: [
            'σ (Selection): Selects tuples that satisfy a given predicate. Syntax: σ_condition(R).',
            'π (Projection): Selects specified columns and removes duplicate rows.',
            'Natural Join (⋈): Combines tuples from two relations based on matching common attributes.',
          ],
          highlightText: '★ RGPV Repeat Query: Difference between DBMS and File System (7 Marks)',
          diagram: {
            title: 'Relational Join Syntax',
            type: 'formula',
            caption: 'Result Schema = R ⋈ S ➔ Filters tuples matching R.DeptID = S.DeptID',
          },
          pyqQuestion: 'Q [RGPV Dec 2022]: Compare DBMS vs File Processing System with 5 major advantages.',
          pyqAnswer: '1. Reduction in Data Redundancy 2. Concurrent Access Control 3. Data Integrity & Security 4. Crash Recovery (ACID properties).',
        },
      },
    ],
  },
  'cs-403': {
    subjectId: 'cs-403',
    subjectCode: 'CS-403',
    subjectTitle: 'Operating Systems',
    semester: 'Sem 4',
    totalUnits: 5,
    freeUnitNumber: 1,
    telegramUrl: 'https://t.me/mahigoyal0610',
    pages: [
      {
        pageNumber: 1,
        unitTitle: 'UNIT 1: OS Overview & Process Management',
        topicTitle: 'Topic 1: Process States & System Calls',
        handwrittenContent: {
          heading: '1. Process Concept & Process Control Block (PCB)',
          bulletPoints: [
            'Process is a program under execution. Contained in memory with Stack, Heap, Data, Text.',
            'PCB stores: Process ID (PID), Program Counter (PC), CPU Registers, State, I/O Status.',
            'Context Switching: Saving state of old process & loading state of new process by CPU Scheduler.',
          ],
          highlightText: '★ 5-State Process Model (New, Ready, Running, Waiting, Terminated)',
          diagram: {
            title: 'Process State Transition Diagram',
            type: 'process-state',
            caption: 'Admitted ➔ Ready ➔ Scheduler Dispatch ➔ Running ➔ I/O Wait / Exit',
          },
          examTip: 'RGPV Tip: Draw state diagram with clear arrows showing I/O completion and interrupt signals.',
        },
      },
      {
        pageNumber: 2,
        unitTitle: 'UNIT 1: OS Overview & Process Management',
        topicTitle: 'Topic 2: CPU Scheduling Algorithms (FCFS, SJF, RR)',
        handwrittenContent: {
          heading: '2. Solved Numerical: Round Robin (Time Quantum = 2ms)',
          bulletPoints: [
            'Given Processes: P1 (Burst=5), P2 (Burst=3), P3 (Burst=1). Arrival Time = 0.',
            'Gantt Chart: [P1: 0-2] -> [P2: 2-4] -> [P3: 4-5] -> [P1: 5-7] -> [P2: 7-8] -> [P1: 8-9].',
            'Average Waiting Time (AWT) Calculation: Sum of wait times / Total processes.',
          ],
          highlightText: 'Calculated AWT = 3.67 ms | Average Turnaround Time (TAT) = 6.67 ms',
          diagram: {
            title: 'Scheduling Criteria Formulas',
            type: 'formula',
            caption: 'Turnaround Time (TAT) = Completion Time - Arrival Time | Wait Time (WT) = TAT - Burst Time',
          },
          pyqQuestion: 'Q [RGPV Nov 2023]: Explain preemptive SJF (SRTF) scheduling with a Gantt Chart example.',
          pyqAnswer: 'Shortest Remaining Time First preempts current process whenever a process with shorter remaining burst arrives...',
        },
      },
    ],
  },
  'bt-104': {
    subjectId: 'bt-104',
    subjectCode: 'BT-104',
    subjectTitle: 'Basic Computer Engineering',
    semester: 'Sem 1',
    totalUnits: 5,
    freeUnitNumber: 1,
    telegramUrl: 'https://t.me/mahigoyal0610',
    pages: [
      {
        pageNumber: 1,
        unitTitle: 'UNIT 1: Computer Fundamentals & C Basics',
        topicTitle: 'Topic 1: Von Neumann Architecture & Storage Hierarchy',
        handwrittenContent: {
          heading: '1. Computer Block Diagram & Memory Hierarchy',
          bulletPoints: [
            'Von Neumann Architecture: CPU (ALU + Control Unit), Memory Unit, Input/Output Devices.',
            'Memory Hierarchy: Registers -> Cache Memory (L1/L2) -> Main Memory (RAM) -> Secondary Disk.',
            'RAM vs ROM: Volatile temporary storage vs Non-volatile permanent boot firmware (BIOS).',
          ],
          highlightText: '★ High Yield: Cache Memory hit ratio & memory access time equation.',
          diagram: {
            title: 'Computer Block Diagram',
            type: 'tree',
            caption: 'Control Unit fetches instructions ➔ ALU executes mathematical/logical operations ➔ RAM stores active data.',
          },
          examTip: 'RGPV Tip: Write difference tables with minimum 5 points to secure full 7 marks.',
        },
      },
      {
        pageNumber: 2,
        unitTitle: 'UNIT 1: Computer Fundamentals & C Basics',
        topicTitle: 'Topic 2: C Programming Essentials & Flowcharts',
        handwrittenContent: {
          heading: '2. C Language Constructs & Data Types',
          bulletPoints: [
            'Data types: primitive (int, float, char, double) & derived (arrays, pointers, structures).',
            'Control Statements: if-else, switch-case, for loop, while loop, do-while loop.',
            'Operators: Arithmetic, Relational, Logical, Bitwise, Assignment, Ternary (?:).',
          ],
          highlightText: '★ Frequently Asked: Write a C program to check Prime Number (RGPV 2022/2023)',
          diagram: {
            title: 'Algorithm Flowchart Symbols',
            type: 'formula',
            caption: 'Oval = Start/End, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision.',
          },
          pyqQuestion: 'Q [RGPV Dec 2023]: Draw flowchart & write a C program to find the largest of three numbers.',
          pyqAnswer: 'Use nested if-else or ternary operator: max = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);',
        },
      },
    ],
  },
};

// Fallback preview note generator for subjects without explicitly typed mock data
export function getSubjectNotePreview(subjectId: string, subjectCode: string, subjectTitle: string, semester: string): SubjectNotePreview {
  if (SAMPLE_NOTES_DATA[subjectId]) {
    return SAMPLE_NOTES_DATA[subjectId];
  }

  return {
    subjectId,
    subjectCode,
    subjectTitle,
    semester,
    totalUnits: 5,
    freeUnitNumber: 1,
    telegramUrl: 'https://t.me/mahigoyal0610',
    pages: [
      {
        pageNumber: 1,
        unitTitle: `UNIT 1: Fundamentals of ${subjectTitle}`,
        topicTitle: `Topic 1: Core Concepts & Architectures (${subjectCode})`,
        handwrittenContent: {
          heading: `1. Key Theoretical Principles of ${subjectTitle}`,
          bulletPoints: [
            `Comprehensive handwritten notes curated strictly per RGPV ${semester} syllabus.`,
            'Fundamental definitions, mathematical formulas, and block diagrams.',
            'Unit-wise breakdown covering exam-oriented questions and 7-marker themes.',
            'Highlighted key terms and memory tricks for quick revision.',
          ],
          highlightText: `★ FREE Unit 1 Preview for ${subjectCode} — Download Full PDF or get on Telegram`,
          diagram: {
            title: `${subjectCode} Concept Map`,
            type: 'tree',
            caption: 'Structured diagram showing core modules and relationships.',
          },
          examTip: 'RGPV Tip: Always organize long answers into structured headings and bullet points.',
        },
      },
      {
        pageNumber: 2,
        unitTitle: `UNIT 1: Fundamentals of ${subjectTitle}`,
        topicTitle: 'Topic 2: Solved Previous Year Exam Questions (PYQs)',
        handwrittenContent: {
          heading: `2. Solved 7-Marker PYQ for ${subjectTitle}`,
          bulletPoints: [
            'Step-by-step solved questions from last 5 years of RGPV main examinations.',
            'Clear step-wise derivation and numerical solution protocol.',
            'Annotated with tips from RGPV top rankers.',
          ],
          highlightText: 'Complete Units 1 to 5 available on Telegram @mahigoyal0610',
          diagram: {
            title: 'Formula & Key Theorem Reference',
            type: 'formula',
            caption: 'Quick summary table of essential formulas for Unit 1.',
          },
          pyqQuestion: `Q [RGPV Latest Exam]: Explain core working principles of ${subjectTitle} with an example.`,
          pyqAnswer: 'Detailed step-by-step solution provided in the complete 5-unit note bundle...',
        },
      },
    ],
  };
}
