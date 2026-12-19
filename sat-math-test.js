// ================= 1. DESMOS BOSHQARUVI =================
let desmosInstance = null;

function mountDesmosCalculator(container) {
  if (desmosInstance || !window.Desmos || !container) return;
  desmosInstance = window.Desmos.GraphingCalculator(container, {
    expressions: true,
    keypad: true
  });
}

function makeModalDraggable(modal, handle) {
  if (!modal || !handle) return;

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  handle.style.cursor = "move";
  handle.style.userSelect = "none";

  handle.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;

    const rect = modal.getBoundingClientRect();
    modal.style.position = "fixed";
    modal.style.left = `${rect.left}px`;
    modal.style.top = `${rect.top}px`;
    modal.style.right = "auto";
    modal.style.bottom = "auto";
    modal.style.margin = "0";
    modal.style.transform = "none";

    isDragging = true;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const maxX = Math.max(0, window.innerWidth - modal.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - modal.offsetHeight);

    const nextLeft = Math.min(Math.max(0, e.clientX - offsetX), maxX);
    const nextTop = Math.min(Math.max(0, e.clientY - offsetY), maxY);

    modal.style.left = `${nextLeft}px`;
    modal.style.top = `${nextTop}px`;
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
}

function initDesmosToggle() {
  const toggleBtn = document.getElementById("desmosToggleBtn");
  const closeBtn = document.getElementById("closeDesmosBtn");
  const modal = document.getElementById("desmosModal");
  const header = modal?.querySelector(".desmos-header");
  const container = document.getElementById("desmosCalculator");

  if (!toggleBtn || !modal || !container) return;
  if (toggleBtn.dataset.desmosBound === "true") return;
  toggleBtn.dataset.desmosBound = "true";

  makeModalDraggable(modal, header);

  const openOrToggle = () => {
    modal.classList.toggle("hidden");
    if (!modal.classList.contains("hidden")) {
      mountDesmosCalculator(container);
      setTimeout(() => {
        desmosInstance?.resize();
      }, 50);
    }
  };

  toggleBtn.addEventListener("click", openOrToggle);
  closeBtn?.addEventListener("click", () => modal.classList.add("hidden"));
}
// ================= 2. 44 SAVOLLIK BAZA (22 MODUL-1 + 22 MODUL-2) =================
// type: "mcq" -> variantli | type: "input" -> foydalanuvchi javobni qo'lda yozadi
window.SAT_MATH_TEST = {
  module1: [
    {
      id: "M1-01",
      type: "mcq",
      topic: "Linear Equations",
      prompt: "If 16x = 13x + 15, what is the value of 5x?",
      options: ["15", "20", "25", "30"],
      answer: "25"
    },
    {
      id: "M1-02",
      type: "input",
      topic: "Geometry (Perimeter)",
      prompt: "The perimeter of an isosceles triangle is 73 inches. Each of the two congruent sides has a length of 24 inches. What is the length, in inches, of the third side?",
      answer: "25"
    },
    {
      id: "M1-03",
      type: "mcq",
      topic: "System of Equations",
      prompt: "x = 7 and y = x² + 5. The graphs of the given equations intersect at (x, y). What is the value of y?",
      options: ["19", "44", "49", "54"],
      answer: "54"
    },
    {
      id: "M1-04",
      type: "mcq",
      topic: "Right Triangles",
      prompt: "In a right triangle, one acute angle measures 31°. What is the measure, in degrees, of the other acute angle?",
      options: ["31", "59", "69", "149"],
      answer: "59"
    },
    {
      id: "M1-05",
      type: "mcq",
      topic: "Linear Function Interpretation",
      prompt: "f(t) = 11t + 6 gives the estimated length, in inches, of a plant t months after purchase. What is the best interpretation of 6?",
      options: [
        "Initial length was 6 inches at purchase",
        "The plant grows 6 inches per month",
        "Maximum length is 6 inches",
        "Kept for 6 months"
      ],
      answer: "Initial length was 6 inches at purchase"
    },
    {
      id: "M1-06",
      type: "input",
      topic: "Linear System",
      prompt: "0.25x - 24 = 6y and 0.75x - 13 = -6y. What is the value of x?",
      answer: "37"
    },
    {
      id: "M1-07",
      type: "mcq",
      topic: "Exponential Function",
      prompt: "The exponential function f has a y-intercept of (0, 25). Which statement must be true?",
      options: ["f(0) = 0", "f(25) = 0", "f(25) = 25", "f(0) = 25"],
      answer: "f(0) = 25"
    },
    {
      id: "M1-08",
      type: "mcq",
      topic: "Function Evaluation",
      prompt: "If f(x) = x + 4 and g(x) = 4x, what is the value of 5f(2) - g(2)?",
      options: ["14", "18", "22", "26"],
      answer: "22"
    },
    {
      id: "M1-09",
      type: "mcq",
      topic: "Polynomial Roots",
      prompt: "(2x - 4)(x - 3)(x - 7) = 0. What is the sum of the solutions to the given equation?",
      options: ["8", "10", "12", "14"],
      answer: "12"
    },
    {
      id: "M1-10",
      type: "mcq",
      topic: "Circle Translation",
      prompt: "Circle A is x² + (y - 2)² = 7 and Circle B is (x - 2)² + y² = 7. Which translation maps Circle A to Circle B?",
      options: [
        "2 units left",
        "2 units right",
        "2 units right and 2 units down",
        "2 units left and 2 units up"
      ],
      answer: "2 units right and 2 units down"
    },
    {
      id: "M1-11",
      type: "input",
      topic: "Quadratic & Radicals",
      prompt: "In x² - 14x = p, one solution is 7 + √86. What is the value of p?",
      answer: "37"
    },
    {
      id: "M1-12",
      type: "mcq",
      topic: "Quadratic Equation Solutions",
      prompt: "(x + 2)² + 4(x + 2) + 4 = 0. How many distinct real solutions does this equation have?",
      options: ["Zero", "Exactly one", "Exactly two", "Infinitely many"],
      answer: "Exactly one"
    },
    {
      id: "M1-13",
      type: "input",
      topic: "Percent & Proportions",
      prompt: "474 is 1,450% of (b + c), and b is 58% of c. What is the value of b? (Round to nearest whole number)",
      answer: "12"
    },
    {
      id: "M1-14",
      type: "mcq",
      topic: "Graph Translation",
      prompt: "If g(x) = f(x) + 11 and f(0) = 2, what is g(0)?",
      options: ["9", "11", "13", "22"],
      answer: "13"
    },
    {
      id: "M1-15",
      type: "input",
      topic: "Function Shift",
      prompt: "If g(x) = 2(25x - 15), what is the y-coordinate of the y-intercept of g(x - 3)?",
      answer: "-180"
    },
    {
      id: "M1-16",
      type: "mcq",
      topic: "Exponential Growth/Decay",
      prompt: "A town's population of 80,000 decreases by 4% each year. Which expression gives the population after t years?",
      options: [
        "80,000(0.6)^t",
        "80,000(0.96)^t",
        "80,000(0.96t)",
        "80,000(1 - 0.04t)"
      ],
      answer: "80,000(0.96)^t"
    },
    {
      id: "M1-17",
      type: "input",
      topic: "Half-Life",
      prompt: "A 128 mg radioactive sample has a half-life of 12 days. How many milligrams remain after 48 days?",
      answer: "8"
    },
    {
      id: "M1-18",
      type: "mcq",
      topic: "Composite Functions",
      prompt: "Given f(-1) = 8, f(1) = -2, g(2) = 5, and g(-1) = 1, what is the value of f(g(-1))?",
      options: ["-2", "1", "5", "8"],
      answer: "-2"
    },
    {
      id: "M1-19",
      type: "input",
      topic: "Slope (Two Points)",
      prompt: "What is the slope of the line passing through the points (2, 7) and (6, 19)?",
      answer: "3"
    },
    {
      id: "M1-20",
      type: "mcq",
      topic: "Slope from Standard Form",
      prompt: "What is the slope of the line represented by the equation 6x - 3y = 12?",
      options: ["-2", "2", "4", "-4"],
      answer: "2"
    },
    {
      id: "M1-21",
      type: "input",
      topic: "Slope of Parallel Line",
      prompt: "Line m is parallel to the line 4x + 2y = 9. What is the slope of line m?",
      answer: "-2"
    },
    {
      id: "M1-22",
      type: "mcq",
      topic: "Slope of Perpendicular Line",
      prompt: "Line p is perpendicular to a line with slope 3/4. What is the slope of line p?",
      options: ["3/4", "-3/4", "4/3", "-4/3"],
      answer: "-4/3"
    }
  ],

  module2: [
    {
      id: "M2-01",
      type: "mcq",
      topic: "Inequalities",
      prompt: "60 ml river samples and 10 ml lake samples; total at least 960 ml, lake count = 2x (river count = x). Which inequality fits?",
      options: [
        "60(2x) + 10x <= 960",
        "60x + 10(2x) <= 960",
        "60(2x) + 10x >= 960",
        "60x + 10(2x) >= 960"
      ],
      answer: "60x + 10(2x) >= 960"
    },
    {
      id: "M2-02",
      type: "mcq",
      topic: "Exponential Model",
      prompt: "y = 7,300(0.86)^x estimates a car's value x years after purchase. What was its estimated value at purchase?",
      options: ["730", "6,278", "7,300", "8,600"],
      answer: "7,300"
    },
    {
      id: "M2-03",
      type: "mcq",
      topic: "Density",
      prompt: "A sample has mass 9.05 g and volume 10.0 cm³. What is its density in g/cm³?",
      options: ["90.5", "19.05", "10.05", "0.905"],
      answer: "0.905"
    },
    {
      id: "M2-04",
      type: "mcq",
      topic: "Polynomial Addition",
      prompt: "f(x) = (3x - 5)² and g(x) = 3(3x + 6). Which expression is equivalent to f(x) + g(x)?",
      options: [
        "9x² - 21x + 7",
        "9x² - 21x + 43",
        "9x² + 39x + 7",
        "27x² - 6x + 43"
      ],
      answer: "9x² - 21x + 43"
    },
    {
      id: "M2-05",
      type: "input",
      topic: "Quadratic Factoring",
      prompt: "If x > 0 and (4x + 7)² - 16(4x + 7) + 64 = 0, what is the value of x? (Write as decimal or fraction, e.g. 0.25)",
      answer: "0.25"
    },
    {
      id: "M2-06",
      type: "mcq",
      topic: "Circle Equation",
      prompt: "A circle has center (7, 1) and radius 9. Which equation represents this circle?",
      options: [
        "(x + 7)² + (y + 1)² = 81",
        "(x - 7)² + (y - 1)² = 81",
        "(x + 7)² + (y + 1)² = 9",
        "(x - 7)² + (y - 1)² = 9"
      ],
      answer: "(x - 7)² + (y - 1)² = 81"
    },
    {
      id: "M2-07",
      type: "input",
      topic: "Parallel Lines & Angles",
      prompt: "Parallel lines r and s are cut by transversal t. One interior/corresponding angle is 44°. What is x (in degrees)?",
      answer: "44"
    },
    {
      id: "M2-08",
      type: "mcq",
      topic: "System Solutions",
      prompt: "6x + y = 19 and 42x + 7y = 133. How many solutions does this system have?",
      options: ["Exactly one", "Exactly two", "Infinitely many", "Zero"],
      answer: "Infinitely many"
    },
    {
      id: "M2-09",
      type: "input",
      topic: "Algebraic Expression",
      prompt: "If (9/5)(x - 4) - 27 = (6/5)(x - 4) + 21, what is the value of (x - 4)?",
      answer: "80"
    },
    {
      id: "M2-10",
      type: "mcq",
      topic: "Graph Transformation",
      prompt: "g(x) = (a - 19)/x² + 3 is shifted 4 units up and 2 units left to get h(x). Which defines h(x)?",
      options: [
        "h(x) = (a - 19)/(x² + 2) + 7",
        "h(x) = (a - 19)/(x² - 2) + 7",
        "h(x) = (a - 19)/(x + 2)² + 7",
        "h(x) = (a - 19)/(x - 2)² + 7"
      ],
      answer: "h(x) = (a - 19)/(x + 2)² + 7"
    },
    {
      id: "M2-11",
      type: "mcq",
      topic: "Triangle Inequality",
      prompt: "In triangle PQR, PQ = 124 and QR = 126. Which value could NOT be the length of PR?",
      options: ["2", "3", "124", "125"],
      answer: "2"
    },
    {
      id: "M2-12",
      type: "input",
      topic: "Similar Rectangles Area",
      prompt: "Similar rectangles S and R have side ratio 23:47, and area ratio 529:r. What is r?",
      answer: "2209"
    },
    {
      id: "M2-13",
      type: "mcq",
      topic: "Exponential y-Intercept",
      prompt: "What is the y-intercept of the graph of y = (8/13)^(x + 1) in the xy-plane?",
      options: ["(8, 13)", "(0, 13)", "(0, 8)", "(0, 8/13)"],
      answer: "(0, 8/13)"
    },
    {
      id: "M2-14",
      type: "mcq",
      topic: "Rate & Cost Function",
      prompt: "Equipment rental costs $390 for the first day and $195 for each additional day. Equation for x days (x <= 10)?",
      options: [
        "y = 390x + 195",
        "y = 195x + 195",
        "y = 390x - 195",
        "y = 195x + 390"
      ],
      answer: "y = 195x + 195"
    },
    {
      id: "M2-15",
      type: "input",
      topic: "Radical Simplification",
      prompt: "√(486 + 44√2) = r + √p for positive integers r and p. What is r + p?",
      answer: "24"
    },
    {
      id: "M2-16",
      type: "mcq",
      topic: "Compound Percent Change",
      prompt: "Population rose 20% in 2022 and 17% in 2023. Ratio of 2021 to 2023 population (t) is closest to:",
      options: ["0.712", "0.730", "1.370", "1.404"],
      answer: "0.712"
    },
    {
      id: "M2-17",
      type: "input",
      topic: "Trigonometry",
      prompt: "In right triangle XYZ with altitude YR to XZ, sin(a°) = 12/13. What is tan(b°)? (Write as decimal, e.g. 2.4)",
      answer: "2.4"
    },
    {
      id: "M2-18",
      type: "mcq",
      topic: "Equivalent Quadratic Form",
      prompt: "Which equivalent form of y = x² - 8x + 12 displays the x-intercepts as constants?",
      options: [
        "y = (x - 4)² - 4",
        "y = (x - 6)(x - 2)",
        "y = x(x - 8) + 12",
        "y - 12 = x(x - 8)"
      ],
      answer: "y = (x - 6)(x - 2)"
    },
    {
      id: "M2-19",
      type: "input",
      topic: "Slope from Intercepts",
      prompt: "A line has an x-intercept at (6, 0) and a y-intercept at (0, -3). What is its slope?",
      answer: "0.5"
    },
    {
      id: "M2-20",
      type: "mcq",
      topic: "Slope & Rate of Change",
      prompt: "A line passes through (-4, 9) and (2, -3). What is the slope of this line?",
      options: ["-2", "2", "-0.5", "0.5"],
      answer: "-2"
    },
    {
      id: "M2-21",
      type: "input",
      topic: "Missing Coordinate via Slope",
      prompt: "Points (1, 5) and (4, k) lie on a line with slope 3. What is the value of k?",
      answer: "14"
    },
    {
      id: "M2-22",
      type: "mcq",
      topic: "Zero & Undefined Slope",
      prompt: "What is the slope of a horizontal line passing through (5, -9)?",
      options: ["0", "5", "-9", "Undefined"],
      answer: "0"
    }
  ]
};
function openDesmosContent(container) {
  if (!container) return;

  if (window.Desmos && !desmosInstance) {
    desmosInstance = window.Desmos.GraphingCalculator(container, {
      expressions: true,
      keypad: true
    });
    return;
  }

  if (!container.querySelector("iframe")) {
    container.innerHTML = `
      <iframe
        src="https://www.desmos.com/calculator"
        title="Desmos Calculator"
        style="width:100%; height:100%; border:0;"
      ></iframe>
    `;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  initDesmosToggle();
});
