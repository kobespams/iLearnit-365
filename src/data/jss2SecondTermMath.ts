import { Assignment, CBTExamConfig, CBTQuestion, JSSLessonTopic, WeeklyLessonBreakdown } from '../types';

export type JSS2LabKind =
  | 'algebra_balance'
  | 'simple_equations'
  | 'number_line'
  | 'word_inequality'
  | 'cartesian_graph'
  | 'real_life_graph'
  | 'plane_shapes'
  | 'scale_drawing'
  | 'quant_aptitude'
  | 'revision_checklist';

export interface JSS2NoteSection {
  id: string;
  partLabel: string;
  heading: string;
  content: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  workedExamples?: {
    title: string;
    problem: string;
    steps: string[];
    finalAnswer: string;
  }[];
}

export interface JSS2PresentationSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  speakerScript: string;
  keyPoints: string[];
  formulaHighlight?: string;
  workedStepDemo?: {
    prompt: string;
    steps: string[];
    answer: string;
  };
  useInteractiveLab?: boolean;
}

export interface JSS2PracticeQA {
  number: number;
  question: string;
  answer: string;
  quickOptions?: [string, string, string, string];
  correctIndex?: number;
}

export interface JSS2SecondTermWeek {
  weekNumber: number;
  topic: string;
  shortTitle: string;
  statusLabel: string;
  learningObjective: string;
  interactiveLab: JSS2LabKind;
  interactiveLabTitle: string;
  keyFormulas: string[];
  sections: JSS2NoteSection[];
  presentationSlides: JSS2PresentationSlide[];
  classwork: {
    id: string;
    title: string;
    durationMinutes: number;
    instructions: string;
    tasks: string[];
  };
  assignment: {
    id: string;
    title: string;
    dueLabel: string;
    maxScore: number;
    instructions: string;
    prompts: string[];
  };
  practiceQuestions: JSS2PracticeQA[];
}

export interface JSS2TermScheduleEntry {
  week: number;
  topic: string;
  type: 'instructional' | 'exam' | 'break' | 'closing';
  note: string;
}

export const JSS2_SECOND_TERM_SOURCE_PATH =
  '/assets/aistudio/JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md';

export const JSS2_SECOND_TERM_SCHEDULE_OVERVIEW: JSS2TermScheduleEntry[] = [
  { week: 1, topic: "Review of First Term's Work", type: 'instructional', note: 'Algebraic expressions, quadratic equations & home/office transactions' },
  { week: 2, topic: 'Simple Equations', type: 'instructional', note: 'Expressions vs equations, balance method & word problems' },
  { week: 3, topic: 'Linear Inequalities I', type: 'instructional', note: 'Inequality symbols, number line circles & negative sign reversal' },
  { week: 4, topic: 'Linear Inequalities II', type: 'instructional', note: 'Translating word problems & contextual integer interpretation' },
  { week: 5, topic: 'Midterm Examination', type: 'exam', note: 'Midterm assessment covering Weeks 1–4 (no new teaching content)' },
  { week: 6, topic: 'Graphs I', type: 'instructional', note: 'Cartesian plane, four quadrants, plotting linear equations & intercepts' },
  { week: 7, topic: 'Midterm Break', type: 'break', note: 'Midterm holiday break (no new teaching content)' },
  { week: 8, topic: 'Graphs II', type: 'instructional', note: 'Real-life linear graphs, reading/reverse-reading & breakeven comparisons' },
  { week: 9, topic: 'Plane Figures and Shapes', type: 'instructional', note: 'Square, rectangle, parallelogram, rhombus & kite properties, perimeter & area' },
  { week: 10, topic: 'Scale Drawing of Length and Distances', type: 'instructional', note: 'Map ratios (1:50,000), word scales & metric conversions' },
  { week: 11, topic: 'Quantitative Aptitude', type: 'instructional', note: 'Fencing, floor tiling, plan reading, patterns, ratios & speed' },
  { week: 12, topic: 'Revision and Examination', type: 'instructional', note: '10-item revision checklist & Second Term Mixed Revision Exam' },
  { week: 13, topic: 'Closing', type: 'closing', note: 'End of Second Term closing & report compilation' },
];

export const JSS2_SECOND_TERM_WEEKS: JSS2SecondTermWeek[] = [
  {
    weekNumber: 1,
    topic: "Review of First Term's Work",
    shortTitle: 'Algebra, Quadratics & Transactions',
    statusLabel: 'Week 1 • Review & Foundations',
    learningObjective:
      'Simplify algebraic expressions, expand and factorise expressions, solve quadratic equations by factorisation and the quadratic formula, and compute profit, loss, and discount.',
    interactiveLab: 'algebra_balance',
    interactiveLabTitle: 'Interactive Quadratic & Profit/Discount Explorer',
    keyFormulas: [
      'ax² + bx + c = 0 (a ≠ 0)',
      'Quadratic Formula: x = (−b ± √(b² − 4ac)) / 2a',
      'Profit = SP − CP (when SP > CP); Loss = CP − SP (when CP > SP)',
      '% Profit = (Profit ÷ CP) × 100%',
      '% Discount = (Discount ÷ Marked Price) × 100%',
    ],
    sections: [
      {
        id: 'w1-part-a',
        partLabel: 'Part A',
        heading: 'Algebraic Expressions (Simplifying, Expanding & Factorising)',
        content: [
          'An algebraic expression combines numbers and letters (variables) without an equals sign. Each part separated by + or − is a term. Terms with the same letter raised to the same power are like terms and can be added or subtracted.',
        ],
        bullets: [
          'Simplifying: 3x + 2y − x + 5y = (3x − x) + (2y + 5y) = 2x + 7y',
          'Single bracket: 3(2a − 5) = 6a − 15',
          'Double brackets: (x + 3)(x − 4) = x² − 4x + 3x − 12 = x² − x − 12',
          'Factorising (reverse of expanding): x² + 7x + 12 = (x + 3)(x + 4)',
        ],
      },
      {
        id: 'w1-part-b',
        partLabel: 'Part B',
        heading: 'Quadratic Equations (Factorisation & Formula)',
        content: [
          'A quadratic equation has the form ax² + bx + c = 0, where a ≠ 0. Solve it either by factorising into two linear brackets or applying the quadratic formula x = (−b ± √(b² − 4ac)) / 2a.',
        ],
        workedExamples: [
          {
            title: 'Method 1: Factorisation',
            problem: 'Solve x² − 5x + 6 = 0.',
            steps: [
              'Find two numbers multiplying to +6 and adding to −5: (−2) and (−3).',
              'Factorise: (x − 2)(x − 3) = 0',
              'Set each bracket to 0: x − 2 = 0 or x − 3 = 0',
            ],
            finalAnswer: 'x = 2 or x = 3',
          },
          {
            title: 'Method 2: Quadratic Formula',
            problem: 'Solve 2x² + 3x − 2 = 0, where a = 2, b = 3, c = −2.',
            steps: [
              'Substitute into x = (−b ± √(b² − 4ac)) / 2a',
              'x = (−3 ± √(9 + 16)) / 4 = (−3 ± 5) / 4',
              'Positive root: 2/4 = ½; Negative root: −8/4 = −2',
            ],
            finalAnswer: 'x = ½ or x = −2',
          },
        ],
      },
      {
        id: 'w1-part-c',
        partLabel: 'Part C',
        heading: 'Transactions at Home and Offices',
        content: [
          'Cost price (CP) is what a trader paid; Selling price (SP) is what it sold for. Profit = SP − CP when SP > CP; Loss = CP − SP when CP > SP.',
        ],
        bullets: [
          'Percentage profit = (Profit ÷ CP) × 100%',
          'Discount = Marked price − Selling price; Percentage discount = (Discount ÷ Marked price) × 100%',
        ],
        workedExamples: [
          {
            title: 'Market Transaction Worked Example',
            problem: 'A trader buys a bag of rice for ₦18,000 and sells it for ₦21,600.',
            steps: [
              'Profit = ₦21,600 − ₦18,000 = ₦3,600',
              'Percentage profit = (3,600 ÷ 18,000) × 100%',
            ],
            finalAnswer: '20% profit',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: "Week 1: Review of First Term's Work",
        subtitle: 'Algebraic Expressions, Quadratics & Home/Office Transactions',
        speakerScript:
          'Welcome to Week 1 of JSS2 Second Term Mathematics! Today we sharpen three pillar skills from First Term: simplifying and factorising algebra, solving quadratic equations cleanly, and calculating profit, loss, and discount in real Nigerian transactions.',
        keyPoints: [
          'Expressions have NO equals sign; collect like terms carefully.',
          'Quadratic form: ax² + bx + c = 0 (a ≠ 0).',
          'Commercial formulas: Profit = SP − CP, % Discount = (Discount ÷ Marked Price) × 100%.',
        ],
        formulaHighlight: 'x = (−b ± √(b² − 4ac)) / 2a',
      },
      {
        slideNumber: 2,
        title: 'From Expanding to Factorising Quadratics',
        subtitle: 'Reversing Double Brackets',
        speakerScript:
          'When expanding (x + 3)(x − 4), multiply every term in the first bracket by every term in the second. To factorise x² + 7x + 12, search for two integers whose product is +12 and whose sum is +7: 3 and 4.',
        keyPoints: [
          'Expand: (x + 3)(x − 4) = x² − x − 12',
          'Factorise: x² + 7x + 12 = (x + 3)(x + 4)',
          'Use the Quadratic Formula whenever middle-term splitting is not obvious.',
        ],
        workedStepDemo: {
          prompt: 'Solve 2x² + 3x − 2 = 0',
          steps: ['a = 2, b = 3, c = −2', 'Discriminant = 3² − 4(2)(−2) = 9 + 16 = 25', 'x = (−3 ± 5) / 4'],
          answer: 'x = ½ or x = −2',
        },
        useInteractiveLab: true,
      },
      {
        slideNumber: 3,
        title: 'Commercial Arithmetic in Daily Markets',
        subtitle: 'Profit, Loss & Shop Discounts',
        speakerScript:
          'Whether calculating profit on 25 bars of soap or a 10% shirt discount, always check which price is the denominator: CP for profit percentage, and Marked Price for discount percentage.',
        keyPoints: [
          'Profit % divides by Cost Price (CP).',
          'Discount % divides by Marked Price.',
          'Never confuse total selling revenue with net profit!',
        ],
        workedStepDemo: {
          prompt: 'Bag of rice bought at ₦18,000, sold at ₦21,600.',
          steps: ['Profit = 21,600 − 18,000 = ₦3,600', '% Profit = (3,600 ÷ 18,000) × 100'],
          answer: '20%',
        },
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w1',
      title: 'Week 1 Classwork: Algebra & Market Profit Check',
      durationMinutes: 15,
      instructions: 'Complete these four rapid classwork items before submitting your notebook check.',
      tasks: [
        'Simplify 5a + 3b − 2a + 4b and expand 2(3p − 4q).',
        'Factorise x² + 7x + 12 completely.',
        'Solve x² − 7x + 12 = 0.',
        'A shirt marked ₦5,000 has a 10% discount. Find the selling price.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w1',
      title: 'Week 1 Assignment: Quadratics & Commercial Transactions',
      dueLabel: 'Friday, Week 1',
      maxScore: 20,
      instructions: 'Show full factorisation steps, quadratic formula substitution, and naira calculations.',
      prompts: [
        'Solve 2x² + 3x − 2 = 0 using the quadratic formula.',
        'Solve 2x² − 8 = 0.',
        'A woman bought 25 pieces of soap at ₦450 each and sold them all at ₦520 each. Find her total profit.',
        'Expand (y + 6)(y − 2) and simplify 4x² + 3x − x² + 7x.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Simplify 5a + 3b − 2a + 4b.',
        answer: '3a + 7b',
        quickOptions: ['3a + 7b', '7a + 7b', '3a − b', '7a − b'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Simplify 4x² + 3x − x² + 7x.',
        answer: '3x² + 10x',
        quickOptions: ['3x² + 10x', '5x² + 10x', '3x² + 4x', '4x² + 10x'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Expand 2(3p − 4q).',
        answer: '6p − 8q',
        quickOptions: ['6p − 8q', '6p − 4q', '5p − 6q', '6p + 8q'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Expand (y + 6)(y − 2).',
        answer: 'y² + 4y − 12',
        quickOptions: ['y² + 4y − 12', 'y² − 4y − 12', 'y² + 8y − 12', 'y² + 4y + 12'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Factorise x² + 7x + 12.',
        answer: '(x + 3)(x + 4)',
        quickOptions: ['(x + 3)(x + 4)', '(x + 2)(x + 6)', '(x − 3)(x − 4)', '(x + 1)(x + 12)'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Solve x² − 7x + 12 = 0.',
        answer: 'x = 3 or x = 4',
        quickOptions: ['x = 3 or x = 4', 'x = −3 or x = −4', 'x = 2 or x = 6', 'x = 3 or x = −4'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'Solve 2x² − 8 = 0.',
        answer: 'x = 2 or x = −2',
        quickOptions: ['x = 2 or x = −2', 'x = 4 or x = −4', 'x = 2 only', 'x = 8 or x = −2'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'Solve 2x² + 3x − 2 = 0 using the quadratic formula.',
        answer: 'x = ½ or x = −2',
        quickOptions: ['x = ½ or x = −2', 'x = −½ or x = 2', 'x = 1 or x = −4', 'x = ½ or x = 2'],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'A woman bought 25 pieces of soap at ₦450 each and sold them all at ₦520 each. Find her total profit.',
        answer: 'Cost = 25 × 450 = ₦11,250. Selling price = 25 × 520 = ₦13,000. Profit = ₦1,750',
        quickOptions: ['₦1,750', '₦1,250', '₦2,000', '₦700'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'A shirt is marked ₦5,000. The shop gives a 10% discount. Find the selling price.',
        answer: 'Discount = 10% of 5,000 = ₦500. Selling price = ₦4,500',
        quickOptions: ['₦4,500', '₦4,000', '₦500', '₦5,500'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 2,
    topic: 'Simple Equations',
    shortTitle: 'Balance Method & Word Problems',
    statusLabel: 'Week 2 • Simple Equations',
    learningObjective:
      'Distinguish between algebraic expressions and equations, solve simple linear equations using the balance method, and model everyday word problems into solvable equations.',
    interactiveLab: 'simple_equations',
    interactiveLabTitle: 'Interactive Balance Scale Equation Solver',
    keyFormulas: [
      'Expression: NO equals sign (e.g., 4x + 7)',
      'Equation: HAS equals sign (e.g., 4x + 7 = 23)',
      'Balance Rule: Do the exact same operation to both Left & Right sides',
      'Word Problem Workflow: Define letter → Write equation → Solve → Check in sentence',
    ],
    sections: [
      {
        id: 'w2-part-a',
        partLabel: 'Part A',
        heading: 'Expressions vs Equations',
        content: [
          'An expression has no equals sign (Example: 4x + 7). An equation has an equals sign and states that two quantities are equal (Example: 4x + 7 = 23). Solving an equation means finding the value of the unknown that makes the statement true.',
        ],
      },
      {
        id: 'w2-part-b',
        partLabel: 'Part B',
        heading: 'Solving Simple Equations (The Balance Method)',
        content: [
          'Use the balance method: whatever you do to one side, you must do to the other. To isolate the unknown, undo the operations in reverse order.',
        ],
        workedExamples: [
          {
            title: 'Two-Step Equation',
            problem: 'Solve 3x + 5 = 20',
            steps: ['Subtract 5 from both sides: 3x = 15', 'Divide both sides by 3: x = 15 ÷ 3'],
            finalAnswer: 'x = 5',
          },
          {
            title: 'Brackets & Unknowns on Both Sides',
            problem: 'Solve 5(x − 2) = 3x + 4',
            steps: ['Expand brackets: 5x − 10 = 3x + 4', 'Subtract 3x and add 10 to both sides: 2x = 14', 'Divide by 2'],
            finalAnswer: 'x = 7',
          },
          {
            title: 'Fractional Simple Equation',
            problem: 'Solve (x ÷ 3) + 4 = 9',
            steps: ['Subtract 4 from both sides: x ÷ 3 = 5', 'Multiply both sides by 3'],
            finalAnswer: 'x = 15',
          },
        ],
      },
      {
        id: 'w2-part-c',
        partLabel: 'Part C',
        heading: 'Solving Word Problems Leading to Simple Equations',
        content: [
          'Steps: (1) Let the unknown be a letter. (2) Write an equation from the information. (3) Solve. (4) Check and answer the question in a sentence.',
        ],
        workedExamples: [
          {
            title: "Ada & Brother's Ages",
            problem: "Ada is three times as old as her brother. Their ages add up to 24. Find Ada's age.",
            steps: [
              "Let brother's age = x; Ada's age = 3x.",
              'x + 3x = 24 → 4x = 24 → x = 6.',
              "Ada's age = 3 × 6 = 18.",
            ],
            finalAnswer: 'Ada is 18 years old',
          },
          {
            title: 'Stationery Shopping Equation',
            problem: 'Chidi paid ₦2,000 for three pens and a ruler. The ruler cost ₦500. Find the cost of one pen.',
            steps: ['Let one pen cost p: 3p + 500 = 2,000', '3p = 1,500 → p = 1,500 ÷ 3'],
            finalAnswer: '₦500 per pen',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 2: Simple Equations',
        subtitle: 'Expressions vs Equations & The Balance Scale Principle',
        speakerScript:
          'An equation is like a weighing scale balanced in the middle. If you remove 5 from the left pan, you must remove 5 from the right pan so the scale remains level!',
        keyPoints: [
          '5x − 3 is an expression (no equals sign).',
          '5x − 3 = 12 is an equation (two equal sides).',
          'Always undo addition/subtraction before multiplication/division.',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Equations with Brackets & Fractions',
        subtitle: 'Clear Brackets First, Then Collect Like Terms',
        speakerScript:
          'For 5(x − 2) = 3x + 4, expand 5(x − 2) first to get 5x − 10. Move variable terms to one side and constants to the other: 2x = 14, giving x = 7.',
        keyPoints: [
          '5(x − 2) = 3x + 4 → 5x − 10 = 3x + 4 → 2x = 14 → x = 7.',
          '(x ÷ 3) + 4 = 9 → x ÷ 3 = 5 → x = 15.',
          'Verify every answer by substituting back into the original equation.',
        ],
      },
      {
        slideNumber: 3,
        title: 'Word Problems in 4 Clean Steps',
        subtitle: 'From Sentences to Unknowns',
        speakerScript:
          'Read the word problem slowly: identify what is unknown, name it with a letter like w or n, write the exact mathematical statement, solve, and check that your answer makes real-world sense.',
        keyPoints: [
          'Perimeter of a rectangle = 2(length + width).',
          'Sum of ages: define the younger person as x.',
          'Cost problems: (quantity × unit price) + fixed item = total paid.',
        ],
        workedStepDemo: {
          prompt: 'Rectangle length = width + 4 cm, perimeter = 36 cm. Find width.',
          steps: ['2(w + w + 4) = 36', '4w + 8 = 36 → 4w = 28', 'w = 28 ÷ 4'],
          answer: 'w = 7 cm',
        },
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w2',
      title: 'Week 2 Classwork: Balance Method & Stationery Word Problem',
      durationMinutes: 15,
      instructions: 'Identify equations and solve using the balance method.',
      tasks: [
        'State which is an equation: 5x − 3, or 5x − 3 = 12.',
        'Solve 4x + 9 = 33 and 7y − 5 = 2y + 15.',
        'Solve 3(n + 4) = 27.',
        'Mrs. Okon bought 6 identical notebooks for ₦1,500. Find the cost of one notebook.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w2',
      title: 'Week 2 Assignment: Equations & Word Problem Translation',
      dueLabel: 'Friday, Week 2',
      maxScore: 20,
      instructions: 'Define every unknown letter clearly before setting up your equation.',
      prompts: [
        'Solve (k/5) − 2 = 6.',
        'Three times a number, increased by 7, equals 25. Find the number.',
        'Tunde is 5 years older than his sister. The sum of their ages is 37. Find their ages.',
        'A rectangle has a length that is 4 cm more than its width. Its perimeter is 36 cm. Find the width.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Which of these is an equation: 5x − 3, or 5x − 3 = 12?',
        answer: '5x − 3 = 12 is the equation (5x − 3 is an expression).',
        quickOptions: ['5x − 3 = 12', '5x − 3', 'Both are equations', 'Neither is an equation'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Solve 4x + 9 = 33.',
        answer: 'x = 6',
        quickOptions: ['x = 6', 'x = 8', 'x = 5', 'x = 10.5'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Solve 7y − 5 = 2y + 15.',
        answer: '5y = 20, so y = 4',
        quickOptions: ['y = 4', 'y = 2', 'y = 5', 'y = 10'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Solve 3(n + 4) = 27.',
        answer: 'n + 4 = 9, so n = 5',
        quickOptions: ['n = 5', 'n = 9', 'n = 7', 'n = 11'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Solve (k/5) − 2 = 6.',
        answer: 'k/5 = 8, so k = 40',
        quickOptions: ['k = 40', 'k = 20', 'k = 30', 'k = 1.6'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Three times a number, increased by 7, equals 25. Find the number.',
        answer: '3n + 7 = 25, 3n = 18, n = 6',
        quickOptions: ['6', '9', '8', '5'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A number is decreased by 9 and the result is 4. Find the number.',
        answer: 'n − 9 = 4, n = 13',
        quickOptions: ['13', '5', '12', '36'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'Tunde is 5 years older than his sister. The sum of their ages is 37. Find their ages.',
        answer: 'Sister is 16, Tunde is 21.',
        quickOptions: ['Sister is 16, Tunde is 21', 'Sister is 15, Tunde is 20', 'Sister is 18, Tunde is 19', 'Sister is 14, Tunde is 23'],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'Mrs. Okon bought 6 identical notebooks and paid ₦1,500 in total. Find the cost of one notebook.',
        answer: '6c = 1,500, c = ₦250',
        quickOptions: ['₦250', '₦300', '₦200', '₦150'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'A rectangle has a length that is 4 cm more than its width. Its perimeter is 36 cm. Find the width.',
        answer: '2(w + w + 4) = 36 → 4w + 8 = 36 → w = 7 cm',
        quickOptions: ['7 cm', '11 cm', '9 cm', '8 cm'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 3,
    topic: 'Linear Inequalities I',
    shortTitle: 'Symbols, Number Line & Sign Reversal',
    statusLabel: 'Week 3 • Linear Inequalities I',
    learningObjective:
      'Define linear inequalities, apply inequality symbols (<, >, ≤, ≥), plot open/closed circles on a number line, and reverse the inequality sign when multiplying or dividing by a negative number.',
    interactiveLab: 'number_line',
    interactiveLabTitle: 'Interactive Number Line & Open/Closed Circle Plotter',
    keyFormulas: [
      '< strictly less than (Open circle ○, shade left)',
      '> strictly greater than (Open circle ○, shade right)',
      '≤ at most / less than or equal to (Closed circle ●, shade left)',
      '≥ at least / greater than or equal to (Closed circle ●, shade right)',
      'CRITICAL RULE: Multiplying or dividing by a NEGATIVE number REVERSES the inequality sign!',
    ],
    sections: [
      {
        id: 'w3-part-a',
        partLabel: 'Part A',
        heading: 'Inequality Symbols & Linear Inequalities',
        content: [
          'A linear inequality is a statement that one linear expression is less than or greater than another, such as 2x + 1 < 9.',
        ],
        table: {
          headers: ['Symbol', 'Meaning', 'Read as'],
          rows: [
            ['<', 'less than', 'strictly less than'],
            ['>', 'greater than', 'strictly greater than'],
            ['≤', 'less than or equal to', 'at most'],
            ['≥', 'greater than or equal to', 'at least'],
          ],
        },
      },
      {
        id: 'w3-part-b',
        partLabel: 'Part B',
        heading: 'Number Line Representation',
        content: [
          'Use an open circle (○) for < or > (the boundary value is NOT included). Use a closed circle (●) for ≤ or ≥ (the boundary value IS included). Shade in the direction of the solution.',
        ],
        bullets: ['Example: x > 2 is drawn with an open circle ○ at 2, shaded to the right.'],
      },
      {
        id: 'w3-part-c',
        partLabel: 'Part C',
        heading: 'Basic Properties & Negative Sign Reversal',
        content: [
          '1. Adding or subtracting the same number on both sides does NOT change the inequality sign. 2. Multiplying or dividing both sides by a positive number does NOT change the sign. 3. Multiplying or dividing both sides by a negative number REVERSES the sign.',
        ],
        workedExamples: [
          {
            title: 'Standard Inequality',
            problem: 'Solve x + 3 > 7 and 2x ≤ 10',
            steps: ['Subtract 3: x > 4', 'Divide by +2 (sign stays): x ≤ 5'],
            finalAnswer: 'x > 4; x ≤ 5',
          },
          {
            title: 'Dividing by a Negative Number',
            problem: 'Solve −3x > 9',
            steps: ['Divide both sides by −3', 'Reverse > to < because we divided by a negative number'],
            finalAnswer: 'x < −3',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 3: Linear Inequalities I',
        subtitle: 'Comparing Ranges with <, >, ≤, and ≥',
        speakerScript:
          'Unlike simple equations that give one fixed answer, linear inequalities describe an entire range of numbers! Knowing when to use an open circle versus a closed circle is essential.',
        keyPoints: [
          '○ Open circle (<, >): boundary number is NOT part of the answer.',
          '● Closed circle (≤, ≥): boundary number IS included.',
          'Integers in −2 < x ≤ 3 are: −1, 0, 1, 2, 3.',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'The Golden Rule of Negative Division',
        subtitle: 'Why Does the Inequality Sign Flip?',
        speakerScript:
          'Think about 3 and 1: clearly 3 > 1. Now multiply both by −1: −3 is to the LEFT of −1 on the number line, so −3 < −1! Dividing or multiplying by a negative always flips the direction of the sign.',
        keyPoints: [
          'Adding/subtracting any number: sign NEVER flips.',
          'Multiplying/dividing by positive number: sign stays.',
          'Multiplying/dividing by negative number: < becomes >, ≤ becomes ≥.',
        ],
        workedStepDemo: {
          prompt: 'Solve 5 − 2x ≤ 9',
          steps: ['Subtract 5 from both sides: −2x ≤ 4', 'Divide by −2 and flip ≤ to ≥'],
          answer: 'x ≥ −2',
        },
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w3',
      title: 'Week 3 Classwork: Inequality Symbols & Number Line Drills',
      durationMinutes: 15,
      instructions: 'Use the interactive number line lab to verify each inequality.',
      tasks: [
        'Write a ≥ 5 in words.',
        'Solve x − 4 < 2 and 3x ≥ 12.',
        'List all integers that satisfy −3 < x < 2.',
        'Show x ≥ −1 on a number line (specify open or closed circle and direction).',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w3',
      title: 'Week 3 Assignment: Sign Reversal & Solution Sets',
      dueLabel: 'Friday, Week 3',
      maxScore: 20,
      instructions: 'Show your division step clearly whenever you reverse an inequality sign.',
      prompts: [
        'Solve −x > 5 and 5 − 2x ≤ 9.',
        'Which of x = 2, x = 3, x = 4 satisfies 2x + 1 < 7?',
        'Explain in your own words why the inequality sign reverses when dividing by −2.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Write in words: a ≥ 5.',
        answer: 'a is greater than or equal to 5.',
        quickOptions: [
          'a is greater than or equal to 5',
          'a is strictly greater than 5',
          'a is less than or equal to 5',
          'a equals 5 only',
        ],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Which symbol belongs in the blank: 4 ___ 9?',
        answer: '4 < 9',
        quickOptions: ['<', '>', '≥', '='],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Solve x − 4 < 2.',
        answer: 'x < 6',
        quickOptions: ['x < 6', 'x > 6', 'x < −2', 'x ≤ 6'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Solve 3x ≥ 12.',
        answer: 'x ≥ 4',
        quickOptions: ['x ≥ 4', 'x ≤ 4', 'x > 4', 'x ≥ 9'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Solve −x > 5.',
        answer: 'x < −5',
        quickOptions: ['x < −5', 'x > −5', 'x ≤ 5', 'x > 5'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Solve 5 − 2x ≤ 9.',
        answer: '−2x ≤ 4, so x ≥ −2',
        quickOptions: ['x ≥ −2', 'x ≤ −2', 'x ≥ 2', 'x ≤ −7'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'List all integers that satisfy −3 < x < 2.',
        answer: '−2, −1, 0, 1',
        quickOptions: ['−2, −1, 0, 1', '−3, −2, −1, 0, 1, 2', '−2, −1, 0, 1, 2', '−1, 0, 1'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'How is x ≥ −1 drawn on a number line?',
        answer: 'Closed circle at −1, shaded to the right.',
        quickOptions: [
          'Closed circle (●) at −1, shaded right',
          'Open circle (○) at −1, shaded right',
          'Closed circle (●) at −1, shaded left',
          'Open circle (○) at −1, shaded left',
        ],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'Which of these values satisfy 2x + 1 < 7: x = 2, x = 3, x = 4?',
        answer: '2x + 1 < 7 → x < 3. So x = 2 only.',
        quickOptions: ['x = 2 only', 'x = 2 and x = 3', 'x = 3 only', 'x = 4 only'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'Why does the sign reverse when dividing an inequality by −2?',
        answer: 'Multiplying or dividing by a negative number flips the order on the number line (e.g., 3 > 1, but −3 < −1).',
      },
    ],
  },
  {
    weekNumber: 4,
    topic: 'Linear Inequalities II',
    shortTitle: 'Word Problems & Budgets',
    statusLabel: 'Week 4 • Linear Inequalities II',
    learningObjective:
      'Translate English word statements into linear inequalities in one variable, solve them, and interpret whether answers must be whole numbers in real-world budgeting and scoring.',
    interactiveLab: 'word_inequality',
    interactiveLabTitle: 'Word Phrase Translator & Budget Inequality Calculator',
    keyFormulas: [
      '"more than / greater than / exceeds" → >',
      '"less than / fewer than / below" → <',
      '"at least / minimum / not less than" → ≥',
      '"at most / maximum / not more than" → ≤',
    ],
    sections: [
      {
        id: 'w4-part-a',
        partLabel: 'Part A',
        heading: 'Translating Words into Inequality Symbols',
        content: [
          'Steps: (1) Let the unknown be x. (2) Write the inequality. (3) Solve. (4) Interpret the answer in context, checking whether the answer must be a whole number or integer.',
        ],
        table: {
          headers: ['Words in Problem', 'Inequality Symbol'],
          rows: [
            ['more than, greater than, exceeds', '>'],
            ['less than, fewer than, below', '<'],
            ['at least, minimum, not less than', '≥'],
            ['at most, maximum, not more than', '≤'],
          ],
        },
      },
      {
        id: 'w4-part-b',
        partLabel: 'Part B',
        heading: 'Worked Examples (Budgets, Whole Numbers & Averages)',
        content: ['Apply inequality setup carefully to pens, consecutive numbers, and minimum test scores.'],
        workedExamples: [
          {
            title: 'Example 1: Maximum Items on a Budget',
            problem: 'Musa has ₦5,000 and wants to buy pens at ₦250 each. How many pens can he buy at most?',
            steps: ['Let pens = p: 250p ≤ 5,000', 'p ≤ 5,000 ÷ 250 → p ≤ 20'],
            finalAnswer: 'At most 20 pens',
          },
          {
            title: 'Example 2: Largest Whole Number',
            problem: 'Five more than twice a number is less than 19. Find the largest whole number that satisfies this.',
            steps: ['2x + 5 < 19 → 2x < 14 → x < 7', 'Since x is strictly less than 7, largest whole number = 6'],
            finalAnswer: '6',
          },
          {
            title: 'Example 3: Minimum Score Across Tests',
            problem: 'Tolu scored 18 and 21 in two tests. She needs a total of more than 60 across three tests. Minimum third score?',
            steps: ['18 + 21 + t > 60 → 39 + t > 60 → t > 21', 'Smallest whole number > 21 is 22'],
            finalAnswer: '22',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 4: Linear Inequalities II (Word Problems)',
        subtitle: 'Turning Everyday Limits into Inequalities',
        speakerScript:
          'When you hear "at most", you cannot go above that limit — use ≤. When you hear "at least", you must reach that threshold or higher — use ≥!',
        keyPoints: [
          'Exceeds / more than → > (strict)',
          'At most / budget cap → ≤',
          'At least / minimum pass mark → ≥',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Whole-Number Rounding in Real Life',
        subtitle: 'Why You Round Down for Budgets & Up for Minimum Targets',
        speakerScript:
          'If Ngozi has ₦3,000 and notebooks cost ₦350, solving 350n ≤ 3,000 gives n ≤ 8.57. She cannot buy 0.57 of a notebook — so the maximum whole notebooks is 8!',
        keyPoints: [
          '350n ≤ 3,000 → n ≤ 8.57 → max 8 whole notebooks.',
          'Consecutive integers: n, n + 1, n + 2.',
          'Average ≥ 60 across 3 tests means Total ≥ 180.',
        ],
        workedStepDemo: {
          prompt: 'Taxi charges ₦300 + ₦100/km. Budget is ₦1,000. Max distance?',
          steps: ['300 + 100d ≤ 1,000', '100d ≤ 700', 'd ≤ 7 km'],
          answer: 'Maximum 7 km',
        },
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w4',
      title: 'Week 4 Classwork: Budget & Whole-Number Inequalities',
      durationMinutes: 15,
      instructions: 'Translate each sentence into an inequality before solving.',
      tasks: [
        'Twice a number, plus 3, is at most 15. Find the greatest possible value.',
        'Ngozi has ₦3,000 for notebooks costing ₦350 each. Find the maximum notebooks she can buy.',
        'Solve 4 − 3x > −5.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w4',
      title: 'Week 4 Assignment: Word Problem Inequalities',
      dueLabel: 'Friday, Week 4',
      maxScore: 20,
      instructions: 'Include a sentence interpreting each solution in real-life terms.',
      prompts: [
        'The sum of three consecutive whole numbers is less than 30. Find the largest possible value of the smallest number.',
        'The width of a rectangle is w cm and length is w + 4 cm. Perimeter > 36 cm. Find the range of w.',
        'Tolu scored 45 and 52 in two tests. She needs an average of at least 60 across three tests. Find the minimum third score.',
        'A taxi charges ₦300 plus ₦100 per km. Budget = ₦1,000. Find maximum distance.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Twice a number, plus 3, is at most 15. Find the greatest possible value of the number.',
        answer: '2x + 3 ≤ 15 → x ≤ 6',
        quickOptions: ['6', '5', '7', '9'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Ngozi has ₦3,000 to spend on notebooks costing ₦350 each. Find the maximum number of notebooks she can buy.',
        answer: '350n ≤ 3,000 → n ≤ 8.57. Maximum is 8 notebooks.',
        quickOptions: ['8 notebooks', '9 notebooks', '7 notebooks', '10 notebooks'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'The sum of three consecutive whole numbers is less than 30. Find the largest possible value of the smallest number.',
        answer: 'n + (n + 1) + (n + 2) < 30 → 3n + 3 < 30 → n < 9. Largest whole number n = 8.',
        quickOptions: ['8', '9', '10', '7'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'The width of a rectangle is w cm. Its length is 4 cm more than its width. Its perimeter is greater than 36 cm. Find the range of values for w.',
        answer: '4w + 8 > 36 → w > 7 cm',
        quickOptions: ['w > 7 cm', 'w < 7 cm', 'w ≥ 8 cm', 'w > 9 cm'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Solve 4 − 3x > −5.',
        answer: '−3x > −9 → x < 3 (sign reverses when dividing by −3)',
        quickOptions: ['x < 3', 'x > 3', 'x < −3', 'x > −3'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Tolu scored 45 and 52 in two tests. She needs an average of at least 60 across three tests. What is the minimum score she needs in the third test?',
        answer: '3 × 60 = 180. 97 + t ≥ 180 → t ≥ 83.',
        quickOptions: ['83', '80', '85', '73'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A taxi charges ₦300 plus ₦100 per kilometre. Using a budget of ₦1,000, find the maximum distance she can travel.',
        answer: '300 + 100d ≤ 1,000 → d ≤ 7 km',
        quickOptions: ['7 km', '10 km', '6 km', '8 km'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'A student says, "I am less than 2 years away from my 15th birthday." If her age is a whole number, what could her age be?',
        answer: '15 − a < 2 → a > 13. Her age is 14.',
        quickOptions: ['14 years', '13 years', '12 years', '15 years'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 6,
    topic: 'Graphs I',
    shortTitle: 'Cartesian Plane, Plotting & Intercepts',
    statusLabel: 'Week 6 • Graphs I (Post-Midterm Exam)',
    learningObjective:
      'Identify the x-axis, y-axis, origin (0,0), and four quadrants; construct value tables to plot straight-line equations y = mx + c; and compute x- and y-intercepts.',
    interactiveLab: 'cartesian_graph',
    interactiveLabTitle: 'Interactive Cartesian Plane & Linear Equation Grapher',
    keyFormulas: [
      'Coordinates: (x, y) — horizontal distance first, vertical second',
      'Origin: (0, 0) where axes intersect',
      'x-intercept: point where line crosses x-axis (set y = 0)',
      'y-intercept: point where line crosses y-axis (set x = 0)',
    ],
    sections: [
      {
        id: 'w6-part-a',
        partLabel: 'Part A',
        heading: 'The Cartesian Plane & Four Quadrants',
        content: [
          'The x-axis is the horizontal line; the y-axis is the vertical line. They meet at the origin (0, 0). Every point is written as an ordered pair (x, y).',
        ],
        bullets: [
          'Quadrant I: x positive (+), y positive (+)',
          'Quadrant II: x negative (−), y positive (+)',
          'Quadrant III: x negative (−), y negative (−)',
          'Quadrant IV: x positive (+), y negative (−)',
        ],
      },
      {
        id: 'w6-part-b',
        partLabel: 'Part B',
        heading: 'Graphs of Linear Equations in Two Variables',
        content: [
          'A linear equation in two variables (x and y) produces a straight line when plotted, e.g., y = 2x + 1. Steps: Choose values of x → Substitute to get y → Record table → Plot and join with a straight line.',
        ],
        table: {
          headers: ['x', '−1', '0', '1', '2'],
          rows: [['y = 2x + 1', '−1', '1', '3', '5']],
        },
      },
      {
        id: 'w6-part-c',
        partLabel: 'Part C',
        heading: 'Finding x- and y-Intercepts',
        content: [
          'The x-intercept is where the line crosses the x-axis (set y = 0). The y-intercept is where the line crosses the y-axis (set x = 0).',
        ],
        workedExamples: [
          {
            title: 'Intercepts of y = 2x − 4',
            problem: 'Find both intercepts of y = 2x − 4.',
            steps: [
              'x-intercept (y = 0): 2x − 4 = 0 → x = 2 → (2, 0)',
              'y-intercept (x = 0): y = 2(0) − 4 = −4 → (0, −4)',
            ],
            finalAnswer: 'x-intercept (2, 0), y-intercept (0, −4)',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 6: Graphs I (The Cartesian Plane)',
        subtitle: 'Axes, Origin (0,0) & Four Quadrants',
        speakerScript:
          'Welcome back from Midterm Exams! Imagine a city map centred at (0, 0): move left or right along the x-axis FIRST, then up or down along the y-axis.',
        keyPoints: [
          '(x, y): x comes alphabetically before y.',
          'Quadrants go anti-clockwise from top-right: I (+,+), II (−,+), III (−,−), IV (+,−).',
          'A linear equation like y = 2x + 1 always plots as a straight line.',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Plotting Straight Lines & Intercepts',
        subtitle: 'Setting x = 0 and y = 0',
        speakerScript:
          'Use the interactive plotter to slide m and c in y = mx + c. Notice how changing c slides the y-intercept up and down, while changing m tilts the slope!',
        keyPoints: [
          'For x-intercept: set y = 0 and solve for x.',
          'For y-intercept: set x = 0 and read y.',
          'To test if (x, y) lies on a line, substitute x and check if the equation outputs y.',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w6',
      title: 'Week 6 Classwork: Quadrants & Value Tables',
      durationMinutes: 15,
      instructions: 'Test points in the Cartesian Plotter before completing your notebook.',
      tasks: [
        'Write coordinates of A (3 right, 2 up), B (2 left, 4 up), C (1 left, 3 down), D (4 right, 5 down) and name their quadrants.',
        'Complete the table for y = x + 2 for x = −2, −1, 0, 1, 2.',
        'Find the x- and y-intercepts of y = 2x − 4.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w6',
      title: 'Week 6 Assignment: Linear Equations & Intercepts',
      dueLabel: 'Friday, Week 6',
      maxScore: 20,
      instructions: 'Show full substitution steps for intercepts and point verification.',
      prompts: [
        'Find the x-intercept and y-intercept of y = −x + 4.',
        'Check which of (1, 2), (0, 1), (2, 5), (−1, −4) lie on y = 3x − 1.',
        'Build a table and sketch y = x − 1 for x from −2 to 3.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question:
          'Write coordinates of A (3 right, 2 up), B (2 left, 4 up), C (1 left, 3 down), D (4 right, 5 down).',
        answer: 'A(3, 2), B(−2, 4), C(−1, −3), D(4, −5)',
        quickOptions: [
          'A(3,2), B(−2,4), C(−1,−3), D(4,−5)',
          'A(2,3), B(4,−2), C(−3,−1), D(−5,4)',
          'A(−3,2), B(2,4), C(1,−3), D(−4,−5)',
          'A(3,−2), B(−2,−4), C(1,3), D(4,5)',
        ],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'In which quadrant does B(−2, 4) lie?',
        answer: 'A: Q I, B: Quadrant II, C: Q III, D: Q IV.',
        quickOptions: ['Quadrant II', 'Quadrant I', 'Quadrant III', 'Quadrant IV'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Complete the table for y = x + 2 when x = −2, −1, 0, 1, 2.',
        answer: 'y = 0, 1, 2, 3, 4',
        quickOptions: ['0, 1, 2, 3, 4', '−2, −1, 0, 1, 2', '2, 3, 4, 5, 6', '−4, −3, −2, −1, 0'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Find the x-intercept and y-intercept of y = 2x − 4.',
        answer: 'x-intercept: (2, 0). y-intercept: (0, −4).',
        quickOptions: [
          '(2, 0) and (0, −4)',
          '(−2, 0) and (0, 4)',
          '(4, 0) and (0, 2)',
          '(0, 2) and (−4, 0)',
        ],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Find the x-intercept and y-intercept of y = −x + 4.',
        answer: 'x-intercept: (4, 0). y-intercept: (0, 4).',
        quickOptions: [
          '(4, 0) and (0, 4)',
          '(−4, 0) and (0, 4)',
          '(4, 0) and (0, −4)',
          '(1, 0) and (0, 4)',
        ],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Which of (1, 2), (0, 1), (2, 5), (−1, −4) does NOT lie on y = 3x − 1?',
        answer: '(0, 1) does not lie on the line (since 3(0) − 1 = −1 ≠ 1).',
        quickOptions: ['(0, 1)', '(1, 2)', '(2, 5)', '(−1, −4)'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'List y-values of y = x − 1 for x from −2 to 3.',
        answer: 'y = −3, −2, −1, 0, 1, 2',
      },
      {
        number: 8,
        question: 'Why do (1, 3), (2, 5), and (3, 7) lie on the same line y = 2x + 1?',
        answer: 'Each point satisfies y = 2x + 1: 2(1)+1=3, 2(2)+1=5, 2(3)+1=7.',
      },
    ],
  },
  {
    weekNumber: 8,
    topic: 'Graphs II',
    shortTitle: 'Real-Life Linear Graphs & Breakeven',
    statusLabel: 'Week 8 • Graphs II (Post-Midterm Break)',
    learningObjective:
      'Construct and interpret real-life linear graphs such as taxi fares and printing costs, read values forwards and in reverse, and determine breakeven points between two linear plans.',
    interactiveLab: 'real_life_graph',
    interactiveLabTitle: 'Interactive Real-Life Taxi & Breakeven Graph Simulator',
    keyFormulas: [
      'Real-Life Linear Rule: Cost = (Rate per unit × Quantity) + Fixed Start Fee',
      'Taxi Fare Model: C = 100d + 300',
      'Printer Fee Model: C = 20p + 500',
      'Breakeven Point: Set Company A rule = Company B rule and solve!',
    ],
    sections: [
      {
        id: 'w8-part-a',
        partLabel: 'Part A',
        heading: 'Real-Life Linear Graphs (Taxi Fare Model)',
        content: [
          'Many real-life situations follow a fixed starting amount plus a constant charge per unit. Example: A taxi charges ₦300 to start and ₦100 per kilometre. Rule: C = 100d + 300.',
        ],
        table: {
          headers: ['Distance (km)', '0', '1', '2', '3', '4', '5'],
          rows: [['Fare (₦)', '300', '400', '500', '600', '700', '800']],
        },
      },
      {
        id: 'w8-part-b',
        partLabel: 'Part B',
        heading: 'Reading, Reverse Reading & Comparing Plans',
        content: [
          'Reading forward: Go to 3.5 km on horizontal axis, move up to line, read ₦650 on vertical axis.',
          'Reverse reading: Go to ₦750 on vertical axis, move across to line, read down to 4.5 km.',
          'Breakeven comparison: Two companies charge equally where their lines intersect (e.g., 100d + 300 = 150d gives d = 6 km at ₦900).',
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 8: Real-Life Linear Graphs',
        subtitle: 'Modelling Nigerian Taxi Fares, Printing & Water Vending',
        speakerScript:
          'When a taxi charges ₦300 base fare plus ₦100 per kilometre, the graph does NOT start at (0, 0) — it starts at (0, 300) and rises by ₦100 for every 1 km!',
        keyPoints: [
          'Fixed charge = vertical intercept (₦300).',
          'Rate per km = slope (₦100/km).',
          'Forward read: input → cost; Reverse read: budget → maximum input.',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Comparing Two Competing Tariffs',
        subtitle: 'Finding the Exact Breakeven Point',
        speakerScript:
          'Suppose Company A charges C = 100d + 300 while Company B charges C = 150d with no base fee. Before 6 km, Company B is cheaper; at exactly 6 km both cost ₦900; beyond 6 km Company A saves you money!',
        keyPoints: [
          'Set equations equal: 100d + 300 = 150d → 50d = 300 → d = 6 km.',
          'Breakeven cost: 150 × 6 = ₦900.',
          'Graphs turn algebraic comparison into instant visual decisions.',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w8',
      title: 'Week 8 Classwork: Taxi Reading & Printer Cost Rule',
      durationMinutes: 15,
      instructions: 'Use the Real-Life Graph Simulator to read fares and compare plans.',
      tasks: [
        'For C = 100d + 300, find the fare for 3.5 km and distance for ₦750.',
        'A printer charges ₦500 setup fee plus ₦20 per page. Write rule C in terms of p.',
        'Find the cost of 150 pages and pages printable for ₦1,000.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w8',
      title: 'Week 8 Assignment: Water Vendor & Taxi Breakeven Analysis',
      dueLabel: 'Friday, Week 8',
      maxScore: 20,
      instructions: 'Include complete tables for d = 0 to 5.',
      prompts: [
        'A water vendor charges ₦200 per jerrycan. Draw a table for 0 to 5 jerrycans and find the cost of 3 jerrycans.',
        'Company A charges C = 100d + 300 and Company B charges C = 150d. Find the distance where both charge the same fare and state the equal fare.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'For C = 100d + 300, state the fares for d = 0, 1, 2, 3, 4, 5.',
        answer: '₦300, ₦400, ₦500, ₦600, ₦700, ₦800',
        quickOptions: [
          '300, 400, 500, 600, 700, 800',
          '100, 200, 300, 400, 500, 600',
          '300, 450, 600, 750, 900, 1050',
          '0, 300, 600, 900, 1200, 1500',
        ],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Using the taxi rule C = 100d + 300, find the fare for a 3.5 km trip.',
        answer: '₦650',
        quickOptions: ['₦650', '₦600', '₦700', '₦550'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Using C = 100d + 300, how far can a passenger travel for ₦750?',
        answer: '4.5 km',
        quickOptions: ['4.5 km', '4.0 km', '5.0 km', '3.5 km'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'A printer charges ₦500 setup fee plus ₦20 per page. Write a rule for cost C in terms of pages p.',
        answer: 'C = 20p + 500',
        quickOptions: ['C = 20p + 500', 'C = 500p + 20', 'C = 20p − 500', 'C = 520p'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Using C = 20p + 500, find the cost of printing 150 pages.',
        answer: '₦3,500',
        quickOptions: ['₦3,500', '₦3,000', '₦2,500', '₦4,000'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Using C = 20p + 500, how many pages can be printed for ₦1,000?',
        answer: '25 pages',
        quickOptions: ['25 pages', '50 pages', '20 pages', '30 pages'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A water vendor charges ₦200 per jerrycan. What is the cost of 3 jerrycans?',
        answer: '₦600',
        quickOptions: ['₦600', '₦400', '₦800', '₦1,000'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'At what distance do Company A (C = 100d + 300) and Company B (C = 150d) charge the same fare?',
        answer: '6 km (Both charge ₦900)',
        quickOptions: ['6 km (₦900)', '5 km (₦750)', '4 km (₦700)', '8 km (₦1,100)'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 9,
    topic: 'Plane Figures and Shapes',
    shortTitle: 'Quadrilaterals, Perimeter & Area',
    statusLabel: 'Week 9 • Plane Figures & Shapes',
    learningObjective:
      'Identify square, rectangle, parallelogram, rhombus, and kite in everyday surroundings, state side/angle/diagonal properties, and compute perimeters and areas accurately.',
    interactiveLab: 'plane_shapes',
    interactiveLabTitle: 'Interactive Quadrilateral Properties, Perimeter & Area Explorer',
    keyFormulas: [
      'Square (side a): Perimeter = 4a | Area = a²',
      'Rectangle (length l, width w): Perimeter = 2(l + w) | Area = l × w',
      'Parallelogram (base b, height h): Area = b × h | Perimeter = sum of all sides',
      'Rhombus or Kite (diagonals d₁, d₂): Area = ½ × d₁ × d₂',
      'Unit Conversion: 1 m² = 10,000 cm²',
    ],
    sections: [
      {
        id: 'w9-part-a',
        partLabel: 'Part A',
        heading: 'Plane Shapes in Our Environment',
        content: ['A plane figure is a flat, two-dimensional shape found everywhere around school and home:'],
        bullets: [
          'Square: floor tiles, some window panes',
          'Rectangle: doors, the Nigerian flag, exercise books, blackboards',
          'Parallelogram: some gates and sliding grilles',
          'Rhombus: diamond-shaped road signs and decorative kites',
          'Kite: decorative ceiling designs and toy kites',
        ],
      },
      {
        id: 'w9-part-b',
        partLabel: 'Part B',
        heading: 'Comparing Properties of the 5 Quadrilaterals',
        content: [
          'Pay close attention to diagonals and right angles: a rhombus has 4 equal sides like a square, but angles need not be 90°. A kite has adjacent pairs equal, not opposite pairs.',
        ],
        bullets: [
          'Square: 4 equal sides, 4 right angles (90°), equal diagonals bisecting at 90°.',
          'Rectangle: Opposite sides equal/parallel, 4 right angles, equal bisecting diagonals.',
          'Parallelogram: Opposite sides equal/parallel, opposite angles equal, diagonals bisect each other.',
          'Rhombus: 4 equal sides, opposite sides parallel, diagonals bisect each other at 90°.',
          'Kite: 2 pairs of adjacent equal sides; one diagonal bisects the other at 90°.',
        ],
      },
      {
        id: 'w9-part-c',
        partLabel: 'Part C',
        heading: 'Perimeter & Area Reference Table',
        content: ['Use perpendicular height for parallelogram area and the two diagonals for rhombus or kite area.'],
        table: {
          headers: ['Shape', 'Perimeter', 'Area'],
          rows: [
            ['Square (side a)', '4a', 'a²'],
            ['Rectangle (length l, width w)', '2(l + w)', 'l × w'],
            ['Parallelogram (base b, height h)', 'sum of all sides', 'b × h'],
            ['Rhombus or Kite (diagonals d₁, d₂)', 'sum of all sides', '½ × d₁ × d₂'],
          ],
        },
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 9: Plane Figures & Quadrilaterals',
        subtitle: 'Square, Rectangle, Parallelogram, Rhombus & Kite',
        speakerScript:
          'Look around your classroom: the door is a rectangle, the Nigerian flag is a rectangle, and floor tiles are squares. Let us examine how side lengths, right angles, and diagonals separate all five quadrilaterals.',
        keyPoints: [
          'Square = Rectangle + Rhombus combined!',
          'Rhombus: all 4 sides equal, diagonals meet at 90°.',
          'Kite: adjacent sides equal (not opposite sides).',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Area & Metric Unit Conversions',
        subtitle: 'From cm² to m² Safely',
        speakerScript:
          'Warning for exams: 1 metre equals 100 cm, so 1 square metre equals 100 × 100 = 10,000 cm²! Always divide cm² by 10,000 to convert into m².',
        keyPoints: [
          'Rhombus diagonals 10 cm & 6 cm: Area = ½ × 10 × 6 = 30 cm².',
          'Nigerian flag 180 cm × 90 cm = 16,200 cm² = 1.62 m².',
          'Parallelogram uses perpendicular height, NOT the slanted side!',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w9',
      title: 'Week 9 Classwork: Properties & Fast Area Drill',
      durationMinutes: 15,
      instructions: 'Test each shape in the Interactive Geometry Explorer.',
      tasks: [
        'Which quadrilateral has all four sides equal but not all angles right?',
        'State True or False: (a) Diagonals of a parallelogram bisect each other; (b) A kite has all 4 sides equal.',
        'Find perimeter & area of a rectangle 12 cm by 7 cm and a square of side 9 cm.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w9',
      title: 'Week 9 Assignment: Flag Area, Parallelogram & Kite Calculations',
      dueLabel: 'Friday, Week 9',
      maxScore: 20,
      instructions: 'Show unit conversions clearly in Question 3.',
      prompts: [
        'A parallelogram has base 10 cm and perpendicular height 4 cm. Find its area.',
        'A kite has diagonals of 8 cm and 6 cm. Find its area.',
        'The Nigerian flag measures 180 cm by 90 cm. Find its area in square metres (m²).',
        'A rhombus has sides of 5 cm. Find its perimeter.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Which quadrilateral has all four sides equal but not all angles right?',
        answer: 'Rhombus',
        quickOptions: ['Rhombus', 'Rectangle', 'Kite', 'Parallelogram'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Name two plane shapes in your classroom and one property of each.',
        answer: 'Door (rectangle, four right angles); Floor tile (square, four equal sides).',
      },
      {
        number: 3,
        question: 'True or false: the diagonals of a parallelogram bisect each other.',
        answer: 'True',
        quickOptions: ['True', 'False', 'Only for squares', 'Never'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'True or false: a kite has all four sides equal.',
        answer: 'False. A kite has two pairs of adjacent equal sides.',
        quickOptions: [
          'False (two pairs of adjacent equal sides)',
          'True',
          'Only when rotated',
          'True if diagonals are equal',
        ],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Find the perimeter and area of a rectangle measuring 12 cm by 7 cm.',
        answer: 'Perimeter = 38 cm; Area = 84 cm²',
        quickOptions: ['P = 38 cm, A = 84 cm²', 'P = 19 cm, A = 84 cm²', 'P = 38 cm, A = 38 cm²', 'P = 42 cm, A = 84 cm²'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Find the perimeter and area of a square with side 9 cm.',
        answer: 'Perimeter = 36 cm; Area = 81 cm²',
        quickOptions: ['P = 36 cm, A = 81 cm²', 'P = 18 cm, A = 81 cm²', 'P = 36 cm, A = 36 cm²', 'P = 81 cm, A = 36 cm²'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A parallelogram has base 10 cm and perpendicular height 4 cm. Find its area.',
        answer: '40 cm²',
        quickOptions: ['40 cm²', '20 cm²', '28 cm²', '14 cm²'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'A kite has diagonals of 8 cm and 6 cm. Find its area.',
        answer: '½ × 8 × 6 = 24 cm²',
        quickOptions: ['24 cm²', '48 cm²', '14 cm²', '28 cm²'],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'The Nigerian flag measures 180 cm by 90 cm. Find its area in square metres.',
        answer: '16,200 cm² ÷ 10,000 = 1.62 m²',
        quickOptions: ['1.62 m²', '16.2 m²', '162 m²', '0.162 m²'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'A rhombus has sides of 5 cm. Find its perimeter.',
        answer: '20 cm',
        quickOptions: ['20 cm', '25 cm', '10 cm', '15 cm'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 10,
    topic: 'Scale Drawing of Length and Distances',
    shortTitle: 'Ratios, Maps & Metric Conversion',
    statusLabel: 'Week 10 • Scale Drawing',
    learningObjective:
      'Explain scale drawings, interpret ratio scales (such as 1:50,000) and word scales (1 cm : 5 m), convert cleanly between cm, m, and km, and convert between drawn and real distances.',
    interactiveLab: 'scale_drawing',
    interactiveLabTitle: 'Interactive Scale Drawing & Map Ratio Converter',
    keyFormulas: [
      '1 m = 100 cm | 1 km = 1,000 m = 100,000 cm',
      'Drawing Length = Real Length ÷ Scale Factor',
      'Real Length = Drawing Length × Scale Factor',
      'Larger scale (e.g., 1:20,000) shows MORE detail than smaller scale (1:500,000)',
    ],
    sections: [
      {
        id: 'w10-part-a',
        partLabel: 'Part A',
        heading: 'Understanding Scale Ratios & Word Scales',
        content: [
          'A scale drawing keeps all proportions the same at a smaller or larger size for maps, building plans, and engineering designs. Ratio form (1:50,000) compares identical units; word form (1 cm : 5 m) states different units explicitly.',
        ],
        bullets: ['1 m = 100 cm', '1 km = 1,000 m = 100,000 cm'],
      },
      {
        id: 'w10-part-b',
        partLabel: 'Part B',
        heading: 'Converting Between Drawing and Real Life',
        content: ['Always convert units to match before multiplying or dividing by a pure ratio.'],
        workedExamples: [
          {
            title: 'Room Floor Plan',
            problem: 'Room 8 m by 6 m with scale 1 cm : 5 m.',
            steps: ['Drawn length = 8 ÷ 5 = 1.6 cm', 'Drawn width = 6 ÷ 5 = 1.2 cm'],
            finalAnswer: '1.6 cm by 1.2 cm',
          },
          {
            title: 'Reading a Highway Map',
            problem: 'Drawn distance is 4.5 cm on a 1:200,000 map. Find real distance in km.',
            steps: ['Real distance = 4.5 × 200,000 = 900,000 cm', '900,000 ÷ 100,000 = 9 km'],
            finalAnswer: '9 km',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 10: Scale Drawing of Length & Distances',
        subtitle: 'Maps, Plans & Exact Proportions',
        speakerScript:
          'You cannot print an entire Lagos-to-Ibadan highway on A4 paper at full size! Scale drawing shrinks every distance by an exact scale factor so shapes and proportions stay true.',
        keyPoints: [
          '1:50,000 means 1 cm on paper = 50,000 cm (0.5 km) in reality.',
          'Always remember 1 km = 100,000 cm (5 zeros!).',
          'Real → Paper: DIVIDE; Paper → Real: MULTIPLY.',
        ],
        useInteractiveLab: true,
      },
      {
        slideNumber: 2,
        title: 'Which Scale Shows More Detail?',
        subtitle: 'Comparing 1:20,000 vs 1:500,000',
        speakerScript:
          'A smaller denominator means a larger scale! On 1:20,000, 1 cm shows just 200 metres, revealing streets and buildings. On 1:500,000, 1 cm squeezes in 5 kilometres.',
        keyPoints: [
          '1:20,000 has a smaller denominator → larger scale → MORE detail.',
          'Always label sides and the chosen scale on classroom plans.',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w10',
      title: 'Week 10 Classwork: Room & Map Ratio Conversions',
      durationMinutes: 15,
      instructions: 'Verify your ratio calculations using the Interactive Scale Converter.',
      tasks: [
        'Scale 1 cm : 5 m. Find drawn dimensions of a room 8 m by 6 m.',
        'Scale 1:50,000. Drawn distance is 6 cm. Find real distance in km.',
        'Scale 1:150,000. Real distance is 4.5 km. Find drawn distance in cm.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w10',
      title: 'Week 10 Assignment: Scale Maps & Classroom Floor Plan',
      dueLabel: 'Friday, Week 10',
      maxScore: 20,
      instructions: 'State all metric unit conversions clearly.',
      prompts: [
        'Scale 2 cm represents 10 m. A wall is 15 m long. How long is it on the drawing?',
        'Scale 1 cm : 4 km. Two towns are 7.5 cm apart on a map. Find actual distance.',
        'Which gives more detail: 1:20,000 or 1:500,000? Explain why.',
        'Describe steps to draw a classroom 10 m by 7 m using scale 1 cm : 2 m.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Scale: 1 cm represents 5 m. State the drawn dimensions of a room 8 m by 6 m.',
        answer: '1.6 cm by 1.2 cm',
        quickOptions: ['1.6 cm by 1.2 cm', '40 cm by 30 cm', '1.8 cm by 1.4 cm', '0.8 cm by 0.6 cm'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Scale: 1:50,000. A drawn distance is 6 cm. Find the real distance in km.',
        answer: '6 × 50,000 = 300,000 cm = 3 km',
        quickOptions: ['3 km', '30 km', '0.3 km', '300 km'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Scale: 1:150,000. The real distance is 4.5 km. Find the drawn distance in cm.',
        answer: '450,000 ÷ 150,000 = 3 cm',
        quickOptions: ['3 cm', '30 cm', '4.5 cm', '0.3 cm'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Scale: 2 cm represents 10 m. A wall is 15 m long. How long is it on the drawing?',
        answer: '3 cm',
        quickOptions: ['3 cm', '1.5 cm', '7.5 cm', '5 cm'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Scale: 1 cm : 4 km. Two towns are 7.5 cm apart on a map. Find the actual distance.',
        answer: '30 km',
        quickOptions: ['30 km', '1.875 km', '15 km', '28 km'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Which scale gives more detail: 1:20,000 or 1:500,000?',
        answer: '1:20,000 (smaller denominator = larger scale = more detail)',
        quickOptions: ['1:20,000', '1:500,000', 'Both show identical detail', 'Neither'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A field is 12 m by 9 m. Using 1 cm : 3 m, give the dimensions of the scale drawing.',
        answer: '4 cm by 3 cm',
        quickOptions: ['4 cm by 3 cm', '36 cm by 27 cm', '3 cm by 2 cm', '6 cm by 4.5 cm'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'What drawn dimensions represent a 10 m by 7 m classroom at scale 1 cm : 2 m?',
        answer: '5 cm by 3.5 cm (draw rectangle with ruler, label sides and scale)',
      },
    ],
  },
  {
    weekNumber: 11,
    topic: 'Quantitative Aptitude',
    shortTitle: 'Fencing, Tiling, Patterns & Ratios',
    statusLabel: 'Week 11 • Quantitative Aptitude',
    learningObjective:
      'Explain quantitative aptitude and apply perimeter, area, unit conversions, scale reading, number patterns, ratio sharing, and speed formulas to solve multi-step aptitude problems.',
    interactiveLab: 'quant_aptitude',
    interactiveLabTitle: 'Interactive Fencing, Floor Tiling & Ratio Simulator',
    keyFormulas: [
      'Fencing Cost = Perimeter × Cost per metre',
      'Number of Tiles = Floor Area ÷ One Tile Area (in matching units!)',
      'Average Speed = Total Distance ÷ Total Time',
      'Ratio Sharing: 1 part = Total Amount ÷ Sum of Ratio Parts',
    ],
    sections: [
      {
        id: 'w11-part-a',
        partLabel: 'Part A',
        heading: 'Meaning & Importance of Quantitative Aptitude',
        content: [
          'Quantitative aptitude is the ability to work with numbers, quantities, patterns, and logical relationships to solve problems quickly and accurately.',
        ],
        bullets: [
          'Builds problem-solving skills used across all subjects.',
          'Tested in national examinations and aptitude assessments.',
          'Helps in everyday budgeting, shopping, measuring, and planning.',
          'Prepares pupils for careers in science, engineering, business, and technology.',
        ],
      },
      {
        id: 'w11-part-b',
        partLabel: 'Part B',
        heading: 'Applied Problems on Plane Shapes, Tiling & Plans',
        content: ['Combine geometry, metric unit conversion, and cost arithmetic cleanly.'],
        workedExamples: [
          {
            title: 'Example 1: Fencing a Field',
            problem: 'Rectangular field 60 m by 35 m. Fencing costs ₦2,500 per metre. Find total cost.',
            steps: ['Perimeter = 2(60 + 35) = 190 m', 'Total Cost = 190 × 2,500'],
            finalAnswer: '₦475,000',
          },
          {
            title: 'Example 2: Tiling a Floor',
            problem: 'Floor measures 5 m by 4 m. Square tiles have side 50 cm. How many tiles are needed?',
            steps: [
              'Floor area = 5 × 4 = 20 m² = 200,000 cm²',
              'Tile area = 50 × 50 = 2,500 cm²',
              'Tiles = 200,000 ÷ 2,500',
            ],
            finalAnswer: '80 tiles',
          },
          {
            title: 'Example 3: Reading a Building Plan',
            problem: 'Plan shows 5 cm by 3.5 cm at scale 1 cm : 2 m. Find actual area.',
            steps: ['Real length = 5 × 2 = 10 m; Real width = 3.5 × 2 = 7 m', 'Actual Area = 10 × 7'],
            finalAnswer: '70 m²',
          },
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 11: Quantitative Aptitude',
        subtitle: 'Speed, Patterns, Ratios & Construction Math',
        speakerScript:
          'Quantitative aptitude brings every topic in Second Term together! Watch out for mixed units in tiling problems: always convert square metres into square centimetres (multiply by 10,000) before dividing by tile area.',
        keyPoints: [
          'Fencing uses PERIMETER; Tiling/Painting uses AREA.',
          'Pattern differences: 2, 6, 12, 20 → differences 4, 6, 8, next +10 → 30.',
          'Ratio 1:2:3 has 6 total parts.',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w11',
      title: 'Week 11 Classwork: Fencing, Tiling & Pattern Reasoning',
      durationMinutes: 15,
      instructions: 'Complete using the Interactive Fencing & Tiling Simulator.',
      tasks: [
        'Explain quantitative aptitude and give two reasons for studying it.',
        'Find the next term in 2, 6, 12, 20, ___',
        'Share ₦12,000 in the ratio 1 : 2 : 3.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w11',
      title: 'Week 11 Assignment: Quantitative Reasoning Problem Set',
      dueLabel: 'Friday, Week 11',
      maxScore: 20,
      instructions: 'Show unit conversion steps for tiles and slabs.',
      prompts: [
        'A field is 60 m by 35 m and fencing costs ₦2,500/m. Find total fencing cost.',
        'A floor is 5 m by 4 m. Square tiles are 50 cm wide. How many tiles are needed?',
        'A square garden has sides 12 m. How many 1 m square slabs cover it?',
        'A rectangular board has area 48 cm² and length 8 cm. Find its perimeter.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Explain what quantitative aptitude means.',
        answer: 'The ability to reason with numbers, quantities, and patterns to solve problems quickly and accurately.',
      },
      {
        number: 2,
        question: 'Give two reasons why pupils study quantitative aptitude.',
        answer: 'Builds problem-solving skills, prepares for national exams/aptitude tests, and aids daily budgeting and STEM careers.',
      },
      {
        number: 3,
        question: 'A rectangular field is 60 m by 35 m. Fencing costs ₦2,500 per metre. Find the total cost.',
        answer: 'Perimeter = 190 m; Cost = ₦475,000',
        quickOptions: ['₦475,000', '₦237,500', '₦525,000', '₦400,000'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'A floor measures 5 m by 4 m. Square tiles have sides of 50 cm. How many tiles are needed?',
        answer: '200,000 cm² ÷ 2,500 cm² = 80 tiles',
        quickOptions: ['80 tiles', '40 tiles', '100 tiles', '160 tiles'],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'A square garden has sides of 12 m. How many square paving slabs of side 1 m are needed to cover it?',
        answer: '12 × 12 = 144 slabs',
        quickOptions: ['144 slabs', '48 slabs', '120 slabs', '24 slabs'],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'On a plan with scale 1 cm : 2 m, a room is drawn as 5 cm by 3.5 cm. Find the actual floor area.',
        answer: '10 m × 7 m = 70 m²',
        quickOptions: ['70 m²', '17.5 m²', '35 m²', '34 m²'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'Find the next number in the pattern: 2, 6, 12, 20, ___',
        answer: 'Differences are +4, +6, +8, so next is 20 + 10 = 30',
        quickOptions: ['30', '28', '32', '26'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'Share ₦12,000 among three people in the ratio 1 : 2 : 3.',
        answer: '₦2,000, ₦4,000, ₦6,000',
        quickOptions: [
          '₦2,000, ₦4,000, ₦6,000',
          '₦3,000, ₦4,000, ₦5,000',
          '₦1,000, ₦2,000, ₦9,000',
          '₦2,500, ₦4,500, ₦5,000',
        ],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'A car travels 180 km in 3 hours. Find its average speed.',
        answer: '60 km/h',
        quickOptions: ['60 km/h', '540 km/h', '90 km/h', '45 km/h'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'A rectangular board has an area of 48 cm². Its length is 8 cm. Find its perimeter.',
        answer: 'Width = 48 ÷ 8 = 6 cm. Perimeter = 2(8 + 6) = 28 cm',
        quickOptions: ['28 cm', '14 cm', '24 cm', '32 cm'],
        correctIndex: 0,
      },
    ],
  },
  {
    weekNumber: 12,
    topic: 'Revision and Examination',
    shortTitle: '10-Point Checklist & Mixed Exam',
    statusLabel: 'Week 12 • Revision & Second Term Examination',
    learningObjective:
      'Consolidate all Second Term topics from Weeks 1–11 using the 10-item checklist and achieve mastery on the Second Term Sample Mixed Revision Test.',
    interactiveLab: 'revision_checklist',
    interactiveLabTitle: 'Interactive Second Term Mastery Checklist & Readiness Checker',
    keyFormulas: [
      'Factorisation / Quadratic Formula: x = (−b ± √(b² − 4ac)) / 2a',
      'Negative Division Sign Flip: −x ≥ −3 → x ≤ 3',
      'Linear Intercepts: set y = 0 (x-int) & x = 0 (y-int)',
      'Rhombus/Kite Area = ½ × d₁ × d₂ | Scale km = (cm × ratio) ÷ 100,000',
    ],
    sections: [
      {
        id: 'w12-checklist',
        partLabel: 'Revision Checklist',
        heading: 'Second Term Competency Checklist (10 Core Skills)',
        content: ['Check off every competency below before attempting the Second Term TestDriller CBT Examination.'],
        bullets: [
          'Simplify expressions, expand brackets, factorise, and solve quadratic equations',
          'Solve simple linear equations and word problems',
          'Use inequality symbols, solve linear inequalities, and show solutions on a number line',
          'Translate word problems into inequalities and interpret the answers',
          'Plot points on the Cartesian plane and draw linear graphs',
          'Read values from real-life graphs',
          'Identify and state properties of square, rectangle, parallelogram, rhombus, and kite',
          'Calculate perimeters and areas of plane shapes',
          'Use scale to convert between drawings and real distances',
          'Solve quantitative aptitude problems',
        ],
      },
    ],
    presentationSlides: [
      {
        slideNumber: 1,
        title: 'Week 12: Final Second Term Revision',
        subtitle: '10 Core Competencies Before Your Exam',
        speakerScript:
          'You have completed all ten teaching weeks of JSS2 Second Term Mathematics! Use the checklist to spot any weak topics and launch the TestDriller JSS2 Second Term CBT to simulate your examination under timed conditions.',
        keyPoints: [
          'Review negative sign reversal in inequalities (4 − x ≥ 1 → x ≤ 3).',
          'Remember 1 km = 100,000 cm for map scale questions.',
          'Practice full mixed questions inside the CBT TestDriller suite.',
        ],
        useInteractiveLab: true,
      },
    ],
    classwork: {
      id: 'cw-jss2-t2-w12',
      title: 'Week 12 Classwork: Timed Mixed Revision Drill (1–5)',
      durationMinutes: 15,
      instructions: 'Attempt Questions 1 to 5 from the Mixed Revision Test.',
      tasks: [
        'Simplify 3x² + 5x − x² + 2x (note: official answer key gives 4x² + 7x for 3x² + x² + ... check simplification carefully!).',
        'Solve x² − 2x − 8 = 0 and 5(x − 1) = 2x + 7.',
        'Solve 4 − x ≥ 1 and find x- & y-intercepts of y = 3x − 6.',
      ],
    },
    assignment: {
      id: 'asg-jss2-t2-w12',
      title: 'Week 12 Mock Take-Home Exam (Questions 6–10)',
      dueLabel: 'Exam Eve',
      maxScore: 25,
      instructions: 'Complete Questions 6 to 10 neatly without a calculator first, then verify.',
      prompts: [
        'Find the area of a rhombus with diagonals 12 cm and 5 cm.',
        'A map has scale 1:250,000. Two towns are 3.2 cm apart on the map. Find actual distance in km.',
        'A trader buys 20 bags of cement at ₦4,500 each and sells at ₦5,000 each. Find total profit.',
        'Ruth has at most ₦4,000 for pens costing ₦200 each. Find maximum pens. Also find area of a 6 m by 4.5 m room.',
      ],
    },
    practiceQuestions: [
      {
        number: 1,
        question: 'Simplify 3x² + x² + 5x + 2x (Second Term Mixed Revision Q1).',
        answer: '4x² + 7x',
        quickOptions: ['4x² + 7x', '2x² + 7x', '4x² + 3x', '3x² + 7x'],
        correctIndex: 0,
      },
      {
        number: 2,
        question: 'Solve x² − 2x − 8 = 0.',
        answer: '(x − 4)(x + 2) = 0, so x = 4 or x = −2',
        quickOptions: ['x = 4 or x = −2', 'x = −4 or x = 2', 'x = 8 or x = −1', 'x = 4 or x = 2'],
        correctIndex: 0,
      },
      {
        number: 3,
        question: 'Solve 5(x − 1) = 2x + 7.',
        answer: '5x − 5 = 2x + 7 → 3x = 12 → x = 4',
        quickOptions: ['x = 4', 'x = 3', 'x = 2', 'x = 6'],
        correctIndex: 0,
      },
      {
        number: 4,
        question: 'Solve 4 − x ≥ 1 and represent on a number line.',
        answer: 'x ≤ 3 (closed circle at 3, shaded to the left)',
        quickOptions: [
          'x ≤ 3 (closed circle at 3, shaded left)',
          'x ≥ 3 (closed circle at 3, shaded right)',
          'x < 3 (open circle at 3, shaded left)',
          'x ≤ −3 (closed circle at −3, shaded left)',
        ],
        correctIndex: 0,
      },
      {
        number: 5,
        question: 'Find the x- and y-intercepts of y = 3x − 6.',
        answer: 'x-intercept: (2, 0). y-intercept: (0, −6).',
        quickOptions: [
          '(2, 0) and (0, −6)',
          '(−2, 0) and (0, 6)',
          '(3, 0) and (0, −6)',
          '(0, 2) and (−6, 0)',
        ],
        correctIndex: 0,
      },
      {
        number: 6,
        question: 'Find the area of a rhombus with diagonals 12 cm and 5 cm.',
        answer: '½ × 12 × 5 = 30 cm²',
        quickOptions: ['30 cm²', '60 cm²', '17 cm²', '35 cm²'],
        correctIndex: 0,
      },
      {
        number: 7,
        question: 'A map has scale 1:250,000. Two towns are 3.2 cm apart on the map. Find the actual distance in km.',
        answer: '3.2 × 250,000 = 800,000 cm = 8,000 m = 8 km',
        quickOptions: ['8 km', '80 km', '0.8 km', '6.4 km'],
        correctIndex: 0,
      },
      {
        number: 8,
        question: 'A trader buys 20 bags of cement at ₦4,500 each and sells them at ₦5,000 each. Find the total profit.',
        answer: 'Profit per bag = ₦500. Total = 20 × 500 = ₦10,000',
        quickOptions: ['₦10,000', '₦5,000', '₦15,000', '₦20,000'],
        correctIndex: 0,
      },
      {
        number: 9,
        question: 'Ruth has at most ₦4,000 to spend on pens costing ₦200 each. Find the maximum number of pens she can buy.',
        answer: '200p ≤ 4,000 → p ≤ 20. Maximum = 20 pens',
        quickOptions: ['20 pens', '19 pens', '25 pens', '18 pens'],
        correctIndex: 0,
      },
      {
        number: 10,
        question: 'A rectangular room measures 6 m by 4.5 m. Find its area in square metres.',
        answer: '6 × 4.5 = 27 m²',
        quickOptions: ['27 m²', '21 m²', '24.5 m²', '54 m²'],
        correctIndex: 0,
      },
    ],
  },
];

// Classworks & Assignments feed for StudentPortal / TeacherPortal (INITIAL_ASSIGNMENTS)
export const JSS2_SECOND_TERM_CLASSWORKS_AND_ASSIGNMENTS: Assignment[] = JSS2_SECOND_TERM_WEEKS.map((w) => ({
  id: w.assignment.id,
  courseId: 'math201',
  courseTitle: `JSS2 Mathematics (Week ${w.weekNumber})`,
  title: `Wk ${w.weekNumber}: ${w.topic} — Classwork & Assignment`,
  dueDate: w.assignment.dueLabel,
  status: w.weekNumber <= 2 ? 'graded' : 'pending',
  score: w.weekNumber === 1 ? 19 : w.weekNumber === 2 ? 18 : undefined,
  maxScore: w.assignment.maxScore,
  feedback:
    w.weekNumber <= 2
      ? 'Strong step-by-step balance method & quadratic factorisation accuracy.'
      : undefined,
  category: w.weekNumber === 12 ? 'Exam' : w.weekNumber % 2 === 1 ? 'Homework' : 'Quiz',
}));

// Convert JSS2 Second Term weeks into TestDriller-ready CBT Questions
function buildJSS2SecondTermQuestions(): CBTQuestion[] {
  const questions: CBTQuestion[] = [];
  JSS2_SECOND_TERM_WEEKS.forEach((week) => {
    week.practiceQuestions.forEach((pq) => {
      if (!pq.quickOptions) return;
      questions.push({
        id: `jss2-t2-w${week.weekNumber}-q${pq.number}`,
        subjectId: 'jss2-math-second-term',
        topic: `Week ${week.weekNumber}: ${week.topic}`,
        difficulty: week.weekNumber <= 2 ? 'Easy' : week.weekNumber <= 8 ? 'Medium' : 'Hard',
        taxonomy: pq.number % 3 === 0 ? 'Analysis' : 'Application',
        marks: 1,
        questionText: pq.question,
        options: pq.quickOptions,
        correctIndex: pq.correctIndex ?? 0,
        explanation: `${pq.answer} (Source: JSS2 Mathematics Second Term Scheme — Week ${week.weekNumber}: ${week.topic}).`,
        syllabusReference: `JSS2 Second Term Week ${week.weekNumber} (${week.topic})`,
        hint: week.keyFormulas[0],
      });
    });
  });
  return questions;
}

const ALL_JSS2_T2_QUESTIONS = buildJSS2SecondTermQuestions();

export const JSS2_SECOND_TERM_CBT_EXAMS: CBTExamConfig[] = [
  {
    id: 'jss2-math-second-term-master',
    title: 'JSS 2 Mathematics Second Term Complete CBT (All Weeks 1–12)',
    code: 'MTH-JSS2-T2-ALL',
    level: 'JSS2',
    subject: 'Mathematics (Second Term)',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 45,
    totalQuestions: ALL_JSS2_T2_QUESTIONS.length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Official JSS2 Second Term Scheme CBT covering Weeks 1–12 (Algebra, Simple Equations, Inequalities I & II, Graphs I & II, Plane Shapes, Scale Drawing & Quantitative Aptitude).',
      'Toggle Random Jump or Practice Mode inside TestDriller for instant worked explanations.',
    ],
    revisedNotesBrief:
      'Comprehensive Second Term Scheme: Factorisation & Quadratic Formula, Profit/Discount, Simple Equations, Inequalities & Sign Reversal, Cartesian Graphs & Breakeven Lines, Quadrilaterals, Scale Ratios (1 cm : n m), and Tiling/Fencing Aptitude.',
    questions: ALL_JSS2_T2_QUESTIONS,
  },
  {
    id: 'jss2-math-t2-algebra-equations',
    title: 'JSS 2 Term 2 Unit Test: First Term Review & Simple Equations (Wks 1–2)',
    code: 'MTH-JSS2-T2-W12',
    level: 'JSS2',
    subject: 'Mathematics (Second Term)',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 20,
    totalQuestions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w1-') || q.id.includes('-w2-')).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Tests algebraic simplification, quadratic equations, commercial profit/discount, and balance-method simple equations.',
    ],
    revisedNotesBrief: 'Weeks 1 & 2: Collect like terms, factorise ax² + bx + c = 0, CP/SP/Discount, Balance Method.',
    questions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w1-') || q.id.includes('-w2-')),
  },
  {
    id: 'jss2-math-t2-inequalities',
    title: 'JSS 2 Term 2 Unit Test: Linear Inequalities I & II (Wks 3–4)',
    code: 'MTH-JSS2-T2-W34',
    level: 'JSS2',
    subject: 'Mathematics (Second Term)',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 20,
    totalQuestions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w3-') || q.id.includes('-w4-')).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Remember: multiplying or dividing by a negative number reverses the inequality sign!',
    ],
    revisedNotesBrief: 'Weeks 3 & 4: Open circle (○) vs Closed circle (●), Negative sign reversal, and word problem constraints.',
    questions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w3-') || q.id.includes('-w4-')),
  },
  {
    id: 'jss2-math-t2-graphs',
    title: 'JSS 2 Term 2 Unit Test: Cartesian & Real-Life Graphs (Wks 6 & 8)',
    code: 'MTH-JSS2-T2-W68',
    level: 'JSS2',
    subject: 'Mathematics (Second Term)',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 20,
    totalQuestions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w6-') || q.id.includes('-w8-')).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Test Quadrant identification, x/y intercepts, taxi fare graphs, and two-company breakeven analysis.',
    ],
    revisedNotesBrief: 'Weeks 6 & 8: Quadrants I–IV, intercepts (x=0 or y=0), and C = 100d + 300 real-life linear models.',
    questions: ALL_JSS2_T2_QUESTIONS.filter((q) => q.id.includes('-w6-') || q.id.includes('-w8-')),
  },
  {
    id: 'jss2-math-t2-shapes-scale-quant',
    title: 'JSS 2 Term 2 Unit Test: Plane Shapes, Scale Drawing & Quantitative Aptitude (Wks 9–12)',
    code: 'MTH-JSS2-T2-W912',
    level: 'JSS2',
    subject: 'Mathematics (Second Term)',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 25,
    totalQuestions: ALL_JSS2_T2_QUESTIONS.filter(
      (q) => q.id.includes('-w9-') || q.id.includes('-w10-') || q.id.includes('-w11-') || q.id.includes('-w12-')
    ).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Covers Square, Rectangle, Parallelogram, Rhombus, Kite, Map Scale Ratios, Tiling, Fencing & Mixed Revision.',
    ],
    revisedNotesBrief: 'Weeks 9–12: ½d₁d₂ area for rhombus/kite, 1 km = 100,000 cm map conversions, fencing & tiling.',
    questions: ALL_JSS2_T2_QUESTIONS.filter(
      (q) => q.id.includes('-w9-') || q.id.includes('-w10-') || q.id.includes('-w11-') || q.id.includes('-w12-')
    ),
  },
];

// Export JSSLessonTopic entries synced with JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md
export const JSS2_SECOND_TERM_WEEKLY_BREAKDOWN: WeeklyLessonBreakdown[] = JSS2_SECOND_TERM_WEEKS.map((w) => ({
  term: 2,
  weekNumber: w.weekNumber,
  weekTitle: `Week ${w.weekNumber}: ${w.topic}`,
  focusSubtopics: w.sections.map((s) => `${s.partLabel}: ${s.heading}`),
  weeklyObjective: w.learningObjective,
  teachingActivities: w.presentationSlides.map((s) => s.title),
  weeklyAssignment: `${w.assignment.title} (${w.assignment.prompts.length} prompts + ${w.practiceQuestions.length} practice Qs)`,
  status: w.weekNumber <= 2 ? 'completed' : w.weekNumber === 3 ? 'current' : 'upcoming',
}));

export const JSS2_SECOND_TERM_LESSON_TOPICS: JSSLessonTopic[] = JSS2_SECOND_TERM_WEEKS.map((w) => ({
  id: `jss2-t2-w${w.weekNumber}`,
  file: `assets/aistudio/JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md#week-${w.weekNumber}`,
  title: `Term 2 Week ${w.weekNumber}: ${w.topic}`,
  level: 'JSS2',
  term: 2,
  recommendedWeek: w.weekNumber,
  summary: w.learningObjective,
  keyFormulas: w.keyFormulas,
  workedExamples: w.sections.flatMap((s) =>
    (s.workedExamples || []).map((we) => ({
      problem: `${we.title}: ${we.problem}`,
      solution: `${we.steps.join('\n')}\nAnswer: ${we.finalAnswer}`,
    }))
  ),
  teacherGuide: `Classwork: ${w.classwork.tasks.join(' | ')} — Assignment: ${w.assignment.prompts.join(' | ')}`,
  practiceQuestions: w.practiceQuestions.map((pq) => ({
    question: `${pq.number}. ${pq.question}`,
    answer: pq.answer,
  })),
  weeklySchedule: [JSS2_SECOND_TERM_WEEKLY_BREAKDOWN.find((ws) => ws.weekNumber === w.weekNumber)!].filter(Boolean),
}));
