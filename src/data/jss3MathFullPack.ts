import { CBTExamConfig, CBTQuestion, JSSLessonTopic } from '../types';

export const JSS3_MATH_FULL_SOURCE_PATH =
  '/assets/aistudio/JSS3_Mathematics_Notes_and_Questions_8accb881.md';

export interface JSS3StructuredTopic {
  id: string;
  topicNumber: number;
  term: 1 | 2 | 3;
  title: string;
  notes: string[];
  theory: { number: number; question: string; answer: string }[];
  objectiveCount: number;
}

export const JSS3_MATH_FULL_TOPICS: JSS3StructuredTopic[] = [
  {
    "id": "jss3-full-t1",
    "topicNumber": 1,
    "term": 1,
    "title": "Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "notes": [
      "Base 2 (binary) uses only the digits 0 and 1. The place values from right to left are 1, 2, 4, 8, 16, 32, and so on.",
      "To convert binary to decimal, add the place values where there is a 1.",
      "To convert decimal to binary, divide repeatedly by 2 and read the remainders from the bottom up.",
      "In word problems, \"sum\" means +, \"difference\" means −, \"product\" means ×, and \"quotient\" means ÷. Write the expression first, then calculate."
    ],
    "theory": [
      {
        "number": 1,
        "question": "(a) Convert 1101₂ to base 10. (b) Convert 45 to base 2.",
        "answer": "1(a) 13, (b) 101101. 2: 2n + 8 = 3n − 2, so n = 10."
      },
      {
        "number": 2,
        "question": "Twice a number plus 8 is equal to three times the number minus 2. Form an equation and find the number.",
        "answer": "1(a) 13, (b) 101101. 2: 2n + 8 = 3n − 2, so n = 10."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t2",
    "topicNumber": 2,
    "term": 1,
    "title": "Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "notes": [
      "Use BODMAS (brackets first, then indices, division and multiplication, then addition and subtraction).",
      "Direct proportion: y = kx. Inverse proportion: y = k/x. Find k from the given values first, then use it.",
      "Compound interest: A = P(1 + R/100)ⁿ, where P is the principal, R is the rate per year in percent, and n is the number of years. Compound interest = A − P."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Six workers finish a job in 10 days. How many days would 15 workers take at the same rate?",
        "answer": "1: 6 × 10 = 60 worker-days, and 60 ÷ 15 = 4 days. 2: 50,000 × 1.05³ = 50,000 × 1.157625 = ₦57,881."
      },
      {
        "number": 2,
        "question": "Calculate the amount of ₦50,000 invested at 5% per annum compound interest for 3 years, to the nearest naira.",
        "answer": "1: 6 × 10 = 60 worker-days, and 60 ÷ 15 = 4 days. 2: 50,000 × 1.05³ = 50,000 × 1.157625 = ₦57,881."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t3",
    "topicNumber": 3,
    "term": 1,
    "title": "Addition and Subtraction in Base 2",
    "notes": [
      "Binary addition: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11.",
      "Binary subtraction: 1 − 0 = 1, 1 − 1 = 0, and 10 − 1 = 1 (borrow 1 from the left).",
      "Check your answer by converting to base 10."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Add 110₂, 111₂ and 101₂. Show your working and give the answer in base 2.",
        "answer": "1: 10010 (6 + 7 + 5 = 18). 2: 10 (9 − 7 = 2)."
      },
      {
        "number": 2,
        "question": "Subtract 111₂ from 1001₂. Give the answer in base 2.",
        "answer": "1: 10010 (6 + 7 + 5 = 18). 2: 10 (9 − 7 = 2)."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t4",
    "topicNumber": 4,
    "term": 1,
    "title": "Multiplication and Division in Base 2",
    "notes": [
      "Binary multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1. Multiply as in decimal, then add the shifted rows.",
      "Binary division works like decimal long division, using only 0 and 1.",
      "Check by converting both numbers and the answer to base 10."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Multiply 1011₂ by 11₂. Check your answer in base 10.",
        "answer": "1: 100001 (11 × 3 = 33). 2: 1001 (27 ÷ 3 = 9)."
      },
      {
        "number": 2,
        "question": "Divide 11011₂ by 11₂. Give the answer in base 2.",
        "answer": "1: 100001 (11 × 3 = 33). 2: 1001 (27 ÷ 3 = 9)."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t5",
    "topicNumber": 5,
    "term": 1,
    "title": "Rational and Non-Rational Numbers",
    "notes": [
      "A rational number can be written as p/q, where p and q are integers and q ≠ 0. Terminating and recurring decimals are rational.",
      "A non-rational (irrational) number has a decimal that neither terminates nor repeats. Examples are √2, √3 and π.",
      "The square root of a perfect square is rational (for example, √64 = 8)."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Classify each as rational or non-rational: 3/7, √11, 0.25, π, √64, 1.333…",
        "answer": "1: Rational are 3/7, 0.25, √64 (= 8), and 1.333… (= 4/3). Non-rational are √11 and π. 2: Suppose √2 = p/q in lowest terms. Then p² = 2q², so p is even. Let p = 2k. Then q² = 2k², so q is also even. This contradicts the fact that p/q is in lowest terms."
      },
      {
        "number": 2,
        "question": "Show why √2 is non-rational.",
        "answer": "1: Rational are 3/7, 0.25, √64 (= 8), and 1.333… (= 4/3). Non-rational are √11 and π. 2: Suppose √2 = p/q in lowest terms. Then p² = 2q², so p is even. Let p = 2k. Then q² = 2k², so q is also even. This contradicts the fact that p/q is in lowest terms."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t6",
    "topicNumber": 6,
    "term": 1,
    "title": "Variations",
    "notes": [
      "Direct variation: y = kx.",
      "Inverse variation: y = k/x.",
      "Joint variation: z = kxy.",
      "Partial variation: y = ax + bz (y varies partly as x and partly as z).",
      "Method: write the relationship, find the constant from the given values, then substitute the new values."
    ],
    "theory": [
      {
        "number": 1,
        "question": "y varies partly as x and partly as z, so y = ax + bz. When x = 2 and z = 1, y = 9. When x = 3 and z = 2, y = 16. Find a and b, then find y when x = 5 and z = 3.",
        "answer": "1: a = 2, b = 5, y = 25. 2: k = 3, so z = 3 × 2 × 9 = 54."
      },
      {
        "number": 2,
        "question": "z varies jointly as x and y. z = 36 when x = 3 and y = 4. Find z when x = 2 and y = 9.",
        "answer": "1: a = 2, b = 5, y = 25. 2: k = 3, so z = 3 × 2 × 9 = 54."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t7",
    "topicNumber": 7,
    "term": 1,
    "title": "Factorization",
    "notes": [
      "Common factor: ax + ay = a(x + y).",
      "Grouping: pair terms that share a common factor, then factor again.",
      "Difference of two squares: a² − b² = (a − b)(a + b).",
      "Perfect squares: a² + 2ab + b² = (a + b)² and a² − 2ab + b² = (a − b)².",
      "Note: a² − 2ab − b² does not factorise with whole-number factors."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Factorise completely: 3m + 3p + mq + pq.",
        "answer": "1: (m + p)(3 + q). 2: (a) (3x − 4)(3x + 4), (b) (a − b)²."
      },
      {
        "number": 2,
        "question": "Factorise (a) 9x² − 16 and (b) a² − 2ab + b².",
        "answer": "1: (m + p)(3 + q). 2: (a) (3x − 4)(3x + 4), (b) (a − b)²."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t8",
    "topicNumber": 8,
    "term": 1,
    "title": "Simple Equations Involving Fractions",
    "notes": [
      "Multiply every term by the LCM of the denominators to clear the fractions.",
      "Then solve as an ordinary linear equation.",
      "\"A third of a number\" is written as x/3."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Solve (3x − 2)/4 − (x + 1)/3 = 1.",
        "answer": "1: multiply by 12 to get 9x − 6 − 4x − 4 = 12, so 5x = 22 and x = 22/5 (4.4). 2: x/3 + x/4 = 14, so 7x/12 = 14 and x = 24."
      },
      {
        "number": 2,
        "question": "One-third of a number added to one-quarter of the same number gives 14. Find the number.",
        "answer": "1: multiply by 12 to get 9x − 6 − 4x − 4 = 12, so 5x = 22 and x = 22/5 (4.4). 2: x/3 + x/4 = 14, so 7x/12 = 14 and x = 24."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t9",
    "topicNumber": 9,
    "term": 1,
    "title": "Change of Subject of Formulae",
    "notes": [
      "Treat the subject like an unknown. Undo the operations in reverse order.",
      "To remove a square root, square both sides. To remove a square, take the square root."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Make r the subject of V = ⅓πr²h.",
        "answer": "1: r = √(3V/(πh)). 2: x = (y − 2)² + 3."
      },
      {
        "number": 2,
        "question": "Make x the subject of y = √(x − 3) + 2.",
        "answer": "1: r = √(3V/(πh)). 2: x = (y − 2)² + 3."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t10",
    "topicNumber": 10,
    "term": 2,
    "title": "Simultaneous Linear Equations (One or Two Variables)",
    "notes": [
      "Two linear equations in x and y are solved together to find values that satisfy both.",
      "Methods: elimination (make one variable's coefficients equal, then add or subtract), substitution (express one variable in terms of the other), graphical method, and table of values.",
      "Always check your answer in both original equations."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Solve by elimination: 2x + 3y = 12 and x − y = 1.",
        "answer": "1: x = 3, y = 2. 2: Pen ₦100, book ₦400."
      },
      {
        "number": 2,
        "question": "Adaeze bought 3 pens and 2 books for ₦1,100. Her friend bought 2 pens and 1 book for ₦600. Find the cost of one pen and one book.",
        "answer": "1: x = 3, y = 2. 2: Pen ₦100, book ₦400."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t11",
    "topicNumber": 11,
    "term": 2,
    "title": "Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "notes": [
      "For each equation, make a table of values with at least three points, then plot both lines on the same axes.",
      "The point where the lines meet gives the solution.",
      "For word problems, define two unknowns, form two equations, then solve."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Complete a table of values for y = x + 1 and y = 3 − x, for x = 0, 1, 2, 3. Plot both lines and state the point of intersection.",
        "answer": "1: The lines meet at (1, 2). 2: Son 6 years old, father 18 years old (3s + 6 = 2(s + 6))."
      },
      {
        "number": 2,
        "question": "A father is three times as old as his son. In six years, the father will be twice as old as the son. Find their present ages.",
        "answer": "1: The lines meet at (1, 2). 2: Son 6 years old, father 18 years old (3s + 6 = 2(s + 6))."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t12",
    "topicNumber": 12,
    "term": 2,
    "title": "Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "notes": [
      "Similar figures have the same shape but different sizes. Corresponding angles are equal, and corresponding sides are in the same ratio.",
      "Scale factor k = image length ÷ object length. If k > 1, the figure is enlarged. If 0 < k < 1, it is reduced.",
      "In an enlargement from a centre, each point moves away from the centre along a line, and its distance is multiplied by k."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Triangle ABC has AB = 4 cm, BC = 6 cm and CA = 8 cm. It is enlarged with a scale factor of 2.5. Find the new side lengths.",
        "answer": "1: 10 cm, 15 cm and 20 cm. 2: 10 cm by 15 cm, and the area is 150 cm²."
      },
      {
        "number": 2,
        "question": "A rectangle measuring 4 cm by 6 cm is enlarged with a scale factor of 2.5. Find the new dimensions and the area of the enlarged rectangle.",
        "answer": "1: 10 cm, 15 cm and 20 cm. 2: 10 cm by 15 cm, and the area is 150 cm²."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t13",
    "topicNumber": 13,
    "term": 2,
    "title": "Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "notes": [
      "If the length ratio is k, then lengths are multiplied by k, areas by k², and volumes by k³.",
      "For length ratio a : b, the area ratio is a² : b² and the volume ratio is a³ : b³.",
      "Scale models: real length ÷ scale denominator = model length (both in the same units)."
    ],
    "theory": [
      {
        "number": 1,
        "question": "A building 45 m high is represented by a model made to a scale of 1 : 100. Find the height of the model in centimetres.",
        "answer": "1: 45 m = 4,500 cm, and 4,500 ÷ 100 = 45 cm. 2: The length ratio is 2, so the volume ratio is 8, and the volume is 320 cm³."
      },
      {
        "number": 2,
        "question": "Two similar cylinders have heights of 4 cm and 8 cm. The smaller cylinder has a volume of 40 cm³. Find the volume of the larger cylinder.",
        "answer": "1: 45 m = 4,500 cm, and 4,500 ÷ 100 = 45 cm. 2: The length ratio is 2, so the volume ratio is 8, and the volume is 320 cm³."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t14",
    "topicNumber": 14,
    "term": 2,
    "title": "Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "notes": [
      "Triangle: ½ × base × perpendicular height.",
      "Parallelogram: base × perpendicular height.",
      "Trapezium: ½ × (sum of parallel sides) × height.",
      "Circle: area = πr², circumference = 2πr. Use π = 22/7 or π = 3.142, whichever the question gives."
    ],
    "theory": [
      {
        "number": 1,
        "question": "A circle has a radius of 14 cm. Using π = 22/7, find its circumference and its area.",
        "answer": "1: circumference 88 cm, area 616 cm². 2: 72 cm²."
      },
      {
        "number": 2,
        "question": "A trapezium has parallel sides of 10 cm and 14 cm and a perpendicular height of 6 cm. Find its area.",
        "answer": "1: circumference 88 cm, area 616 cm². 2: 72 cm²."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t15",
    "topicNumber": 15,
    "term": 2,
    "title": "Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "notes": [
      "Area of a sector = (θ/360) × πr².",
      "Arc length = (θ/360) × 2πr.",
      "Word problems often combine shapes. For example, a path around a circular garden is the difference between two circular areas.",
      "For quantitative aptitude, split a complex shape into simpler ones."
    ],
    "theory": [
      {
        "number": 1,
        "question": "A circular garden of radius 10.5 m is surrounded by a path 1.5 m wide. Using π = 22/7, find the area of the path.",
        "answer": "1: The outer radius is 12 m, so the area is 22/7 × (144 − 110.25) ≈ 106.07 m². 2: r² = 196, so r = 14 cm."
      },
      {
        "number": 2,
        "question": "A sector of area 77 cm² has an angle of 45°. Using π = 22/7, find its radius.",
        "answer": "1: The outer radius is 12 m, so the area is 22/7 × (144 − 110.25) ≈ 106.07 m². 2: r² = 196, so r = 14 cm."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t16",
    "topicNumber": 16,
    "term": 2,
    "title": "Trigonometry (Sine, Cosine and Tangent, Applications)",
    "notes": [
      "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.",
      "Special values: sin 30° = ½, cos 60° = ½, sin 60° = cos 30° = √3/2, tan 45° = 1, tan 60° = √3.",
      "Use Pythagoras' theorem to find a missing side when two sides are known."
    ],
    "theory": [
      {
        "number": 1,
        "question": "In a right triangle, the hypotenuse is 12 cm and one acute angle is 40°. Find the adjacent side. (cos 40° = 0.7660)",
        "answer": "1: 12 × 0.7660 = 9.19 cm. 2: 10 × 0.8660 = 8.66 m."
      },
      {
        "number": 2,
        "question": "A 10 m ladder leans against a wall, making an angle of 60° with the ground. How high up the wall does it reach? (sin 60° = 0.8660)",
        "answer": "1: 12 × 0.7660 = 9.19 cm. 2: 10 × 0.8660 = 8.66 m."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t17",
    "topicNumber": 17,
    "term": 2,
    "title": "Angles of Elevation and Depression",
    "notes": [
      "Angle of elevation: the angle measured upward from the horizontal, when looking up at an object.",
      "Angle of depression: the angle measured downward from the horizontal, when looking down at an object.",
      "The angle of depression from A to B equals the angle of elevation from B to A (alternate angles).",
      "Draw a diagram first, then use tan: height = distance × tan(angle). Add the observer's height if the question gives it."
    ],
    "theory": [
      {
        "number": 1,
        "question": "The top of a building is 50 m high. The angle of depression to a car on the ground is 25°. Find the distance from the base of the building to the car. (tan 25° = 0.4663)",
        "answer": "1: 50 ÷ 0.4663 ≈ 107.2 m. 2: 1.6 + 25 × 0.8391 ≈ 22.6 m."
      },
      {
        "number": 2,
        "question": "An observer whose eyes are 1.6 m above the ground sees the top of a mast at an angle of elevation of 40°. The observer is 25 m from the mast. Find the height of the mast. (tan 40° = 0.8391)",
        "answer": "1: 50 ÷ 0.4663 ≈ 107.2 m. 2: 1.6 + 25 × 0.8391 ≈ 22.6 m."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t18",
    "topicNumber": 18,
    "term": 3,
    "title": "Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "notes": [
      "Use only a ruler and a compass (a pencil is also needed).",
      "Construct 90° with a perpendicular at a point, then bisect it to get 45°.",
      "Construct an equilateral triangle (which gives 60°), then bisect the 60° angle to get 30°.",
      "To copy an angle: draw an arc at the vertex, draw the same arc at the new point, and transfer the span between the arc's two intersections.",
      "Simple shapes: square, rectangle, rhombus and parallelogram."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe the steps for constructing a 30° angle using a ruler and a compass.",
        "answer": "1: Draw a base line, construct an equilateral triangle (arcs of equal radius from each end), and bisect one 60° angle. 2: Draw a 5 cm line, construct 60° with a compass, mark 5 cm along both arms, and join the two far points with arcs of 5 cm."
      },
      {
        "number": 2,
        "question": "Construct a rhombus with sides of 5 cm and an angle of 60°. Describe each step.",
        "answer": "1: Draw a base line, construct an equilateral triangle (arcs of equal radius from each end), and bisect one 60° angle. 2: Draw a 5 cm line, construct 60° with a compass, mark 5 cm along both arms, and join the two far points with arcs of 5 cm."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t19",
    "topicNumber": 19,
    "term": 3,
    "title": "Measures of Central Tendency (Mean, Median, Mode, Range)",
    "notes": [
      "Mean = sum of values ÷ number of values. For a frequency table, mean = Σfx ÷ Σf.",
      "Median = middle value after arranging the data in order. If there is an even number of values, take the average of the two middle values.",
      "Mode = the value that occurs most often.",
      "Range = largest value − smallest value."
    ],
    "theory": [
      {
        "number": 1,
        "question": "The ages of six pupils are 11, 13, 12, 15, 11 and 14. Find the mean, median, mode and range.",
        "answer": "1: mean 76 ÷ 6 ≈ 12.67, median 12.5, mode 11, range 4. 2: Σfx = 63, so the mean is 63 ÷ 20 = 3.15. The median is 3, since the 10th and 11th values are both 3. The mode is 3 and the range is 4."
      },
      {
        "number": 2,
        "question": "The scores of 20 pupils are shown in the table below. Find the mean, median, mode and range.",
        "answer": "1: mean 76 ÷ 6 ≈ 12.67, median 12.5, mode 11, range 4. 2: Σfx = 63, so the mean is 63 ÷ 20 = 3.15. The median is 3, since the 10th and 11th values are both 3. The mode is 3 and the range is 4."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t20",
    "topicNumber": 20,
    "term": 3,
    "title": "Application of Measures of Central Tendency to Analyse Information",
    "notes": [
      "Mean: best for overall performance, but strongly affected by extreme values.",
      "Median: best for skewed data, such as incomes.",
      "Mode: best for the most popular item, such as a shoe size.",
      "Range shows how spread out the data is. Use it with an average to compare two groups."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Monthly incomes (in ₦) of five workers are 20,000; 25,000; 22,000; 200,000 and 24,000. Find the mean and median. Which better represents a typical income, and why?",
        "answer": "1: The mean is ₦58,200 and the median is ₦24,000. The median is better because the ₦200,000 value pulls the mean upward. 2: Class A has the higher average but is more varied. Class B is more consistent."
      },
      {
        "number": 2,
        "question": "Class A has a mean test score of 62 and a range of 20. Class B has a mean score of 58 and a range of 6. Compare the two classes.",
        "answer": "1: The mean is ₦58,200 and the median is ₦24,000. The median is better because the ₦200,000 value pulls the mean upward. 2: Class A has the higher average but is more varied. Class B is more consistent."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-t21",
    "topicNumber": 21,
    "term": 3,
    "title": "Data Presentation (Pie Charts)",
    "notes": [
      "Sector angle = (value ÷ total) × 360°.",
      "Steps: find the total, calculate each angle, draw a circle, measure each angle with a protractor, then label and title the chart.",
      "All sector angles must add up to 360°.",
      "To find a value from an angle: value = (angle ÷ 360) × total."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Ninety pupils chose their favourite fruit: mango 30, orange 24, banana 18 and pawpaw 18. Calculate the angle for each sector.",
        "answer": "1: 120°, 96°, 72°, 72° (total 360°). 2: 135°, 90°, 75°, 60° (total 360°)."
      },
      {
        "number": 2,
        "question": "A school has 360 students: 135 take the bus, 90 walk, 75 cycle and 60 use other means. Calculate the angle for each sector and show that they total 360°.",
        "answer": "1: 120°, 96°, 72°, 72° (total 360°). 2: 135°, 90°, 75°, 60° (total 360°)."
      }
    ],
    "objectiveCount": 4
  },
  {
    "id": "jss3-full-mixed",
    "topicNumber": 22,
    "term": 3,
    "title": "Mixed Revision Practice (All Terms)",
    "notes": [
      "Integrates binary conversion, equations, mean, factorization, plane areas, pie charts, trigonometry, similar triangles, and angles of elevation."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Solve (x + 3)/2 − (x − 1)/4 = 3.",
        "answer": "1: x = 5. 2: h = 3V/(πr²). 3: 144°, 108°, 72°, 36° (total 360°). 4: x = 9 (the ratio 6 : 4 = 1.5, so 6 × 1.5 = 9)."
      },
      {
        "number": 2,
        "question": "Make h the subject of V = ⅓πr²h.",
        "answer": "1: x = 5. 2: h = 3V/(πr²). 3: 144°, 108°, 72°, 36° (total 360°). 4: x = 9 (the ratio 6 : 4 = 1.5, so 6 × 1.5 = 9)."
      },
      {
        "number": 3,
        "question": "A survey of 200 people chose their favourite drink: water 80, juice 60, soda 40 and tea 20. Calculate the angle for each sector of a pie chart.",
        "answer": "1: x = 5. 2: h = 3V/(πr²). 3: 144°, 108°, 72°, 36° (total 360°). 4: x = 9 (the ratio 6 : 4 = 1.5, so 6 × 1.5 = 9)."
      },
      {
        "number": 4,
        "question": "Two similar rectangles have dimensions 4 cm by 6 cm and 6 cm by x cm. Find x.",
        "answer": "1: x = 5. 2: h = 3V/(πr²). 3: 144°, 108°, 72°, 36° (total 360°). 4: x = 9 (the ratio 6 : 4 = 1.5, so 6 × 1.5 = 9)."
      }
    ],
    "objectiveCount": 10
  }
];

export const JSS3_MATH_FULL_CBT_QUESTIONS: CBTQuestion[] = [
  {
    "id": "jss3-full-t1-q1",
    "subjectId": "math",
    "topic": "Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Convert 1011₂ to base 10.",
    "options": [
      "9",
      "10",
      "11",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (11). Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "hint": "Base 2 (binary) uses only the digits 0 and 1. The place values from right to left are 1, 2, 4, 8, 16, 32, and so on."
  },
  {
    "id": "jss3-full-t1-q2",
    "subjectId": "math",
    "topic": "Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Express 26 in base 2.",
    "options": [
      "11010",
      "10110",
      "11100",
      "10101"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (11010). Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "hint": "Base 2 (binary) uses only the digits 0 and 1. The place values from right to left are 1, 2, 4, 8, 16, 32, and so on."
  },
  {
    "id": "jss3-full-t1-q3",
    "subjectId": "math",
    "topic": "Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Translate \"the sum of x and 5 is multiplied by 3\" into an expression.",
    "options": [
      "3x + 5",
      "3(x + 5)",
      "x + 15",
      "(x + 5)/3"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (3(x + 5)). Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "hint": "Base 2 (binary) uses only the digits 0 and 1. The place values from right to left are 1, 2, 4, 8, 16, 32, and so on."
  },
  {
    "id": "jss3-full-t1-q4",
    "subjectId": "math",
    "topic": "Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Evaluate 15 − 2 × 4 + 6 ÷ 3.",
    "options": [
      "9",
      "11",
      "13",
      "25"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (9). Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 1: Whole Numbers I (Binary Numbers, Computer Calculations, Word Problems)",
    "hint": "Base 2 (binary) uses only the digits 0 and 1. The place values from right to left are 1, 2, 4, 8, 16, 32, and so on."
  },
  {
    "id": "jss3-full-t2-q1",
    "subjectId": "math",
    "topic": "Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Simplify ½ of (2/3 + 1/6).",
    "options": [
      "5/12",
      "5/6",
      "1/3",
      "7/12"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (5/12). Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "hint": "Use BODMAS (brackets first, then indices, division and multiplication, then addition and subtraction)."
  },
  {
    "id": "jss3-full-t2-q2",
    "subjectId": "math",
    "topic": "Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "y varies directly as x, and y = 12 when x = 4. Find y when x = 7.",
    "options": [
      "21",
      "28",
      "16",
      "84"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (21). Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "hint": "Use BODMAS (brackets first, then indices, division and multiplication, then addition and subtraction)."
  },
  {
    "id": "jss3-full-t2-q3",
    "subjectId": "math",
    "topic": "Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "y varies inversely as x, and y = 6 when x = 4. Find y when x = 8.",
    "options": [
      "3",
      "12",
      "48",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (3). Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "hint": "Use BODMAS (brackets first, then indices, division and multiplication, then addition and subtraction)."
  },
  {
    "id": "jss3-full-t2-q4",
    "subjectId": "math",
    "topic": "Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Find the compound interest on ₦10,000 at 10% per annum for 2 years.",
    "options": [
      "₦2,000",
      "₦2,100",
      "₦1,000",
      "₦2,200"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (₦2,100). Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest).",
    "syllabusReference": "JSS3 Math Term 1 — Topic 2: Whole Numbers II (Brackets and Fractions, Direct and Inverse Proportion, Compound Interest)",
    "hint": "Use BODMAS (brackets first, then indices, division and multiplication, then addition and subtraction)."
  },
  {
    "id": "jss3-full-t3-q1",
    "subjectId": "math",
    "topic": "Addition and Subtraction in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "101₂ + 11₂ = ?",
    "options": [
      "1000",
      "1001",
      "110",
      "111"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (1000). Topic 3: Addition and Subtraction in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 3: Addition and Subtraction in Base 2",
    "hint": "Binary addition: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11."
  },
  {
    "id": "jss3-full-t3-q2",
    "subjectId": "math",
    "topic": "Addition and Subtraction in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "1101₂ − 110₂ = ?",
    "options": [
      "111",
      "101",
      "110",
      "100"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (111). Topic 3: Addition and Subtraction in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 3: Addition and Subtraction in Base 2",
    "hint": "Binary addition: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11."
  },
  {
    "id": "jss3-full-t3-q3",
    "subjectId": "math",
    "topic": "Addition and Subtraction in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "111₂ + 101₂ = ?",
    "options": [
      "1011",
      "1100",
      "1110",
      "10010"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (1100). Topic 3: Addition and Subtraction in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 3: Addition and Subtraction in Base 2",
    "hint": "Binary addition: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11."
  },
  {
    "id": "jss3-full-t3-q4",
    "subjectId": "math",
    "topic": "Addition and Subtraction in Base 2",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "1010₂ − 11₂ = ?",
    "options": [
      "111",
      "110",
      "101",
      "100"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (111). Topic 3: Addition and Subtraction in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 3: Addition and Subtraction in Base 2",
    "hint": "Binary addition: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11."
  },
  {
    "id": "jss3-full-t4-q1",
    "subjectId": "math",
    "topic": "Multiplication and Division in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "101₂ × 11₂ = ?",
    "options": [
      "1101",
      "1011",
      "11111",
      "1111"
    ],
    "correctIndex": 3,
    "explanation": "Official JSS3 Term 1 key: Option D (1111). Topic 4: Multiplication and Division in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 4: Multiplication and Division in Base 2",
    "hint": "Binary multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1. Multiply as in decimal, then add the shifted rows."
  },
  {
    "id": "jss3-full-t4-q2",
    "subjectId": "math",
    "topic": "Multiplication and Division in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "110₂ × 10₂ = ?",
    "options": [
      "1010",
      "1100",
      "1110",
      "1001"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (1100). Topic 4: Multiplication and Division in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 4: Multiplication and Division in Base 2",
    "hint": "Binary multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1. Multiply as in decimal, then add the shifted rows."
  },
  {
    "id": "jss3-full-t4-q3",
    "subjectId": "math",
    "topic": "Multiplication and Division in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "1100₂ ÷ 11₂ = ?",
    "options": [
      "11",
      "101",
      "100",
      "110"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (100). Topic 4: Multiplication and Division in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 4: Multiplication and Division in Base 2",
    "hint": "Binary multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1. Multiply as in decimal, then add the shifted rows."
  },
  {
    "id": "jss3-full-t4-q4",
    "subjectId": "math",
    "topic": "Multiplication and Division in Base 2",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "1111₂ ÷ 101₂ = ?",
    "options": [
      "10",
      "11",
      "111",
      "101"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (11). Topic 4: Multiplication and Division in Base 2.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 4: Multiplication and Division in Base 2",
    "hint": "Binary multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1. Multiply as in decimal, then add the shifted rows."
  },
  {
    "id": "jss3-full-t5-q1",
    "subjectId": "math",
    "topic": "Rational and Non-Rational Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which of these is non-rational?",
    "options": [
      "0.5",
      "√9",
      "√5",
      "2/3"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (√5). Topic 5: Rational and Non-Rational Numbers.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 5: Rational and Non-Rational Numbers",
    "hint": "A rational number can be written as p/q, where p and q are integers and q ≠ 0. Terminating and recurring decimals are rational."
  },
  {
    "id": "jss3-full-t5-q2",
    "subjectId": "math",
    "topic": "Rational and Non-Rational Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which of these is rational?",
    "options": [
      "π",
      "√7",
      "0.125",
      "√2"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (0.125). Topic 5: Rational and Non-Rational Numbers.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 5: Rational and Non-Rational Numbers",
    "hint": "A rational number can be written as p/q, where p and q are integers and q ≠ 0. Terminating and recurring decimals are rational."
  },
  {
    "id": "jss3-full-t5-q3",
    "subjectId": "math",
    "topic": "Rational and Non-Rational Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "√(16/25) = ?",
    "options": [
      "2/5",
      "4/5",
      "16/25",
      "5/4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (4/5). Topic 5: Rational and Non-Rational Numbers.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 5: Rational and Non-Rational Numbers",
    "hint": "A rational number can be written as p/q, where p and q are integers and q ≠ 0. Terminating and recurring decimals are rational."
  },
  {
    "id": "jss3-full-t5-q4",
    "subjectId": "math",
    "topic": "Rational and Non-Rational Numbers",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The recurring decimal 0.666… as a fraction is:",
    "options": [
      "3/2",
      "2/3",
      "6/10",
      "0.06"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (2/3). Topic 5: Rational and Non-Rational Numbers.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 5: Rational and Non-Rational Numbers",
    "hint": "A rational number can be written as p/q, where p and q are integers and q ≠ 0. Terminating and recurring decimals are rational."
  },
  {
    "id": "jss3-full-t6-q1",
    "subjectId": "math",
    "topic": "Variations",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "y varies directly as x, and y = 10 when x = 2. Find y when x = 5.",
    "options": [
      "25",
      "20",
      "15",
      "50"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (25). Topic 6: Variations.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 6: Variations",
    "hint": "Direct variation: y = kx."
  },
  {
    "id": "jss3-full-t6-q2",
    "subjectId": "math",
    "topic": "Variations",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "z varies inversely as t, and z = 4 when t = 3. Find z when t = 6.",
    "options": [
      "4",
      "2",
      "8",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (2). Topic 6: Variations.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 6: Variations",
    "hint": "Direct variation: y = kx."
  },
  {
    "id": "jss3-full-t6-q3",
    "subjectId": "math",
    "topic": "Variations",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "y varies jointly as x and z. y = 24 when x = 2 and z = 3. Find y when x = 3 and z = 5.",
    "options": [
      "45",
      "60",
      "30",
      "90"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (60). Topic 6: Variations.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 6: Variations",
    "hint": "Direct variation: y = kx."
  },
  {
    "id": "jss3-full-t6-q4",
    "subjectId": "math",
    "topic": "Variations",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "p varies directly as q and inversely as r. p = 8 when q = 4 and r = 2. Find p when q = 6 and r = 3.",
    "options": [
      "6",
      "12",
      "8",
      "16"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (8). Topic 6: Variations.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 6: Variations",
    "hint": "Direct variation: y = kx."
  },
  {
    "id": "jss3-full-t7-q1",
    "subjectId": "math",
    "topic": "Factorization",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Factorise ax + ay.",
    "options": [
      "a(x + y)",
      "x(a + y)",
      "a(x − y)",
      "ax(y)"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (a(x + y)). Topic 7: Factorization.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 7: Factorization",
    "hint": "Common factor: ax + ay = a(x + y)."
  },
  {
    "id": "jss3-full-t7-q2",
    "subjectId": "math",
    "topic": "Factorization",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Factorise a² − b².",
    "options": [
      "(a − b)²",
      "(a + b)²",
      "(a − b)(a + b)",
      "a(a − b)"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C ((a − b)(a + b)). Topic 7: Factorization.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 7: Factorization",
    "hint": "Common factor: ax + ay = a(x + y)."
  },
  {
    "id": "jss3-full-t7-q3",
    "subjectId": "math",
    "topic": "Factorization",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Factorise x² + 5x + 6.",
    "options": [
      "(x + 1)(x + 6)",
      "(x + 2)(x + 3)",
      "(x − 2)(x − 3)",
      "(x + 5)(x + 1)"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B ((x + 2)(x + 3)). Topic 7: Factorization.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 7: Factorization",
    "hint": "Common factor: ax + ay = a(x + y)."
  },
  {
    "id": "jss3-full-t7-q4",
    "subjectId": "math",
    "topic": "Factorization",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Factorise 4p² − 9q².",
    "options": [
      "(2p − 3q)(2p + 3q)",
      "(4p − 9q)(p + q)",
      "(2p − 9q)(2p + q)",
      "(2p + 3q)²"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A ((2p − 3q)(2p + 3q)). Topic 7: Factorization.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 7: Factorization",
    "hint": "Common factor: ax + ay = a(x + y)."
  },
  {
    "id": "jss3-full-t8-q1",
    "subjectId": "math",
    "topic": "Simple Equations Involving Fractions",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "x/2 + x/3 = 10.",
    "options": [
      "12",
      "10",
      "6",
      "20"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (12). Topic 8: Simple Equations Involving Fractions.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 8: Simple Equations Involving Fractions",
    "hint": "Multiply every term by the LCM of the denominators to clear the fractions."
  },
  {
    "id": "jss3-full-t8-q2",
    "subjectId": "math",
    "topic": "Simple Equations Involving Fractions",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "(2x − 1)/3 = 5.",
    "options": [
      "7",
      "8",
      "16",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (8). Topic 8: Simple Equations Involving Fractions.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 8: Simple Equations Involving Fractions",
    "hint": "Multiply every term by the LCM of the denominators to clear the fractions."
  },
  {
    "id": "jss3-full-t8-q3",
    "subjectId": "math",
    "topic": "Simple Equations Involving Fractions",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "x/4 − 1 = 2.",
    "options": [
      "3",
      "12",
      "8",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (12). Topic 8: Simple Equations Involving Fractions.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 8: Simple Equations Involving Fractions",
    "hint": "Multiply every term by the LCM of the denominators to clear the fractions."
  },
  {
    "id": "jss3-full-t8-q4",
    "subjectId": "math",
    "topic": "Simple Equations Involving Fractions",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "(x + 1)/2 = (x − 1)/3.",
    "options": [
      "5",
      "−5",
      "1",
      "−1"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (−5). Topic 8: Simple Equations Involving Fractions.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 8: Simple Equations Involving Fractions",
    "hint": "Multiply every term by the LCM of the denominators to clear the fractions."
  },
  {
    "id": "jss3-full-t9-q1",
    "subjectId": "math",
    "topic": "Change of Subject of Formulae",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Make x the subject of y = 3x + 2.",
    "options": [
      "x = (y − 2)/3",
      "x = 3y − 2",
      "x = (y + 2)/3",
      "x = y/3 − 2"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (x = (y − 2)/3). Topic 9: Change of Subject of Formulae.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 9: Change of Subject of Formulae",
    "hint": "Treat the subject like an unknown. Undo the operations in reverse order."
  },
  {
    "id": "jss3-full-t9-q2",
    "subjectId": "math",
    "topic": "Change of Subject of Formulae",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Make t the subject of v = u + at.",
    "options": [
      "t = v/(u + a)",
      "t = (v − u)/a",
      "t = (v + u)/a",
      "t = a(v − u)"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 1 key: Option B (t = (v − u)/a). Topic 9: Change of Subject of Formulae.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 9: Change of Subject of Formulae",
    "hint": "Treat the subject like an unknown. Undo the operations in reverse order."
  },
  {
    "id": "jss3-full-t9-q3",
    "subjectId": "math",
    "topic": "Change of Subject of Formulae",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Make r the subject of A = πr².",
    "options": [
      "r = A/π",
      "r = √(Aπ)",
      "r = √(A/π)",
      "r = A²/π"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 1 key: Option C (r = √(A/π)). Topic 9: Change of Subject of Formulae.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 9: Change of Subject of Formulae",
    "hint": "Treat the subject like an unknown. Undo the operations in reverse order."
  },
  {
    "id": "jss3-full-t9-q4",
    "subjectId": "math",
    "topic": "Change of Subject of Formulae",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Make a the subject of A = ½h(a + b).",
    "options": [
      "a = 2A/h − b",
      "a = A/h − b",
      "a = 2A − b/h",
      "a = (A − hb)/2"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 1 key: Option A (a = 2A/h − b). Topic 9: Change of Subject of Formulae.",
    "syllabusReference": "JSS3 Math Term 1 — Topic 9: Change of Subject of Formulae",
    "hint": "Treat the subject like an unknown. Undo the operations in reverse order."
  },
  {
    "id": "jss3-full-t10-q1",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations (One or Two Variables)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "x + y = 5 and x − y = 1.",
    "options": [
      "x = 3, y = 2",
      "x = 2, y = 3",
      "x = 4, y = 1",
      "x = 5, y = 0"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (x = 3, y = 2). Topic 10: Simultaneous Linear Equations (One or Two Variables).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 10: Simultaneous Linear Equations (One or Two Variables)",
    "hint": "Two linear equations in x and y are solved together to find values that satisfy both."
  },
  {
    "id": "jss3-full-t10-q2",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations (One or Two Variables)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "2x + y = 8 and x − y = 1.",
    "options": [
      "x = 2, y = 4",
      "x = 3, y = 2",
      "x = 4, y = 0",
      "x = 1, y = 6"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (x = 3, y = 2). Topic 10: Simultaneous Linear Equations (One or Two Variables).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 10: Simultaneous Linear Equations (One or Two Variables)",
    "hint": "Two linear equations in x and y are solved together to find values that satisfy both."
  },
  {
    "id": "jss3-full-t10-q3",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations (One or Two Variables)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "3x − 2y = 4 and x + y = 3.",
    "options": [
      "x = 2, y = 1",
      "x = 1, y = 2",
      "x = 3, y = 0",
      "x = 0, y = 3"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (x = 2, y = 1). Topic 10: Simultaneous Linear Equations (One or Two Variables).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 10: Simultaneous Linear Equations (One or Two Variables)",
    "hint": "Two linear equations in x and y are solved together to find values that satisfy both."
  },
  {
    "id": "jss3-full-t10-q4",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations (One or Two Variables)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The sum of two numbers is 30 and their difference is 6. Find the larger number.",
    "options": [
      "12",
      "18",
      "24",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (18). Topic 10: Simultaneous Linear Equations (One or Two Variables).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 10: Simultaneous Linear Equations (One or Two Variables)",
    "hint": "Two linear equations in x and y are solved together to find values that satisfy both."
  },
  {
    "id": "jss3-full-t11-q1",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The lines x + y = 4 and x − y = 0 intersect at:",
    "options": [
      "(2, 2)",
      "(4, 0)",
      "(1, 3)",
      "(0, 4)"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A ((2, 2)). Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "hint": "For each equation, make a table of values with at least three points, then plot both lines on the same axes."
  },
  {
    "id": "jss3-full-t11-q2",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The lines y = 2x and y = x + 3 intersect at:",
    "options": [
      "(3, 6)",
      "(1, 2)",
      "(2, 4)",
      "(6, 3)"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A ((3, 6)). Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "hint": "For each equation, make a table of values with at least three points, then plot both lines on the same axes."
  },
  {
    "id": "jss3-full-t11-q3",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "One number is three times another, and their sum is 24. The smaller number is:",
    "options": [
      "4",
      "6",
      "8",
      "18"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (6). Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "hint": "For each equation, make a table of values with at least three points, then plot both lines on the same axes."
  },
  {
    "id": "jss3-full-t11-q4",
    "subjectId": "math",
    "topic": "Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Adult tickets cost ₦500 and child tickets cost ₦200. Ten people paid ₦3,800 in total. How many adults were there?",
    "options": [
      "4",
      "6",
      "7",
      "8"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (6). Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 11: Simultaneous Linear Equations II (Graphical Method and Problem Solving)",
    "hint": "For each equation, make a table of values with at least three points, then plot both lines on the same axes."
  },
  {
    "id": "jss3-full-t12-q1",
    "subjectId": "math",
    "topic": "Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A side of 4 cm is enlarged to 10 cm. The scale factor is:",
    "options": [
      "2",
      "2.5",
      "0.4",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (2.5). Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "hint": "Similar figures have the same shape but different sizes. Corresponding angles are equal, and corresponding sides are in the same ratio."
  },
  {
    "id": "jss3-full-t12-q2",
    "subjectId": "math",
    "topic": "Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "An object of length 12 cm is reduced by a scale factor of 1/3. The image length is:",
    "options": [
      "4 cm",
      "36 cm",
      "9 cm",
      "3 cm"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (4 cm). Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "hint": "Similar figures have the same shape but different sizes. Corresponding angles are equal, and corresponding sides are in the same ratio."
  },
  {
    "id": "jss3-full-t12-q3",
    "subjectId": "math",
    "topic": "Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A triangle has sides 3 cm, 4 cm and 5 cm. A similar triangle has a side of 9 cm corresponding to the 3 cm side. Its longest side is:",
    "options": [
      "12 cm",
      "15 cm",
      "20 cm",
      "25 cm"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (15 cm). Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "hint": "Similar figures have the same shape but different sizes. Corresponding angles are equal, and corresponding sides are in the same ratio."
  },
  {
    "id": "jss3-full-t12-q4",
    "subjectId": "math",
    "topic": "Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which statement about similar figures is true?",
    "options": [
      "Corresponding angles are not equal",
      "Corresponding sides are equal",
      "Corresponding angles are equal and corresponding sides are in the same ratio",
      "Their areas are always equal"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 2 key: Option C (Corresponding angles are equal and corresponding sides are in the same ratio). Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 12: Geometry I (Similar Shapes, Enlargements and Scale Factor)",
    "hint": "Similar figures have the same shape but different sizes. Corresponding angles are equal, and corresponding sides are in the same ratio."
  },
  {
    "id": "jss3-full-t13-q1",
    "subjectId": "math",
    "topic": "Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Two similar solids have a length ratio of 2 : 3. The ratio of their areas is:",
    "options": [
      "2 : 3",
      "4 : 9",
      "8 : 27",
      "9 : 4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (4 : 9). Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "hint": "If the length ratio is k, then lengths are multiplied by k, areas by k², and volumes by k³."
  },
  {
    "id": "jss3-full-t13-q2",
    "subjectId": "math",
    "topic": "Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Two similar cubes have edges of 2 cm and 4 cm. The ratio of their volumes is:",
    "options": [
      "1 : 2",
      "1 : 4",
      "1 : 8",
      "1 : 16"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 2 key: Option C (1 : 8). Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "hint": "If the length ratio is k, then lengths are multiplied by k, areas by k², and volumes by k³."
  },
  {
    "id": "jss3-full-t13-q3",
    "subjectId": "math",
    "topic": "Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Two similar cones have heights of 3 cm and 6 cm. The smaller cone has a volume of 27 cm³. The volume of the larger cone is:",
    "options": [
      "54 cm³",
      "108 cm³",
      "216 cm³",
      "81 cm³"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 2 key: Option C (216 cm³). Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "hint": "If the length ratio is k, then lengths are multiplied by k, areas by k², and volumes by k³."
  },
  {
    "id": "jss3-full-t13-q4",
    "subjectId": "math",
    "topic": "Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Two similar figures have areas of 16 cm² and 36 cm². Their length ratio is:",
    "options": [
      "4 : 9",
      "2 : 3",
      "3 : 2",
      "16 : 36"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (2 : 3). Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 13: Geometry II (Lengths, Areas and Volumes of Similar Figures)",
    "hint": "If the length ratio is k, then lengths are multiplied by k, areas by k², and volumes by k³."
  },
  {
    "id": "jss3-full-t14-q1",
    "subjectId": "math",
    "topic": "Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A triangle has a base of 10 cm and a height of 6 cm. Its area is:",
    "options": [
      "60 cm²",
      "30 cm²",
      "16 cm²",
      "20 cm²"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (30 cm²). Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "hint": "Triangle: ½ × base × perpendicular height."
  },
  {
    "id": "jss3-full-t14-q2",
    "subjectId": "math",
    "topic": "Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A parallelogram has a base of 8 cm and a height of 5 cm. Its area is:",
    "options": [
      "13 cm²",
      "26 cm²",
      "40 cm²",
      "20 cm²"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 2 key: Option C (40 cm²). Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "hint": "Triangle: ½ × base × perpendicular height."
  },
  {
    "id": "jss3-full-t14-q3",
    "subjectId": "math",
    "topic": "Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A trapezium has parallel sides of 4 cm and 8 cm and a height of 5 cm. Its area is:",
    "options": [
      "60 cm²",
      "30 cm²",
      "15 cm²",
      "20 cm²"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (30 cm²). Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "hint": "Triangle: ½ × base × perpendicular height."
  },
  {
    "id": "jss3-full-t14-q4",
    "subjectId": "math",
    "topic": "Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "A circle has a radius of 7 cm. Using π = 22/7, its area is:",
    "options": [
      "44 cm²",
      "88 cm²",
      "154 cm²",
      "616 cm²"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 2 key: Option C (154 cm²). Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 14: Area of Plane Figures I (Triangles, Parallelogram, Trapezium, Circles)",
    "hint": "Triangle: ½ × base × perpendicular height."
  },
  {
    "id": "jss3-full-t15-q1",
    "subjectId": "math",
    "topic": "Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A sector has an angle of 60° and a radius of 21 cm. Using π = 22/7, its area is:",
    "options": [
      "231 cm²",
      "462 cm²",
      "154 cm²",
      "115.5 cm²"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (231 cm²). Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "hint": "Area of a sector = (θ/360) × πr²."
  },
  {
    "id": "jss3-full-t15-q2",
    "subjectId": "math",
    "topic": "Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A sector has an angle of 90° and a radius of 14 cm. Using π = 22/7, its arc length is:",
    "options": [
      "22 cm",
      "44 cm",
      "11 cm",
      "88 cm"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (22 cm). Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "hint": "Area of a sector = (θ/360) × πr²."
  },
  {
    "id": "jss3-full-t15-q3",
    "subjectId": "math",
    "topic": "Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A circle has a diameter of 14 cm. Using π = 22/7, its area is:",
    "options": [
      "44 cm²",
      "154 cm²",
      "616 cm²",
      "22 cm²"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (154 cm²). Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "hint": "Area of a sector = (θ/360) × πr²."
  },
  {
    "id": "jss3-full-t15-q4",
    "subjectId": "math",
    "topic": "Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "A sector has an angle of 120° and a radius of 6 cm. Using π = 3.14, its area is:",
    "options": [
      "37.68 cm²",
      "18.84 cm²",
      "113.04 cm²",
      "56.52 cm²"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (37.68 cm²). Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 15: Area of Plane Figures II (Sectors, Word Problems, Quantitative Aptitude)",
    "hint": "Area of a sector = (θ/360) × πr²."
  },
  {
    "id": "jss3-full-t16-q1",
    "subjectId": "math",
    "topic": "Trigonometry (Sine, Cosine and Tangent, Applications)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "In a right triangle, the opposite side to angle θ is 5 cm and the hypotenuse is 13 cm. sin θ = ?",
    "options": [
      "12/13",
      "5/13",
      "5/12",
      "13/5"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (5/13). Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications)",
    "hint": "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent."
  },
  {
    "id": "jss3-full-t16-q2",
    "subjectId": "math",
    "topic": "Trigonometry (Sine, Cosine and Tangent, Applications)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "tan 60° = ?",
    "options": [
      "½",
      "√3",
      "1",
      "√3/2"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (√3). Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications)",
    "hint": "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent."
  },
  {
    "id": "jss3-full-t16-q3",
    "subjectId": "math",
    "topic": "Trigonometry (Sine, Cosine and Tangent, Applications)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "If cos θ = 3/5, then sin θ = ?",
    "options": [
      "4/5",
      "3/4",
      "5/4",
      "4/3"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (4/5). Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications)",
    "hint": "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent."
  },
  {
    "id": "jss3-full-t16-q4",
    "subjectId": "math",
    "topic": "Trigonometry (Sine, Cosine and Tangent, Applications)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The hypotenuse of a right triangle is 10 cm, and one angle is 30°. The side opposite the 30° angle is:",
    "options": [
      "5 cm",
      "5√3 cm",
      "10 cm",
      "8.66 cm"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (5 cm). Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications).",
    "syllabusReference": "JSS3 Math Term 2 — Topic 16: Trigonometry (Sine, Cosine and Tangent, Applications)",
    "hint": "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent."
  },
  {
    "id": "jss3-full-t17-q1",
    "subjectId": "math",
    "topic": "Angles of Elevation and Depression",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The angle of elevation to the top of a tower is 45° from a point 30 m from its base. The height of the tower is:",
    "options": [
      "30 m",
      "15 m",
      "60 m",
      "30√2 m"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (30 m). Topic 17: Angles of Elevation and Depression.",
    "syllabusReference": "JSS3 Math Term 2 — Topic 17: Angles of Elevation and Depression",
    "hint": "Angle of elevation: the angle measured upward from the horizontal, when looking up at an object."
  },
  {
    "id": "jss3-full-t17-q2",
    "subjectId": "math",
    "topic": "Angles of Elevation and Depression",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "From the top of a 20 m cliff, the angle of depression to a boat is 30°. The horizontal distance from the cliff to the boat is:",
    "options": [
      "20 m",
      "20√3 m",
      "10√3 m",
      "40 m"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (20√3 m). Topic 17: Angles of Elevation and Depression.",
    "syllabusReference": "JSS3 Math Term 2 — Topic 17: Angles of Elevation and Depression",
    "hint": "Angle of elevation: the angle measured upward from the horizontal, when looking up at an object."
  },
  {
    "id": "jss3-full-t17-q3",
    "subjectId": "math",
    "topic": "Angles of Elevation and Depression",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The angle of depression of an object from a point equals the angle of elevation of that point from the object.",
    "options": [
      "True",
      "False"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 2 key: Option A (True). Topic 17: Angles of Elevation and Depression.",
    "syllabusReference": "JSS3 Math Term 2 — Topic 17: Angles of Elevation and Depression",
    "hint": "Angle of elevation: the angle measured upward from the horizontal, when looking up at an object."
  },
  {
    "id": "jss3-full-t17-q4",
    "subjectId": "math",
    "topic": "Angles of Elevation and Depression",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The angle of elevation to the top of a pole is 60° from a point 15 m from its base. The height of the pole is:",
    "options": [
      "15 m",
      "15√3 m",
      "15/√3 m",
      "30 m"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 2 key: Option B (15√3 m). Topic 17: Angles of Elevation and Depression.",
    "syllabusReference": "JSS3 Math Term 2 — Topic 17: Angles of Elevation and Depression",
    "hint": "Angle of elevation: the angle measured upward from the horizontal, when looking up at an object."
  },
  {
    "id": "jss3-full-t18-q1",
    "subjectId": "math",
    "topic": "Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The angle obtained by bisecting a right angle is:",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (45°). Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "hint": "Use only a ruler and a compass (a pencil is also needed)."
  },
  {
    "id": "jss3-full-t18-q2",
    "subjectId": "math",
    "topic": "Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The 60° angle used to construct a 30° angle is obtained by constructing:",
    "options": [
      "a square",
      "an equilateral triangle",
      "a kite",
      "a rectangle"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (an equilateral triangle). Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "hint": "Use only a ruler and a compass (a pencil is also needed)."
  },
  {
    "id": "jss3-full-t18-q3",
    "subjectId": "math",
    "topic": "Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The instruments needed for construction are:",
    "options": [
      "a ruler and a protractor only",
      "a ruler and a compass",
      "a set square and a calculator",
      "a compass only"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (a ruler and a compass). Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "hint": "Use only a ruler and a compass (a pencil is also needed)."
  },
  {
    "id": "jss3-full-t18-q4",
    "subjectId": "math",
    "topic": "Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which shape has four equal sides and four right angles?",
    "options": [
      "rhombus",
      "square",
      "kite",
      "parallelogram"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (square). Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 18: Construction (45°, 30°, Copying Angles, Simple Plane Shapes)",
    "hint": "Use only a ruler and a compass (a pencil is also needed)."
  },
  {
    "id": "jss3-full-t19-q1",
    "subjectId": "math",
    "topic": "Measures of Central Tendency (Mean, Median, Mode, Range)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The mean of 2, 4, 6, 8 and 10 is:",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (6). Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range)",
    "hint": "Mean = sum of values ÷ number of values. For a frequency table, mean = Σfx ÷ Σf."
  },
  {
    "id": "jss3-full-t19-q2",
    "subjectId": "math",
    "topic": "Measures of Central Tendency (Mean, Median, Mode, Range)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The median of 3, 7, 2, 9 and 5 is:",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (5). Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range)",
    "hint": "Mean = sum of values ÷ number of values. For a frequency table, mean = Σfx ÷ Σf."
  },
  {
    "id": "jss3-full-t19-q3",
    "subjectId": "math",
    "topic": "Measures of Central Tendency (Mean, Median, Mode, Range)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The mode of 1, 2, 2, 3, 3, 3 and 4 is:",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (3). Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range)",
    "hint": "Mean = sum of values ÷ number of values. For a frequency table, mean = Σfx ÷ Σf."
  },
  {
    "id": "jss3-full-t19-q4",
    "subjectId": "math",
    "topic": "Measures of Central Tendency (Mean, Median, Mode, Range)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The range of 12, 5, 9 and 20 is:",
    "options": [
      "8",
      "15",
      "12",
      "20"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (15). Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 19: Measures of Central Tendency (Mean, Median, Mode, Range)",
    "hint": "Mean = sum of values ÷ number of values. For a frequency table, mean = Σfx ÷ Σf."
  },
  {
    "id": "jss3-full-t20-q1",
    "subjectId": "math",
    "topic": "Application of Measures of Central Tendency to Analyse Information",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The best measure to find the most frequently sold shoe size is the:",
    "options": [
      "mean",
      "median",
      "mode",
      "range"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 3 key: Option C (mode). Topic 20: Application of Measures of Central Tendency to Analyse Information.",
    "syllabusReference": "JSS3 Math Term 3 — Topic 20: Application of Measures of Central Tendency to Analyse Information",
    "hint": "Mean: best for overall performance, but strongly affected by extreme values."
  },
  {
    "id": "jss3-full-t20-q2",
    "subjectId": "math",
    "topic": "Application of Measures of Central Tendency to Analyse Information",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which average is most affected by one very large value?",
    "options": [
      "mode",
      "median",
      "mean",
      "range"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 3 key: Option C (mean). Topic 20: Application of Measures of Central Tendency to Analyse Information.",
    "syllabusReference": "JSS3 Math Term 3 — Topic 20: Application of Measures of Central Tendency to Analyse Information",
    "hint": "Mean: best for overall performance, but strongly affected by extreme values."
  },
  {
    "id": "jss3-full-t20-q3",
    "subjectId": "math",
    "topic": "Application of Measures of Central Tendency to Analyse Information",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The mean of five numbers is 12. A sixth number, 18, is added. The new mean is:",
    "options": [
      "12",
      "13",
      "14",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (13). Topic 20: Application of Measures of Central Tendency to Analyse Information.",
    "syllabusReference": "JSS3 Math Term 3 — Topic 20: Application of Measures of Central Tendency to Analyse Information",
    "hint": "Mean: best for overall performance, but strongly affected by extreme values."
  },
  {
    "id": "jss3-full-t20-q4",
    "subjectId": "math",
    "topic": "Application of Measures of Central Tendency to Analyse Information",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The range of a data set is 0 when:",
    "options": [
      "all values are equal",
      "all values are different",
      "the mode is 0",
      "the median is 0"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Term 3 key: Option A (all values are equal). Topic 20: Application of Measures of Central Tendency to Analyse Information.",
    "syllabusReference": "JSS3 Math Term 3 — Topic 20: Application of Measures of Central Tendency to Analyse Information",
    "hint": "Mean: best for overall performance, but strongly affected by extreme values."
  },
  {
    "id": "jss3-full-t21-q1",
    "subjectId": "math",
    "topic": "Data Presentation (Pie Charts)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "In a pie chart, a sector of 90° represents 40 students. The total number of students is:",
    "options": [
      "120",
      "160",
      "80",
      "360"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (160). Topic 21: Data Presentation (Pie Charts).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 21: Data Presentation (Pie Charts)",
    "hint": "Sector angle = (value ÷ total) × 360°."
  },
  {
    "id": "jss3-full-t21-q2",
    "subjectId": "math",
    "topic": "Data Presentation (Pie Charts)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The angle for 25% of the data is:",
    "options": [
      "45°",
      "60°",
      "90°",
      "100°"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 3 key: Option C (90°). Topic 21: Data Presentation (Pie Charts).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 21: Data Presentation (Pie Charts)",
    "hint": "Sector angle = (value ÷ total) × 360°."
  },
  {
    "id": "jss3-full-t21-q3",
    "subjectId": "math",
    "topic": "Data Presentation (Pie Charts)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "A pie chart represents 60 pupils. A sector of 150° represents:",
    "options": [
      "20 pupils",
      "25 pupils",
      "30 pupils",
      "15 pupils"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Term 3 key: Option B (25 pupils). Topic 21: Data Presentation (Pie Charts).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 21: Data Presentation (Pie Charts)",
    "hint": "Sector angle = (value ÷ total) × 360°."
  },
  {
    "id": "jss3-full-t21-q4",
    "subjectId": "math",
    "topic": "Data Presentation (Pie Charts)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The sum of all the sector angles in a pie chart is:",
    "options": [
      "180°",
      "270°",
      "360°",
      "90°"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Term 3 key: Option C (360°). Topic 21: Data Presentation (Pie Charts).",
    "syllabusReference": "JSS3 Math Term 3 — Topic 21: Data Presentation (Pie Charts)",
    "hint": "Sector angle = (value ÷ total) × 360°."
  },
  {
    "id": "jss3-full-mixed-q1",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Convert 1110₂ to base 10.",
    "options": [
      "12",
      "13",
      "14",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Mixed Revision key: Option C (14).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q2",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Solve 4x − 7 = 2x + 9.",
    "options": [
      "4",
      "8",
      "16",
      "−8"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Mixed Revision key: Option B (8).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q3",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The mean of 3, 5, 7 and x is 6. Find x.",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Mixed Revision key: Option C (9).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q4",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Factorise x² − 49.",
    "options": [
      "(x − 7)²",
      "(x − 7)(x + 7)",
      "(x − 49)(x + 1)",
      "(x + 7)²"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Mixed Revision key: Option B ((x − 7)(x + 7)).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q5",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The area of a triangle with base 12 cm and height 9 cm is:",
    "options": [
      "54 cm²",
      "108 cm²",
      "21 cm²",
      "36 cm²"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Mixed Revision key: Option A (54 cm²).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q6",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "A sector of 72° represents 20 pupils. The total number of pupils is:",
    "options": [
      "100",
      "80",
      "90",
      "110"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Mixed Revision key: Option A (100).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q7",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "If sin θ = 0.6, then cos θ = ?",
    "options": [
      "0.8",
      "0.6",
      "0.4",
      "1.2"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Mixed Revision key: Option A (0.8).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q8",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Two similar triangles have an area ratio of 9 : 16. The ratio of their corresponding sides is:",
    "options": [
      "3 : 4",
      "9 : 16",
      "4 : 3",
      "81 : 256"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Mixed Revision key: Option A (3 : 4).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q9",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Solve simultaneously: x + 2y = 8 and x − y = 2.",
    "options": [
      "(4, 2)",
      "(2, 4)",
      "(6, 1)",
      "(3, 2.5)"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Mixed Revision key: Option A ((4, 2)).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  },
  {
    "id": "jss3-full-mixed-q10",
    "subjectId": "math",
    "topic": "Mixed BECE Revision",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The angle of elevation to the top of a tower is 30° from a point 30 m from the base. The height of the tower is:",
    "options": [
      "15 m",
      "30 m",
      "17.32 m",
      "60 m"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Mixed Revision key: Option C (17.32 m).",
    "syllabusReference": "JSS3 Math — Mixed Revision Practice",
    "hint": "Combine algebraic, geometric, trigonometric, and statistical rules from Terms 1–3."
  }
];

export const JSS3_MATH_FULL_CBT_EXAMS: CBTExamConfig[] = [
  {
    id: 'jss3-math-full-master',
    title: 'JSS 3 Mathematics Master BECE/WAEC Bank (All 3 Terms · 94 Qs)',
    code: 'MTH-JSS3-ALL',
    level: 'JSS3',
    subject: 'Mathematics',
    category: 'Mathematics',
    durationMinutes: 75,
    totalQuestions: JSS3_MATH_FULL_CBT_QUESTIONS.length,
    passingPercentage: 65,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Complete JSS3 Mathematics scheme across Terms 1, 2, 3, plus Mixed BECE Revision.',
      'Covers Base 2 operations, Compound Interest, Variations, Factorization, Simultaneous Equations, Similarity, Sectors, Trigonometry, Elevation/Depression, Construction, Statistics & Pie Charts.'
    ],
    revisedNotesBrief: '21 Topics + Mixed Revision · 94 Objective Qs · 46 Theory Prompts covering all three terms of JSS3 Mathematics.',
    questions: JSS3_MATH_FULL_CBT_QUESTIONS,
  },
  {
    id: 'jss3-math-term1',
    title: 'JSS 3 Mathematics Term 1 CBT (Topics 1–9 · 36 Qs)',
    code: 'MTH-JSS3-T1',
    level: 'JSS3',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 1,
    durationMinutes: 35,
    totalQuestions: 36,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Covers Binary arithmetic, Proportion, Compound Interest, Rational/Irrational numbers, Variations, Factorization, Fractions in Equations & Change of Subject.'],
    revisedNotesBrief: 'Term 1 (Topics 1–9): Base 2 (+,−,×,÷), Direct/Inverse/Joint Variation, Factorization, Algebraic Fractions, Formula Transposition.',
    questions: JSS3_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss3-full-t([1-9])-/.test(q.id)),
  },
  {
    id: 'jss3-math-term2',
    title: 'JSS 3 Mathematics Term 2 CBT (Topics 10–17 · 32 Qs)',
    code: 'MTH-JSS3-T2',
    level: 'JSS3',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 2,
    durationMinutes: 35,
    totalQuestions: 32,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Covers Simultaneous Equations, Similar Shapes (k, k², k³), Area of Plane Figures & Sectors, Trigonometry (SOH CAH TOA), and Angles of Elevation/Depression.'],
    revisedNotesBrief: 'Term 2 (Topics 10–17): Simultaneous equations, scale factor enlargement, areas & sectors, sine/cosine/tangent, elevation & depression.',
    questions: JSS3_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss3-full-t(1[0-7])-/.test(q.id)),
  },
  {
    id: 'jss3-math-term3-mixed',
    title: 'JSS 3 Mathematics Term 3 & Mixed Revision CBT (26 Qs)',
    code: 'MTH-JSS3-T3',
    level: 'JSS3',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 3,
    durationMinutes: 30,
    totalQuestions: 26,
    passingPercentage: 65,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Covers Construction (45°, 30°), Mean/Median/Mode/Range, Pie Charts, and full 10-question BECE Mixed Revision.'],
    revisedNotesBrief: 'Term 3 (Topics 18–21) + Mixed Revision: Geometric construction, central tendency analysis, pie chart sectors, and cross-term exam practice.',
    questions: JSS3_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss3-full-t(1[89]|2[01])-/.test(q.id) || q.id.startsWith('jss3-full-mixed-')),
  },
];

export const JSS3_MATH_FULL_LESSON_TOPICS: JSSLessonTopic[] = JSS3_MATH_FULL_TOPICS.map((t) => ({
  id: t.id,
  file: `assets/aistudio/JSS3_Mathematics_Notes_and_Questions_8accb881.md#topic-${t.topicNumber}`,
  title: `Term ${t.term} Topic ${t.topicNumber}: ${t.title}`,
  level: 'JSS3',
  term: t.term,
  recommendedWeek: t.topicNumber,
  summary: t.notes.join(' '),
  keyFormulas: t.notes,
  workedExamples: t.theory.slice(0, 1).map((th) => ({
    problem: `Worked Practice: ${th.question}`,
    solution: th.answer,
  })),
  teacherGuide: `JSS3 Term ${t.term} scheme topic (${t.objectiveCount} CBT objective Qs + ${t.theory.length} theory prompts). Download source: ${JSS3_MATH_FULL_SOURCE_PATH}`,
  practiceQuestions: t.theory.map((th) => ({
    question: `Theory ${th.number}: ${th.question}`,
    answer: th.answer,
  })),
  weeklySchedule: [
    {
      term: t.term,
      weekNumber: Math.min(12, Math.max(1, ((t.topicNumber - 1) % 9) + 1)),
      weekTitle: `Topic ${t.topicNumber}: ${t.title}`,
      focusSubtopics: t.notes.slice(0, 4),
      weeklyObjective: `Master ${t.title} for BECE / WAEC readiness.`,
      teachingActivities: ['Notes walkthrough', 'Theory problem solving', 'TestDriller CBT drill'],
      weeklyAssignment: t.theory.map((th) => th.question).join(' | '),
      status: t.term === 1 ? 'completed' : t.term === 2 ? 'current' : 'upcoming',
    },
  ],
}));
