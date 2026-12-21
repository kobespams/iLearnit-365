import { CBTExamConfig, CBTQuestion, JSSLessonTopic } from '../types';

export const JSS1_MATH_FULL_SOURCE_PATH =
  '/assets/aistudio/JSS1_Mathematics_Full_Notes_and_Exercises_46b8d913.md';

export interface StructuredMathTopic {
  id: string;
  topicNumber: number;
  term: 1 | 2 | 3;
  title: string;
  notes: string[];
  workedExamples: { problem: string; solution: string }[];
  theory: { number: number; question: string; answer: string }[];
  objectiveCount: number;
}

export const JSS1_MATH_FULL_TOPICS: StructuredMathTopic[] = [
  {
    "id": "jss1-full-t1",
    "topicNumber": 1,
    "term": 1,
    "title": "Whole Numbers",
    "notes": [
      "Whole numbers are the numbers 0, 1, 2, 3, 4, and so on, without fractions or negatives. Every digit in a number has a place value, which depends on its position.",
      "Place values from right to left: units, tens, hundreds, thousands, ten thousands, hundred thousands, millions.",
      "2 is in the units place, value 2.",
      "6 is in the tens place, value 60.",
      "3 is in the hundreds place, value 300.",
      "5 is in the thousands place, value 5 000.",
      "4 is in the ten thousands place, value 40 000.",
      "Ordering. To compare numbers, first compare the number of digits. The number with more digits is larger. If the digits are the same, compare from the left. For example, 4 521 > 4 512 because the hundreds digits are equal, and 5 > 4 in the tens... more precisely, compare 4 521 and 4 512: the first three digits match, so compare the units: 1 > 2 is false, so 4 521 is larger by digit comparison of the tens and units: 2 = 1? Work from left: 4 = 4, 5 = 5, 2 = 1? No, 2 > 1, so 4 521 is larger.",
      "Closure: adding or multiplying two whole numbers gives a whole number (3 + 5 = 8).",
      "Commutative: 7 + 3 = 3 + 7, and 4 × 5 = 5 × 4.",
      "Associative: (2 + 3) + 4 = 2 + (3 + 4).",
      "Distributive: 3 × (4 + 2) = 3 × 4 + 3 × 2.",
      "Identity: 0 is the additive identity (n + 0 = n), and 1 is the multiplicative identity (n × 1 = n)."
    ],
    "workedExamples": [
      {
        "problem": "Example 1: Place value",
        "solution": "In 45 362:"
      },
      {
        "problem": "Example 2: Writing in words",
        "solution": "2 040 506 is read as: two million, forty thousand, five hundred and six."
      },
      {
        "problem": "Example 3: Expanded form",
        "solution": "5 407 = 5 000 + 400 + 7."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Write 3 504 020 in words.",
        "answer": "Three million, five hundred and four thousand and twenty"
      },
      {
        "number": 2,
        "question": "Arrange 5 412, 5 124, 4 512 and 5 421 in descending order.",
        "answer": "5 421, 5 412, 5 124, 4 512"
      },
      {
        "number": 3,
        "question": "Round 78 463 to the nearest thousand and to the nearest ten.",
        "answer": "78 000 and 78 460"
      },
      {
        "number": 4,
        "question": "Verify the commutative property of addition using 12 and 15.",
        "answer": "12 + 15 = 27 = 15 + 12"
      },
      {
        "number": 5,
        "question": "Write 60 705 in expanded form.",
        "answer": "60 000 + 700 + 5"
      },
      {
        "number": 6,
        "question": "Explain the difference between a whole number and a natural number.",
        "answer": "Natural numbers start at 1; whole numbers start at 0"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t2",
    "topicNumber": 2,
    "term": 1,
    "title": "Least Common Multiple (LCM)",
    "notes": [
      "A multiple of a number is the product of that number and a whole number. The LCM of two or more numbers is the smallest number that is a multiple of all of them.",
      "1. Listing multiples: list the multiples of each number and find the first common one.",
      "2. Prime factorisation: write each number as a product of primes. Take each prime at its highest power and multiply.",
      "3. Division method: divide by common primes until no further division is possible, then multiply the divisors and the remaining numbers.",
      "8 = 2³",
      "12 = 2² × 3",
      "20 = 2² × 5",
      "Highest powers: 2³, 3, 5. LCM = 8 × 3 × 5 = 120."
    ],
    "workedExamples": [
      {
        "problem": "Example 1: Listing",
        "solution": "LCM of 4 and 6. Multiples of 4: 4, 8, 12, 16. Multiples of 6: 6, 12, 18. The first common multiple is 12."
      },
      {
        "problem": "Example 2: Prime factorisation",
        "solution": "LCM of 8, 12 and 20."
      },
      {
        "problem": "Example 3: Word problem. Two bells ring every 12 minutes and every 18 minutes. They ring together at 8:00 am. When will they next ring together?",
        "solution": "LCM(12, 18) = 36 minutes. Next ring: 8:36 am."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Find the LCM of 12, 15 and 20.",
        "answer": "60"
      },
      {
        "number": 2,
        "question": "Use prime factorisation to find the LCM of 36 and 48.",
        "answer": "2⁴ × 3² = 144"
      },
      {
        "number": 3,
        "question": "Two bells ring every 15 minutes and every 20 minutes. They ring together at 9:00 am. When will they next ring together?",
        "answer": "10:00 am"
      },
      {
        "number": 4,
        "question": "Find the smallest number that is exactly divisible by 4, 6 and 9.",
        "answer": "36"
      },
      {
        "number": 5,
        "question": "Three traffic lights change every 30 seconds, 45 seconds and 60 seconds. After how many minutes will they change together again?",
        "answer": "LCM = 180 s = 3 minutes"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t3",
    "topicNumber": 3,
    "term": 1,
    "title": "Highest Common Factor (HCF)",
    "notes": [
      "A factor of a number divides it exactly. The HCF of two or more numbers is the largest number that divides all of them exactly.",
      "1. Listing factors: list all factors of each number and pick the largest common one.",
      "2. Prime factorisation: take the common prime factors at their lowest powers and multiply them.",
      "3. Division method: divide by common primes repeatedly until the numbers have no common factor, then multiply the divisors.",
      "36 = 2² × 3²",
      "48 = 2⁴ × 3",
      "60 = 2² × 3 × 5",
      "Common primes at lowest power: 2² and 3. HCF = 4 × 3 = 12."
    ],
    "workedExamples": [
      {
        "problem": "Example 1: Listing",
        "solution": "HCF of 18 and 24. Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Common factors: 1, 2, 3, 6. HCF = 6."
      },
      {
        "problem": "Example 2: Prime factorisation",
        "solution": "HCF of 36, 48 and 60."
      },
      {
        "problem": "Example 3: Word problem. A trader has 36 bags of rice and 48 bags of beans. She wants to pack them into the largest number of identical bundles, with no leftovers. How many bundles?",
        "solution": "HCF(36, 48) = 12 bundles. Each bundle has 3 bags of rice and 4 bags of beans."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Find the HCF of 30 and 45.",
        "answer": "15"
      },
      {
        "number": 2,
        "question": "Find the HCF of 42, 56 and 70.",
        "answer": "14"
      },
      {
        "number": 3,
        "question": "A farmer has 48 yams and 60 tubers of cassava. She makes identical heaps, each with the same mix, using all the items. What is the largest number of heaps, and what is in each heap?",
        "answer": "12 heaps, each with 4 yams and 5 tubers"
      },
      {
        "number": 4,
        "question": "Use prime factorisation to find the HCF of 84 and 132.",
        "answer": "2² × 3 = 12"
      },
      {
        "number": 5,
        "question": "Two ribbons of length 36 m and 45 m are cut into equal pieces of the longest possible length. What is the length of each piece?",
        "answer": "9 m"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t4",
    "topicNumber": 4,
    "term": 1,
    "title": "Counting in Base 2",
    "notes": [
      "Our everyday number system is base 10 (decimal), because it uses ten digits (0 to 9). The binary system is base 2. It uses only two digits, 0 and 1. Computers and digital devices use binary because electronic circuits can be either on (1) or off (0).",
      "In base 2, place values are powers of 2, read from right to left: 1, 2, 4, 8, 16, 32, 64, and so on.",
      "To read a binary number, multiply each digit by its place value and add the results.",
      "1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 8 + 0 + 2 + 1 = 11.",
      "0 = 0, 1 = 1, 2 = 10, 3 = 11, 4 = 100, 5 = 101, 6 = 110, 7 = 111.",
      "The rule: add 1 to the rightmost digit. If it is already 1, write 0 and carry 1 to the left."
    ],
    "workedExamples": [
      {
        "problem": "Example 1: Reading 1011₂",
        "solution": ""
      },
      {
        "problem": "Example 2: Counting from 0 to 7 in binary",
        "solution": ""
      },
      {
        "problem": "Example 3: Digits needed",
        "solution": "To write 15 in binary, we need four digits: 1111. Three digits can represent at most 7 (111₂). So the number of binary digits grows as numbers grow."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Write the binary numbers from 0 to 15 in a table.",
        "answer": "0000 to 1111"
      },
      {
        "number": 2,
        "question": "Explain why computers use base 2 rather than base 10.",
        "answer": "Electronic circuits have two states, on and off"
      },
      {
        "number": 3,
        "question": "State the place values of the first five digits of a binary number from the right.",
        "answer": "1, 2, 4, 8, 16"
      },
      {
        "number": 4,
        "question": "Convert 1011₂ to base 10, showing the place values.",
        "answer": "11"
      },
      {
        "number": 5,
        "question": "List the binary numbers from 1100 to 10000 in order.",
        "answer": "1100, 1101, 1110, 1111, 10000"
      },
      {
        "number": 6,
        "question": "Explain the difference between a bit and a byte.",
        "answer": "A bit is one binary digit; a byte is eight bits"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t5",
    "topicNumber": 5,
    "term": 1,
    "title": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "notes": [
      "To convert a base 10 number to binary, use the division-by-2 method:",
      "1. Divide the number by 2 and write down the remainder.",
      "2. Divide the quotient by 2 and write down the remainder.",
      "3. Repeat until the quotient is 0.",
      "4. Write the remainders from the last to the first. That is the binary number.",
      "13 ÷ 2 = 6 remainder 1",
      "6 ÷ 2 = 3 remainder 0",
      "3 ÷ 2 = 1 remainder 1",
      "1 ÷ 2 = 0 remainder 1",
      "Reading upward: 1101.",
      "Check: 8 + 4 + 0 + 1 = 13. ✓"
    ],
    "workedExamples": [
      {
        "problem": "Example 1: Convert 13 to binary",
        "solution": ""
      },
      {
        "problem": "Example 2: Convert 25 to binary",
        "solution": "25 → 11001. Check: 16 + 8 + 0 + 0 + 1 = 25. ✓"
      },
      {
        "problem": "Example 3: Convert 37 to binary",
        "solution": "37 → 100101. Check: 32 + 0 + 4 + 0 + 1 = 37. ✓"
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Convert 37 to binary using the division method. Show all steps.",
        "answer": "100101"
      },
      {
        "number": 2,
        "question": "Convert 52 to binary and check your answer.",
        "answer": "110100"
      },
      {
        "number": 3,
        "question": "Convert 100 to binary.",
        "answer": "1100100"
      },
      {
        "number": 4,
        "question": "Convert 255 to binary. What do you notice?",
        "answer": "11111111, eight 1s, the largest 8-bit number"
      },
      {
        "number": 5,
        "question": "Explain, in your own words, why the remainders are read from bottom to top.",
        "answer": "The first remainder is the least significant digit, so it goes on the right"
      },
      {
        "number": 6,
        "question": "A student writes 45 as 110101 in binary. Is this correct? Show your check.",
        "answer": "No. 110101 = 53. The correct form of 45 is 101101"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t6",
    "topicNumber": 6,
    "term": 1,
    "title": "Fractions I (Types of Fractions and Simplification)",
    "notes": [
      "A fraction represents part of a whole. It has a numerator (top) and a denominator (bottom).",
      "Proper fraction: numerator is smaller than the denominator (3/4).",
      "Improper fraction: numerator is equal to or larger than the denominator (9/4).",
      "Mixed number: a whole number and a proper fraction together (2¼).",
      "Unit fraction: numerator is 1 (1/5).",
      "Mixed to improper: 2¾ = (2 × 4 + 3)/4 = 11/4.",
      "Improper to mixed: 17/5 = 3 with remainder 2, so 3⅖.",
      "Simplifying means dividing the numerator and the denominator by their HCF.",
      "18/24: HCF is 6, so 18/24 = 3/4."
    ],
    "workedExamples": [
      {
        "problem": "Example 1. Is 9/4 proper or improper?",
        "solution": "Improper, because 9 > 4."
      },
      {
        "problem": "Example 2",
        "solution": "Simplify 36/48. HCF is 12, so 36/48 = 3/4."
      },
      {
        "problem": "Example 3",
        "solution": "Write 3⅗ as an improper fraction. (3 × 5 + 3)/5 = 18/5."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Classify each as proper, improper or mixed: 7/3, 5/8, 4⅔, 9/9, 1/2.",
        "answer": "7/3 improper; 5/8 proper; 4⅔ mixed; 9/9 improper; 1/2 proper"
      },
      {
        "number": 2,
        "question": "Simplify 48/72 to its lowest terms.",
        "answer": "2/3"
      },
      {
        "number": 3,
        "question": "Convert 23/6 to a mixed number.",
        "answer": "3 5/6"
      },
      {
        "number": 4,
        "question": "Convert 4⅞ to an improper fraction.",
        "answer": "39/8"
      },
      {
        "number": 5,
        "question": "A bag contains 3/4 of a bag of rice. Is this a proper fraction? Explain.",
        "answer": "Yes, 3 is less than 4"
      },
      {
        "number": 6,
        "question": "Write three fractions equivalent to 2/5 and three equivalent to 6/8, then simplify each.",
        "answer": "For 2/5: 4/10, 6/15, 8/20. For 6/8: its simplest form is 3/4, and equivalents include 9/12 and 12/16"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t7",
    "topicNumber": 7,
    "term": 1,
    "title": "Fractions II (Equivalent Fractions and Comparison)",
    "notes": [
      "Equivalent fractions have the same value but different numerators and denominators. Multiply or divide the numerator and denominator by the same non-zero number.",
      "2/3 = 4/6 = 6/9 = 8/12.",
      "Same denominator: the bigger numerator gives the bigger fraction. 5/9 > 4/9.",
      "Same numerator: the smaller denominator gives the bigger fraction. 3/4 > 3/7.",
      "Different denominators: use the LCM of the denominators, or cross-multiply. Compare a/b and c/d by checking a × d and b × c."
    ],
    "workedExamples": [
      {
        "problem": "Example 1. Which is larger, 2/3 or 3/4?",
        "solution": "Cross-multiply: 2 × 4 = 8 and 3 × 3 = 9. Since 9 > 8, 3/4 is larger. (Using LCM 12: 8/12 and 9/12.)"
      },
      {
        "problem": "Example 2",
        "solution": "Arrange 2/3, 3/5 and 5/8 in ascending order. Decimal values: 0.667, 0.6, 0.625. Order: 3/5, 5/8, 2/3."
      },
      {
        "problem": "Example 3",
        "solution": "Write 3/5 with denominator 20. Multiply top and bottom by 4: 12/20."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Find three fractions equivalent to 5/6.",
        "answer": "10/12, 15/18, 20/24"
      },
      {
        "number": 2,
        "question": "Use the LCM method to compare 5/8 and 7/12.",
        "answer": "5/8 = 15/24 and 7/12 = 14/24, so 5/8 is larger"
      },
      {
        "number": 3,
        "question": "Arrange 4/5, 3/4 and 7/10 in descending order.",
        "answer": "4/5, 3/4, 7/10"
      },
      {
        "number": 4,
        "question": "A pupil says 1/3 is bigger than 1/2 because 3 is less than 2. Is this correct? Explain.",
        "answer": "No. 1/3 is smaller than 1/2, because when the numerators are equal, the larger denominator gives the smaller fraction"
      },
      {
        "number": 5,
        "question": "Ada ate 2/5 of a cake and Bola ate 3/8. Who ate more?",
        "answer": "2/5 = 0.4 and 3/8 = 0.375, so Ada ate more"
      },
      {
        "number": 6,
        "question": "Replace the box with a number to make the fractions equal: 3/7 = □/21.",
        "answer": "3/7 = 9/21, so the box is 9"
      }
    ],
    "objectiveCount": 10
  },
  {
    "id": "jss1-full-t8",
    "topicNumber": 8,
    "term": 1,
    "title": "Basic Operations on Whole Numbers",
    "notes": [
      "The four basic operations are addition, subtraction, multiplication and division. The order of operations is BODMAS (Brackets, Of, Division and Multiplication from left to right, then Addition and Subtraction from left to right).",
      "Addition with carrying. Add the units first. If the total is 10 or more, write the units digit and carry the tens digit to the next column.",
      "486 + 275: units 6 + 5 = 11, write 1 carry 1; tens 8 + 7 + 1 = 16, write 6 carry 1; hundreds 4 + 2 + 1 = 7. Answer 761.",
      "Subtraction with borrowing. If the top digit is smaller, borrow 10 from the next column.",
      "703 − 285: borrow to get 13 − 5 = 8; then 9 − 8 = 1; then 6 − 2 = 4. Answer 418.",
      "Multiplication. 345 × 12 = 345 × 10 + 345 × 2 = 3 450 + 690 = 4 140.",
      "Division. 1 008 ÷ 14 = 72, since 14 × 72 = 1 008."
    ],
    "workedExamples": [
      {
        "problem": "Example: word problem",
        "solution": "A trader bought 24 bags of rice at ₦1 000 each and sold them at ₦1 250 each. Profit per bag = ₦250. Total profit = 24 × 250 = ₦6 000."
      }
    ],
    "theory": [
      {
        "number": 1,
        "question": "Add 4 698 and 3 275 using the column method, showing carrying.",
        "answer": "7 973"
      },
      {
        "number": 2,
        "question": "Subtract 5 081 from 9 245, showing borrowing.",
        "answer": "4 164"
      },
      {
        "number": 3,
        "question": "Multiply 236 by 25 using long multiplication.",
        "answer": "5 900"
      },
      {
        "number": 4,
        "question": "Divide 1 764 by 21 and check your answer.",
        "answer": "84; check 21 × 84 = 1 764"
      },
      {
        "number": 5,
        "question": "A shop sells 15 crates of soft drinks. Each crate has 24 bottles. How many bottles are sold? If each bottle costs ₦150, how much is the total?",
        "answer": "360 bottles; ₦54 000"
      },
      {
        "number": 6,
        "question": "Simplify 20 + 6 × (8 − 3) ÷ 5 using BODMAS.",
        "answer": "20 + 6 × 5 ÷ 5 = 20 + 6 = 26"
      }
    ],
    "objectiveCount": 10
  }
];

export const JSS1_MATH_FULL_CBT_QUESTIONS: CBTQuestion[] = [
  {
    "id": "jss1-full-t1-q1",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "In 45 362, the place value of 3 is:",
    "options": [
      "3",
      "30",
      "300",
      "3 000"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (300). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q2",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Two million, forty thousand, five hundred and six is written as:",
    "options": [
      "2 040 506",
      "2 004 056",
      "240 506",
      "20 040 506"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (2 040 506). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q3",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is the largest?",
    "options": [
      "9 876",
      "9 867",
      "9 786",
      "9 678"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (9 876). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q4",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "7 + (3 + 2) = (7 + 3) + 2 illustrates the:",
    "options": [
      "commutative property",
      "associative property",
      "distributive property",
      "identity property"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (associative property). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q5",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The expanded form of 5 407 is:",
    "options": [
      "5 000 + 400 + 7",
      "5 000 + 40 + 7",
      "500 + 40 + 7",
      "5 000 + 400 + 70"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (5 000 + 400 + 7). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q6",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The smallest number among 3 210, 3 102, 3 021 and 3 201 is:",
    "options": [
      "3 210",
      "3 102",
      "3 021",
      "3 201"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (3 021). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q7",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "4 567 rounded to the nearest hundred is:",
    "options": [
      "4 500",
      "4 600",
      "4 560",
      "5 000"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (4 600). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q8",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The additive identity is:",
    "options": [
      "0",
      "1",
      "10",
      "−1"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (0). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q9",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The digit 8 in 8 530 represents:",
    "options": [
      "8",
      "80",
      "800",
      "8 000"
    ],
    "correctIndex": 3,
    "explanation": "Official JSS1 Mathematics worked key: Option D (8 000). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t1-q10",
    "subjectId": "math",
    "topic": "Whole Numbers",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which of these is NOT a whole number?",
    "options": [
      "0",
      "15",
      "−3",
      "100"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (−3). Review Topic 1: Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 1: Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 1: Whole Numbers."
  },
  {
    "id": "jss1-full-t2-q1",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The LCM of 2 and 5 is:",
    "options": [
      "2",
      "7",
      "10",
      "20"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (10). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q2",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The LCM of 3 and 4 is:",
    "options": [
      "7",
      "12",
      "24",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (12). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q3",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The LCM of 6 and 8 is:",
    "options": [
      "14",
      "48",
      "24",
      "2"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (24). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q4",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The LCM of 5, 10 and 15 is:",
    "options": [
      "15",
      "30",
      "150",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (30). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q5",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The LCM of 9 and 12 is:",
    "options": [
      "3",
      "18",
      "36",
      "108"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (36). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q6",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The LCM of 4, 6 and 8 is:",
    "options": [
      "12",
      "24",
      "48",
      "96"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (24). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q7",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The LCM of 12 and 16 is:",
    "options": [
      "24",
      "36",
      "48",
      "96"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (48). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q8",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The LCM of 7 and 3 is:",
    "options": [
      "10",
      "21",
      "3",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (21). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q9",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Two lights flash every 4 seconds and every 6 seconds. After how many seconds will they flash together?",
    "options": [
      "2",
      "10",
      "12",
      "24"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (12). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t2-q10",
    "subjectId": "math",
    "topic": "Least Common Multiple (LCM)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The LCM of 1 and 9 is:",
    "options": [
      "1",
      "9",
      "10",
      "8"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (9). Review Topic 2: Least Common Multiple (LCM).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 2: Least Common Multiple (LCM)",
    "hint": "Apply key concept from JSS1 Topic 2: Least Common Multiple (LCM)."
  },
  {
    "id": "jss1-full-t3-q1",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The HCF of 8 and 12 is:",
    "options": [
      "2",
      "4",
      "8",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (4). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q2",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The HCF of 15 and 20 is:",
    "options": [
      "5",
      "3",
      "10",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (5). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q3",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The HCF of 18 and 27 is:",
    "options": [
      "3",
      "6",
      "9",
      "54"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (9). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q4",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The HCF of 21, 28 and 35 is:",
    "options": [
      "1",
      "7",
      "14",
      "35"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (7). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q5",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The HCF of 9 and 10 is:",
    "options": [
      "1",
      "9",
      "10",
      "90"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (1). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q6",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The largest number that divides 24 and 36 exactly is:",
    "options": [
      "6",
      "8",
      "12",
      "72"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (12). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q7",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The largest square tile that can cover a floor 60 cm by 84 cm without cutting is:",
    "options": [
      "6 cm",
      "12 cm",
      "24 cm",
      "4 cm"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (12 cm). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q8",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The HCF of 16, 24 and 40 is:",
    "options": [
      "2",
      "4",
      "8",
      "16"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (8). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q9",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which pair has an HCF of 1?",
    "options": [
      "(4, 6)",
      "(8, 15)",
      "(10, 20)",
      "(9, 12)"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B ((8, 15)). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t3-q10",
    "subjectId": "math",
    "topic": "Highest Common Factor (HCF)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The HCF of 12 and 16 is:",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (4). Review Topic 3: Highest Common Factor (HCF).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 3: Highest Common Factor (HCF)",
    "hint": "Apply key concept from JSS1 Topic 3: Highest Common Factor (HCF)."
  },
  {
    "id": "jss1-full-t4-q1",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The binary number 1001 is equal to:",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (9). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q2",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The binary number that comes after 1011 is:",
    "options": [
      "1010",
      "1100",
      "1101",
      "1110"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1100). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q3",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The number of binary digits needed to write 15 is:",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (4). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q4",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which of these is a valid binary number?",
    "options": [
      "1021",
      "1101",
      "2011",
      "1112"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1101). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q5",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The value of 1111₂ in base 10 is:",
    "options": [
      "7",
      "14",
      "15",
      "16"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (15). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q6",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The value of 100₂ in base 10 is:",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (4). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q7",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The value of 1010₂ in base 10 is:",
    "options": [
      "8",
      "10",
      "12",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (10). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q8",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "1000₂ + 1₂ equals:",
    "options": [
      "1000",
      "1001",
      "1010",
      "1100"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1001). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q9",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The largest number among 1011, 1101, 1110 and 1001 is:",
    "options": [
      "1011",
      "1101",
      "1110",
      "1001"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (1110). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t4-q10",
    "subjectId": "math",
    "topic": "Counting in Base 2",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The number of different values that can be shown with three binary digits is:",
    "options": [
      "3",
      "6",
      "8",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (8). Review Topic 4: Counting in Base 2.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 4: Counting in Base 2",
    "hint": "Apply key concept from JSS1 Topic 4: Counting in Base 2."
  },
  {
    "id": "jss1-full-t5-q1",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The binary form of 13 is:",
    "options": [
      "1101",
      "1011",
      "1110",
      "1111"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (1101). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q2",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The binary form of 25 is:",
    "options": [
      "10101",
      "11001",
      "11100",
      "10011"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (11001). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q3",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The binary form of 19 is:",
    "options": [
      "10011",
      "11011",
      "10101",
      "11110"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (10011). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q4",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The binary form of 8 is:",
    "options": [
      "100",
      "1000",
      "1100",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1000). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q5",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The binary form of 31 is:",
    "options": [
      "11110",
      "11111",
      "10111",
      "11011"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (11111). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q6",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The binary form of 6 is:",
    "options": [
      "101",
      "110",
      "011",
      "111"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (110). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q7",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The binary form of 10 is:",
    "options": [
      "1100",
      "1010",
      "1001",
      "0101"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1010). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q8",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The binary form of 9 is:",
    "options": [
      "1001",
      "1010",
      "1100",
      "1110"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (1001). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q9",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The binary form of 14 is:",
    "options": [
      "1011",
      "1101",
      "1110",
      "1111"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (1110). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t5-q10",
    "subjectId": "math",
    "topic": "Conversion of Base 10 Numerals to Binary (Step by Step)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The binary form of 36 is:",
    "options": [
      "100010",
      "100100",
      "100110",
      "101100"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (100100). Review Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)",
    "hint": "Apply key concept from JSS1 Topic 5: Conversion of Base 10 Numerals to Binary (Step by Step)."
  },
  {
    "id": "jss1-full-t6-q1",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The fraction 9/4 is:",
    "options": [
      "proper",
      "improper",
      "mixed",
      "unit"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (improper). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q2",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Simplify 18/24:",
    "options": [
      "3/4",
      "2/3",
      "6/8",
      "9/12"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (3/4). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q3",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The mixed number for 17/5 is:",
    "options": [
      "2⅖",
      "3⅖",
      "3⅕",
      "4⅕"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (3⅖). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q4",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Write 2¾ as an improper fraction:",
    "options": [
      "11/4",
      "8/3",
      "7/4",
      "9/4"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (11/4). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q5",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which is a unit fraction?",
    "options": [
      "2/5",
      "1/5",
      "5/1",
      "5/2"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (1/5). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q6",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which fraction is proper?",
    "options": [
      "7/3",
      "5/5",
      "3/8",
      "9/2"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (3/8). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q7",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Simplify 36/60:",
    "options": [
      "3/5",
      "2/3",
      "6/10",
      "4/5"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (3/5). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q8",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which fraction is in its simplest form?",
    "options": [
      "6/8",
      "9/12",
      "5/7",
      "4/16"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (5/7). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q9",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Write 3⅗ as an improper fraction:",
    "options": [
      "18/5",
      "15/5",
      "21/5",
      "12/5"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (18/5). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t6-q10",
    "subjectId": "math",
    "topic": "Fractions I (Types of Fractions and Simplification)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The denominator of 5/9 is:",
    "options": [
      "5",
      "9",
      "14",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (9). Review Topic 6: Fractions I (Types of Fractions and Simplification).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 6: Fractions I (Types of Fractions and Simplification)",
    "hint": "Apply key concept from JSS1 Topic 6: Fractions I (Types of Fractions and Simplification)."
  },
  {
    "id": "jss1-full-t7-q1",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which fraction is equivalent to 2/3?",
    "options": [
      "4/6",
      "3/4",
      "2/5",
      "5/6"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (4/6). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q2",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is larger, 3/4 or 5/7?",
    "options": [
      "5/7",
      "3/4",
      "they are equal",
      "cannot be compared"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (3/4). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q3",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which fraction is equivalent to 3/5 with denominator 20?",
    "options": [
      "9/20",
      "12/20",
      "15/20",
      "6/20"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (12/20). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q4",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Arrange 1/2, 2/3 and 3/5 from smallest to largest.",
    "options": [
      "1/2, 3/5, 2/3",
      "2/3, 3/5, 1/2",
      "3/5, 1/2, 2/3",
      "1/2, 2/3, 3/5"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (1/2, 3/5, 2/3). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q5",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which is smaller, 5/9 or 5/12?",
    "options": [
      "5/9",
      "5/12",
      "they are equal",
      "cannot be compared"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (5/12). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q6",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which fraction is equivalent to 6/8?",
    "options": [
      "3/4",
      "2/3",
      "4/5",
      "5/6"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (3/4). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q7",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "Which is larger, 7/10 or 3/4?",
    "options": [
      "7/10",
      "3/4",
      "equal",
      "cannot tell"
    ],
    "correctIndex": 1,
    "explanation": "Convert to a common denominator (LCM = 20): 7/10 = 14/20 (0.70) and 3/4 = 15/20 (0.75). Therefore 3/4 is larger than 7/10. (Note: answer corrected from source typo.)",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q8",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "4/9 is equivalent to:",
    "options": [
      "8/18",
      "6/18",
      "12/18",
      "4/18"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (8/18). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q9",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which fraction is the smallest?",
    "options": [
      "1/3",
      "1/4",
      "1/5",
      "1/2"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (1/5). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t7-q10",
    "subjectId": "math",
    "topic": "Fractions II (Equivalent Fractions and Comparison)",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "Which is equal to 2/5?",
    "options": [
      "4/10",
      "2/10",
      "5/2",
      "3/5"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (4/10). Review Topic 7: Fractions II (Equivalent Fractions and Comparison).",
    "syllabusReference": "JSS1 Math Term 1 — Topic 7: Fractions II (Equivalent Fractions and Comparison)",
    "hint": "Apply key concept from JSS1 Topic 7: Fractions II (Equivalent Fractions and Comparison)."
  },
  {
    "id": "jss1-full-t8-q1",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "345 × 12 equals:",
    "options": [
      "4 040",
      "4 140",
      "3 450",
      "4 240"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (4 140). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q2",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "1 008 ÷ 14 equals:",
    "options": [
      "62",
      "72",
      "82",
      "64"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (72). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q3",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "15 − 2 × 4 + 6 ÷ 3 equals:",
    "options": [
      "9",
      "11",
      "13",
      "25"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (9). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q4",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Easy",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "486 + 275 equals:",
    "options": [
      "751",
      "761",
      "671",
      "861"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (761). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q5",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "703 − 285 equals:",
    "options": [
      "518",
      "428",
      "418",
      "408"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Mathematics worked key: Option C (418). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q6",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "The quotient when 432 is divided by 12 is:",
    "options": [
      "26",
      "36",
      "46",
      "34"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (36). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q7",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Application",
    "marks": 1,
    "questionText": "8 + 4 × 3 − 2 equals:",
    "options": [
      "18",
      "14",
      "22",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (18). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q8",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Medium",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "25 × 16 equals:",
    "options": [
      "300",
      "400",
      "500",
      "350"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (400). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q9",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "A bag has 240 oranges. They are shared equally among 8 children. Each child gets:",
    "options": [
      "30",
      "28",
      "32",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Mathematics worked key: Option A (30). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  },
  {
    "id": "jss1-full-t8-q10",
    "subjectId": "math",
    "topic": "Basic Operations on Whole Numbers",
    "difficulty": "Hard",
    "taxonomy": "Analysis",
    "marks": 1,
    "questionText": "The remainder when 47 is divided by 6 is:",
    "options": [
      "1",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Mathematics worked key: Option B (5). Review Topic 8: Basic Operations on Whole Numbers.",
    "syllabusReference": "JSS1 Math Term 1 — Topic 8: Basic Operations on Whole Numbers",
    "hint": "Apply key concept from JSS1 Topic 8: Basic Operations on Whole Numbers."
  }
];

export const JSS1_MATH_FULL_CBT_EXAMS: CBTExamConfig[] = [
  {
    id: 'jss1-math-full-master',
    title: 'JSS 1 Mathematics Full Question Bank (Topics 1–8 · 80 Qs)',
    code: 'MTH-JSS1-FULL',
    level: 'JSS1',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 1,
    durationMinutes: 60,
    totalQuestions: JSS1_MATH_FULL_CBT_QUESTIONS.length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Complete JSS1 First Term objective question bank covering Whole Numbers, LCM, HCF, Binary (Base 2), Fractions I & II, and BODMAS.',
      'Use the built-in Calculator and Scratchpad for step-by-step arithmetic.',
      'Supports Practice Mode (instant feedback + worked key) and Timed CBT Exam Mode.'
    ],
    revisedNotesBrief: '8 Topics · 80 Objective Qs · 46 Theory Prompts: Whole Numbers, Place Value, LCM, HCF, Counting in Base 2, Decimal-to-Binary Conversion, Fractions I & II, and Basic Operations (BODMAS).',
    questions: JSS1_MATH_FULL_CBT_QUESTIONS,
  },
  {
    id: 'jss1-math-numbers-binary',
    title: 'JSS 1 Math Unit Test: Whole Numbers, LCM, HCF & Base 2 (Topics 1–5)',
    code: 'MTH-JSS1-U1',
    level: 'JSS1',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 1,
    durationMinutes: 40,
    totalQuestions: JSS1_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss1-full-t[1-5]-/.test(q.id)).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Focuses on Place Value, Rounding, Number Properties, LCM, HCF, Counting in Base 2, and Decimal-to-Binary Conversion.'
    ],
    revisedNotesBrief: 'Topics 1–5 (50 Qs): Place value, properties of whole numbers, prime factorisation for LCM/HCF, and step-by-step base 10 ↔ base 2 conversion.',
    questions: JSS1_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss1-full-t[1-5]-/.test(q.id)),
  },
  {
    id: 'jss1-math-fractions-ops',
    title: 'JSS 1 Math Unit Test: Fractions & BODMAS Operations (Topics 6–8)',
    code: 'MTH-JSS1-U2',
    level: 'JSS1',
    subject: 'Mathematics',
    category: 'Mathematics',
    term: 1,
    durationMinutes: 30,
    totalQuestions: JSS1_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss1-full-t[6-8]-/.test(q.id)).length,
    passingPercentage: 60,
    allowCalculator: true,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Covers proper/improper/mixed fractions, simplification, equivalent fractions, comparisons, and BODMAS order of operations.'
    ],
    revisedNotesBrief: 'Topics 6–8 (30 Qs): Fraction types, LCM comparisons, cross-multiplication, carrying/borrowing, long multiplication, division, and BODMAS.',
    questions: JSS1_MATH_FULL_CBT_QUESTIONS.filter((q) => /^jss1-full-t[6-8]-/.test(q.id)),
  },
];

export const JSS1_MATH_FULL_LESSON_TOPICS: JSSLessonTopic[] = JSS1_MATH_FULL_TOPICS.map((t) => ({
  id: t.id,
  file: `assets/aistudio/JSS1_Mathematics_Full_Notes_and_Exercises_46b8d913.md#topic-${t.topicNumber}`,
  title: `Term 1 Topic ${t.topicNumber}: ${t.title}`,
  level: 'JSS1',
  term: 1,
  recommendedWeek: t.topicNumber,
  summary: t.notes.slice(0, 3).join(' '),
  keyFormulas: t.notes.slice(0, 5),
  workedExamples: t.workedExamples.length > 0 ? t.workedExamples : [{ problem: `Core concept in ${t.title}`, solution: t.notes.join(' ') }],
  teacherGuide: `Full JSS1 Mathematics notes (${t.objectiveCount} CBT objective questions + ${t.theory.length} theory prompts included). Download source: ${JSS1_MATH_FULL_SOURCE_PATH}`,
  practiceQuestions: t.theory.map((th) => ({
    question: `Theory ${th.number}: ${th.question}`,
    answer: th.answer,
  })),
  weeklySchedule: [
    {
      term: 1,
      weekNumber: t.topicNumber,
      weekTitle: `Topic ${t.topicNumber}: ${t.title}`,
      focusSubtopics: t.notes.slice(0, 4),
      weeklyObjective: `Master ${t.title} with worked examples, ${t.objectiveCount} CBT objective drills, and ${t.theory.length} theory exercises.`,
      teachingActivities: ['Board worked examples', 'Guided peer practice', 'TestDriller CBT drill'],
      weeklyAssignment: t.theory.slice(0, 2).map((th) => th.question).join(' | '),
      status: t.topicNumber <= 2 ? 'completed' : t.topicNumber === 3 ? 'current' : 'upcoming',
    },
  ],
}));
