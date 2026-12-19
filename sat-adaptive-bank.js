/*
 * SAT Math — original adaptive question bank
 * Each list contains 16 newly written SAT-style practice questions.
 * The test engine selects 6 questions from the relevant list per module attempt
 * so the complete module remains 22 questions, matching the Digital SAT format.
 */
window.SAT_ADAPTIVE_BANK = {
  module1: [
    {
      id: "M1-A01", type: "mcq", difficulty: 2, topic: "Linear Equations",
      prompt: "If 6x - 15 = 4x + 9, what is the value of x?",
      options: ["10", "11", "12", "13"],
      answer: "12",
      explanation: "Subtract 4x from both sides and add 15: 2x = 24, so x = 12."
    },
    {
      id: "M1-A02", type: "mcq", difficulty: 2, topic: "Systems of Linear Equations",
      prompt: "The solution to the system of equations is (x, y). What is the value of x + y?\n\nx - y = 2\n2x + 3y = 19",
      options: ["6", "7", "8", "9"], answer: "8",
      explanation: "From x - y = 2, x = y + 2. Substitution gives 2(y + 2) + 3y = 19, so y = 3 and x = 5. Thus x + y = 8."
    },
    {
      id: "M1-A03", type: "mcq", difficulty: 2, topic: "Percentages",
      prompt: "After a 20% decrease, the price of a jacket is $64. What was the price, in dollars, before the decrease?",
      options: ["64", "72", "80", "84"],
      answer: "80",
      explanation: "After a 20% decrease, the new price is 80% of the original. The original price is 64 ÷ 0.8 = 80 dollars."
    },
    {
      id: "M1-A04", type: "mcq", difficulty: 2, topic: "Functions",
      prompt: "If f(x) = 2x² - 3, what is the value of f(-2)?",
      options: ["1", "5", "8", "11"], answer: "5",
      explanation: "Substitute -2 for x: f(-2) = 2(-2)² - 3 = 8 - 3 = 5."
    },
    {
      id: "M1-A05", type: "mcq", difficulty: 2, topic: "Exponential Equations",
      prompt: "If 5^(x + 1) = 125, what is the value of x?",
      options: ["1", "2", "3", "4"], answer: "2",
      explanation: "Since 125 = 5³, x + 1 = 3. Therefore, x = 2."
    },
    {
      id: "M1-A06", type: "mcq", difficulty: 2, topic: "Slope",
      prompt: "A line passes through the points (2, 7) and (6, 19). What is the slope of the line?",
      options: ["2", "2.5", "3", "4"],
      answer: "3",
      explanation: "The slope is (19 - 7) ÷ (6 - 2) = 12 ÷ 4 = 3."
    },
    {
      id: "M1-A07", type: "mcq", difficulty: 2, topic: "Quadratic Equations",
      prompt: "The equation x² - 9x + 20 = 0 has two solutions. What is the product of the solutions?",
      options: ["9", "18", "20", "29"], answer: "20",
      explanation: "For ax² + bx + c = 0, the product of the roots is c/a. Here, it is 20/1 = 20."
    },
    {
      id: "M1-A08", type: "input", difficulty: 2, topic: "Ratios and Rates",
      prompt: "Four identical notebooks cost $14. At this rate, what is the cost, in dollars, of 10 notebooks?",
      answer: "35",
      explanation: "Each notebook costs 14 ÷ 4 = 3.5 dollars. Ten notebooks cost 10 × 3.5 = 35 dollars."
    },
    {
      id: "M1-A09", type: "mcq", difficulty: 2, topic: "Circles",
      prompt: "The equation of a circle is (x - 3)² + (y + 2)² = 25. What are the coordinates of the center of the circle?",
      options: ["(3, -2)", "(-3, 2)", "(3, 2)", "(-3, -2)"], answer: "(3, -2)",
      explanation: "A circle in standard form is (x - h)² + (y - k)² = r². Its center is (h, k), so the center is (3, -2)."
    },
    {
      id: "M1-A10", type: "mcq", difficulty: 2, topic: "Exponential Growth",
      prompt: "A population is modeled by P(t) = 120(1.04)^t, where t is the number of years. What is the annual percent increase in the population?",
      options: ["1.04%", "4%", "40%", "104%"], answer: "4%",
      explanation: "In a growth model a(1 + r)^t, the growth rate is r. Here, r = 0.04 = 4%."
    },
    {
      id: "M1-A11", type: "mcq", difficulty: 2, topic: "Linear Inequalities",
      prompt: "Which inequality is equivalent to 7 - 2x < 15?",
      options: ["x < -4", "x > -4", "x < 4", "x > 4"], answer: "x > -4",
      explanation: "Subtract 7 to get -2x < 8. Dividing by -2 reverses the inequality, giving x > -4."
    },
    {
      id: "M1-A12", type: "input", difficulty: 2, topic: "Mean",
      prompt: "The mean of the five numbers 4, 7, 9, 10, and k is 8. What is the value of k?",
      answer: "10",
      explanation: "The sum of the five numbers must be 5 × 8 = 40. The known numbers sum to 30, so k = 10."
    },
    {
      id: "M1-A13", type: "mcq", difficulty: 2, topic: "Geometry: Angles",
      prompt: "Two angles of a triangle measure 38° and 67°. What is the measure, in degrees, of the third angle?",
      options: ["65", "75", "85", "105"], answer: "75",
      explanation: "The interior angles of a triangle sum to 180°. The third angle is 180 - 38 - 67 = 75°."
    },
    {
      id: "M1-A14", type: "mcq", difficulty: 2, topic: "Function Transformations",
      prompt: "The functions f and g are related by g(x) = f(x - 3) + 4. If f(2) = 7, what is the value of g(5)?",
      options: ["9", "10", "11", "12"],
      answer: "11",
      explanation: "g(5) = f(5 - 3) + 4 = f(2) + 4 = 7 + 4 = 11."
    },
    {
      id: "M1-A15", type: "mcq", difficulty: 2, topic: "Polynomial Equations",
      prompt: "The equation x² - 5x - 24 = 0 has two solutions. What is the greater solution?",
      options: ["-8", "-3", "3", "8"], answer: "8",
      explanation: "Factor the equation: (x - 8)(x + 3) = 0. The solutions are 8 and -3, so the greater solution is 8."
    },
    {
      id: "M1-A16", type: "mcq", difficulty: 2, topic: "Linear Models",
      prompt: "A quantity is modeled by C(m) = 12 + 2.5m. What is the value of C(6)?",
      options: ["25", "26", "27", "30"],
      answer: "27",
      explanation: "Substitute m = 6: C(6) = 12 + 2.5(6) = 12 + 15 = 27."
    }
  ],

  module2Easy: [
    {
      id: "M2-E01", type: "mcq", difficulty: 1, topic: "Linear Equations",
      prompt: "What value of x satisfies 0.4x + 12 = 30?",
      options: ["35", "40", "45", "50"],
      answer: "45",
      explanation: "Subtract 12 to get 0.4x = 18. Divide by 0.4 to get x = 45."
    },
    {
      id: "M2-E02", type: "mcq", difficulty: 1, topic: "Linear Functions",
      prompt: "A line has slope 2 and passes through (3, 11). What is the y-intercept of the line?",
      options: ["3", "5", "8", "11"], answer: "5",
      explanation: "Use y = mx + b. Substituting (3, 11) gives 11 = 2(3) + b, so b = 5."
    },
    {
      id: "M2-E03", type: "mcq", difficulty: 1, topic: "Percentages",
      prompt: "What is 15% of 80?",
      options: ["8", "10", "12", "15"], answer: "12",
      explanation: "0.15 × 80 = 12."
    },
    {
      id: "M2-E04", type: "mcq", difficulty: 1, topic: "Function Evaluation",
      prompt: "If f(x) = 3x - 7, what is the value of f(5)?",
      options: ["5", "8", "10", "15"], answer: "8",
      explanation: "f(5) = 3(5) - 7 = 15 - 7 = 8."
    },
    {
      id: "M2-E05", type: "mcq", difficulty: 1, topic: "Systems of Equations",
      prompt: "If x + y = 13 and x - y = 3, what is the value of x?",
      options: ["5", "8", "10", "13"], answer: "8",
      explanation: "Add the equations to get 2x = 16, so x = 8."
    },
    {
      id: "M2-E06", type: "mcq", difficulty: 1, topic: "Area",
      prompt: "A rectangle has a length of 12 centimeters and a width of 5 centimeters. What is its area, in square centimeters?",
      options: ["50", "55", "60", "65"],
      answer: "60",
      explanation: "The area of a rectangle is length × width. 12 × 5 = 60 square centimeters."
    },
    {
      id: "M2-E07", type: "mcq", difficulty: 1, topic: "Exponential Decay",
      prompt: "A quantity is modeled by A(t) = 200(0.5)^t. What is the value of A(3)?",
      options: ["20", "25", "40", "50"],
      answer: "25",
      explanation: "A(3) = 200(0.5)³ = 200(0.125) = 25."
    },
    {
      id: "M2-E08", type: "mcq", difficulty: 1, topic: "Probability",
      prompt: "A bag contains 3 red marbles and 5 blue marbles. If one marble is selected at random, what is the probability that it is red?",
      options: ["3/5", "3/8", "5/8", "1/3"], answer: "3/8",
      explanation: "There are 3 red marbles out of 8 marbles total, so the probability is 3/8."
    },
    {
      id: "M2-E09", type: "mcq", difficulty: 1, topic: "Area of a Circle",
      prompt: "A circle has a radius of 4 units. What is the area of the circle?",
      options: ["4π", "8π", "16π", "32π"], answer: "16π",
      explanation: "The area is πr². With r = 4, the area is π(4²) = 16π square units."
    },
    {
      id: "M2-E10", type: "mcq", difficulty: 1, topic: "Median",
      prompt: "What is the median of the data set 4, 6, 7, 9, 12?",
      options: ["6", "7", "8", "9"], answer: "7",
      explanation: "The data are already in order. The middle value of the five values is 7."
    },
    {
      id: "M2-E11", type: "mcq", difficulty: 1, topic: "Ratios",
      prompt: "The ratio of red tiles to blue tiles is 2 to 5. If there are 28 tiles in total, how many are blue?",
      options: ["12", "16", "20", "24"],
      answer: "20",
      explanation: "There are 7 equal parts. Each part is 28 ÷ 7 = 4, so there are 5 × 4 = 20 blue tiles."
    },
    {
      id: "M2-E12", type: "mcq", difficulty: 1, topic: "Equivalent Expressions",
      prompt: "Which expression is equivalent to 2(3x + 4) - x?",
      options: ["5x + 8", "6x + 8", "5x + 4", "7x + 8"], answer: "5x + 8",
      explanation: "Distribute 2: 6x + 8 - x = 5x + 8."
    },
    {
      id: "M2-E13", type: "mcq", difficulty: 1, topic: "Right Triangles",
      prompt: "A right triangle has legs of lengths 6 and 8. What is the length of its hypotenuse?",
      options: ["9", "10", "12", "14"], answer: "10",
      explanation: "By the Pythagorean theorem, c² = 6² + 8² = 36 + 64 = 100, so c = 10."
    },
    {
      id: "M2-E14", type: "mcq", difficulty: 1, topic: "Linear Equations",
      prompt: "If y = 4x - 1 and y = 19, what is the value of x?",
      options: ["4", "5", "6", "7"],
      answer: "5",
      explanation: "Substitute y = 19: 19 = 4x - 1, so 4x = 20 and x = 5."
    },
    {
      id: "M2-E15", type: "input", difficulty: 1, topic: "One-Variable Equations",
      prompt: "What value of x satisfies x/3 + 5 = 9?",
      answer: "12",
      explanation: "Subtract 5 to get x/3 = 4. Multiply by 3 to get x = 12."
    },
    {
      id: "M2-E16", type: "input", difficulty: 1, topic: "Units and Rates",
      prompt: "A machine operates for 2.5 hours. How many minutes is this?",
      answer: "150",
      explanation: "There are 60 minutes in an hour. 2.5 × 60 = 150 minutes."
    }
  ],

  module2Hard: [
    {
      id: "M2-H01", type: "mcq", difficulty: 3, topic: "Quadratic Equations and Discriminants",
      prompt: "The equation x² + bx + 16 = 0 has exactly one real solution, and b is positive. What is the value of b?",
      options: ["4", "6", "8", "10"],
      answer: "8",
      explanation: "A quadratic has one real solution when its discriminant is zero. Thus b² - 4(1)(16) = 0, so b² = 64. Since b is positive, b = 8."
    },
    {
      id: "M2-H02", type: "mcq", difficulty: 3, topic: "Systems of Equations",
      prompt: "For what value of k does the system have infinitely many solutions?\n\ny = (k/2)x + 3\n4y = 6x + 12",
      options: ["1", "2", "3", "6"], answer: "3",
      explanation: "The second equation simplifies to y = (3/2)x + 3. For the lines to be identical, k/2 must equal 3/2, so k = 3."
    },
    {
      id: "M2-H03", type: "mcq", difficulty: 3, topic: "Exponential Growth",
      prompt: "A savings account initially contains $500. The balance increases by 8% each year, compounded annually. What is the balance, in dollars, after 2 years?",
      options: ["540", "560", "583.2", "600"],
      answer: "583.2",
      explanation: "Use 500(1.08)² = 500(1.1664) = 583.2."
    },
    {
      id: "M2-H04", type: "mcq", difficulty: 3, topic: "Quadratic Equations",
      prompt: "The equation 2x² - 11x + 5 = 0 has two solutions. What is the product of the solutions?",
      options: ["1/2", "2", "5/2", "11/2"], answer: "5/2",
      explanation: "For ax² + bx + c = 0, the product of the roots is c/a. Therefore, the product is 5/2."
    },
    {
      id: "M2-H05", type: "mcq", difficulty: 3, topic: "Circles",
      prompt: "A circle is defined by (x - 4)² + (y + 2)² = 49. What is the diameter of the circle?",
      options: ["7", "14", "21", "49"], answer: "14",
      explanation: "The radius is √49 = 7. The diameter is twice the radius, so it is 14."
    },
    {
      id: "M2-H06", type: "mcq", difficulty: 3, topic: "Function Transformations",
      prompt: "The functions h and f are related by h(x) = -2f(x + 1) + 3. If f(0) = 5, what is the value of h(-1)?",
      options: ["-13", "-7", "7", "13"],
      answer: "-7",
      explanation: "h(-1) = -2f(0) + 3 = -2(5) + 3 = -7."
    },
    {
      id: "M2-H07", type: "mcq", difficulty: 3, topic: "Quadratic Functions",
      prompt: "The function y = -2(x - 3)² + 18 is graphed in the xy-plane. What is the maximum value of y?",
      options: ["3", "9", "18", "20"], answer: "18",
      explanation: "The parabola opens downward because the coefficient of the squared term is negative. Its vertex is (3, 18), so its maximum y-value is 18."
    },
    {
      id: "M2-H08", type: "mcq", difficulty: 3, topic: "Perpendicular Lines",
      prompt: "A line passes through (2, -1) and is perpendicular to the line y = (1/2)x + 4. Which equation represents the line?",
      options: ["y = 2x - 5", "y = -2x + 3", "y = -1/2x", "y = 1/2x - 2"], answer: "y = -2x + 3",
      explanation: "A perpendicular line has slope -2. Using y = -2x + b and the point (2, -1), -1 = -4 + b, so b = 3."
    },
    {
      id: "M2-H09", type: "mcq", difficulty: 3, topic: "Statistics: Mean",
      prompt: "The mean of 10 numbers is 8. If one of the numbers, 6, is replaced by 16, what is the mean of the resulting 10 numbers?",
      options: ["8", "8.5", "9", "10"],
      answer: "9",
      explanation: "The original sum is 10 × 8 = 80. Replacing 6 with 16 increases the sum by 10, making it 90. The new mean is 90 ÷ 10 = 9."
    },
    {
      id: "M2-H10", type: "mcq", difficulty: 3, topic: "Similar Figures",
      prompt: "Two triangles are similar. The side lengths of the larger triangle are 3 times the corresponding side lengths of the smaller triangle. If the area of the smaller triangle is 20 square units, what is the area, in square units, of the larger triangle?",
      options: ["60", "120", "180", "360"],
      answer: "180",
      explanation: "Areas of similar figures scale by the square of the side-length factor. The area scale factor is 3² = 9, so the larger area is 20 × 9 = 180."
    },
    {
      id: "M2-H11", type: "mcq", difficulty: 3, topic: "Probability Without Replacement",
      prompt: "A box contains 4 red marbles and 3 blue marbles. Two marbles are selected at random, one after the other, without replacement. What is the probability that both marbles are red?",
      options: ["1/7", "2/7", "3/7", "4/7"], answer: "2/7",
      explanation: "The probability is (4/7)(3/6) = 12/42 = 2/7."
    },
    {
      id: "M2-H12", type: "mcq", difficulty: 3, topic: "Systems and Nonlinear Relationships",
      prompt: "If x + y = 7 and x² + y² = 25, what is the value of xy?",
      options: ["7", "10", "12", "14"],
      answer: "12",
      explanation: "Square the first equation: x² + 2xy + y² = 49. Since x² + y² = 25, 25 + 2xy = 49, so xy = 12."
    },
    {
      id: "M2-H13", type: "input", difficulty: 3, topic: "Polynomial Expressions",
      prompt: "The polynomial f(x) = (x - 3)(x + 2)(x - c) has a constant term of 36. What is the value of c?",
      answer: "6",
      explanation: "The constant term is (-3)(2)(-c) = 6c. Since 6c = 36, c = 6."
    },
    {
      id: "M2-H14", type: "input", difficulty: 3, topic: "Average Rate of Change",
      prompt: "For f(x) = x² - 4x + 1, what is the average rate of change of f from x = 1 to x = 5?",
      answer: "2",
      explanation: "f(1) = -2 and f(5) = 6. The average rate of change is (6 - (-2))/(5 - 1) = 8/4 = 2."
    },
    {
      id: "M2-H15", type: "mcq", difficulty: 3, topic: "Trigonometry",
      prompt: "In a right triangle, sin(θ) = 5/13. If the hypotenuse has length 26, what is the length of the side opposite θ?",
      options: ["8", "10", "12", "13"],
      answer: "10",
      explanation: "Sine is opposite divided by hypotenuse. The opposite side is (5/13) × 26 = 10."
    },
    {
      id: "M2-H16", type: "mcq", difficulty: 3, topic: "Absolute Value Equations",
      prompt: "The equation |2x - 7| = 9 has two solutions. What is the sum of the two solutions?",
      options: ["5", "6", "7", "8"],
      answer: "7",
      explanation: "Solve 2x - 7 = 9 to get x = 8, and 2x - 7 = -9 to get x = -1. Their sum is 7."
    }
  ]
};
