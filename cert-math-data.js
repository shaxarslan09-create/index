// Milliy Sertifikat (Matematika) — 7 ta mavzu va 10 ta imtihon varianti
// Keyinroq har bir mavzuga 50 tadan test savollari shu faylga qo'shiladi.

const certMathTopics = [
    {
        id: "topic_1",
        name: "1. Sonlar va hisoblash (Arifmetika va sonlar nazariyasi)",
        subtopics: [
            "Natural, butun, ratsional va irratsional sonlar ustida amallar.",
            "Bo‘linish belgilari, EKUB va EKUK, qoldiqli bo‘lish.",
            "Kasrlar (oddiy va o‘nli kasrlar, davriy kasrlar).",
            "Nisbat, proporsiya va foizlar (murakkab foizlar, aralashma va qotishmalarga oid matnli masalalar).",
            "Daraja va ildiz xossalari, irratsionallikdan qutqarish."
        ],
        questions: [
            {
                q: "EKUB(72, 120) + EKUK(18, 24) yig‘indisini hisoblang.",
                options: ["96", "84", "108", "72"],
                correct: "96",
                explanation: "EKUB(72, 120) = 24 va EKUK(18, 24) = 72. Jami: 24 + 72 = 96."
            },
            {
                q: "0,(36) + 0,2(4) davriy kasrlar yig‘indisini oddiy kasr ko‘rinishida toping.",
                options: ["10/16", "101/165", "61/99", "28/45"],
                correct: "101/165",
                explanation: "0,(36) = 36/99 = 4/11; 0,2(4) = 22/90 = 11/45. Yig‘indi: 4/11 + 11/45 = (180 + 121)/495 = 301/495 = 101/165."
            },
            {
                q: "Tovar narxi avval 20% ga oshirildi, keyin yangi narx 25% ga tushirildi. Dastlabki narx necha foizga o‘zgargan?",
                options: ["10% kamaygan", "5% kamaygan", "5% oshgan", "O‘zgarmagan"],
                correct: "10% kamaygan",
                explanation: "100 × 1.2 × 0.75 = 90. Demak, 10% ga kamaygan."
            }
        ]
    },
    {
        id: "topic_2",
        name: "2. Algebraik ifodalar va ko‘phadlar",
        subtopics: [
            "Qisqa ko‘paytirish formulalari va algebraik kasrlarni soddalashtirish.",
            "Ko‘phadlar ustida amallar, ko‘paytuvchilarga ajratish, Bezu teoremasi va Gorner sxemasi.",
            "Modul qatnashgan ifodalarni soddalashtirish."
        ],
        questions: [
            {
                q: "P(x) = x³ - 4x² + ax + 6 ko‘phad (x - 2) ga qoldiqsiz bo‘linsa, a ning qiymatini toping.",
                options: ["1", "-1", "2", "3"],
                correct: "1",
                explanation: "Bezu teoremasiga ko‘ra P(2) = 0 bo‘lishi kerak: 8 - 16 + 2a + 6 = 0 => 2a = 2 => a = 1."
            },
            {
                q: "Agar x + 1/x = 4 bo‘lsa, x³ + 1/x³ ning qiymatini toping.",
                options: ["52", "64", "48", "76"],
                correct: "52",
                explanation: "x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 64 - 12 = 52."
            }
        ]
    },
    {
        id: "topic_3",
        name: "3. Tenglamalar va tengsizliklar",
        subtopics: [
            "Chiziqli, kvadrat va yuqori darajali tenglamalar (Viyet teoremasi).",
            "Ratsional, irratsional, ko‘rsatkichli va logarifmik tenglamalar.",
            "Modulli tenglama va tengsizliklar.",
            "Chiziqli, kvadrat va ratsional tengsizliklar (intervallar usuli).",
            "Tenglamalar va tengsizliklar sistemasi, parametrli tenglama va tengsizliklar."
        ],
        questions: [
            {
                q: "x² - 7x + 10 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ni toping.",
                options: ["29", "49", "39", "69"],
                correct: "29",
                explanation: "Viyet teoremasiga ko‘ra x₁ + x₂ = 7, x₁·x₂ = 10. Demak, x₁² + x₂² = 49 - 20 = 29."
            },
            {
                q: "log₂(x - 1) + log₂(x + 1) = 3 tenglamani yeching.",
                options: ["3", "-3 va 3", "4", "2"],
                correct: "3",
                explanation: "Aniqlanish sohasi x > 1. x² - 1 = 8 => x² = 9 => x = 3."
            }
        ]
    },
    {
        id: "topic_4",
        name: "4. Progressiyalar va ketma-ketliklar",
        subtopics: [
            "Sonli ketma-ketliklar va ularning limiti.",
            "Arifmetik va geometrik progressiyalar (cheksiz kamayuvchi geometrik progressiya yig‘indisi)."
        ],
        questions: [
            {
                q: "Cheksiz kamayuvchi geometrik progressiyada b₁ = 12 va q = 1/3 bo‘lsa, uning yig‘indisini toping.",
                options: ["18", "16", "24", "36"],
                correct: "18",
                explanation: "S = b₁ / (1 - q) = 12 / (1 - 1/3) = 12 / (2/3) = 18."
            },
            {
                q: "Arifmetik progressiyada a₃ = 11 va a₇ = 27 bo‘lsa, ayirma d ni toping.",
                options: ["4", "3", "5", "6"],
                correct: "4",
                explanation: "a₇ - a₃ = 4d => 27 - 11 = 4d => d = 4."
            }
        ]
    },
    {
        id: "topic_5",
        name: "5. Funksiyalar va grafiklar",
        subtopics: [
            "Funksiyaning aniqlanish sohasi va qiymatlar to‘plami.",
            "Juft-toqlik, davriylik, o‘sish-kamayish oraliqlari va teskari funksiya.",
            "Chiziqli, kvadratik, darajali, ko‘rsatkichli va logarifmik funksiyalar hamda ularning grafiklari (grafiklarni siljitish va akslantirish)."
        ],
        questions: [
            {
                q: "y = √(9 - x²) funksiyaning aniqlanish sohasini toping.",
                options: ["[-3; 3]", "(-3; 3)", "[0; 3]", "(-∞; 3]"],
                correct: "[-3; 3]",
                explanation: "9 - x² ≥ 0 => x² ≤ 9 => x ∈ [-3; 3]."
            },
            {
                q: "f(x) = 2x - 5 funksiyaga teskari funksiyani toping.",
                options: ["(x + 5)/2", "(x - 5)/2", "2x + 5", "5 - 2x"],
                correct: "(x + 5)/2",
                explanation: "y = 2x - 5 dan x ni topsak: x = (y + 5)/2."
            }
        ]
    },
    {
        id: "topic_6",
        name: "6. Trigonometriya",
        subtopics: [
            "Trigonometrik funksiyalar, asosiy ayniyatlar va keltirish formulalari.",
            "Qo‘shish, ikkilangan, yarim burchak formulalari hamda yig‘indini ko‘paytmaga (va aksincha) aylantirish.",
            "Teskari trigonometrik funksiyalar (arcsin, arccos, arctg, arcctg).",
            "Trigonometrik tenglama va tengsizliklar."
        ],
        questions: [
            {
                q: "sin²(15°) + cos²(15°) + tg(45°) ifodaning qiymatini hisoblang.",
                options: ["2", "1", "0", "3"],
                correct: "2",
                explanation: "sin²α + cos²α = 1 va tg(45°) = 1. Jami: 1 + 1 = 2."
            },
            {
                q: "arcsin(√3/2) + arccos(1/2) yig‘indisini toping.",
                options: ["2π/3", "π/2", "π/3", "5π/6"],
                correct: "2π/3",
                explanation: "arcsin(√3/2) = π/3, arccos(1/2) = π/3. Yig‘indi: 2π/3."
            }
        ]
    },
    {
        id: "topic_7",
        name: "7. Matematik analiz asoslari (Hosila va Integral)",
        subtopics: [
            "Hosila olish qoidalari, murakkab funksiya hosilasi, urinma tenglamasi.",
            "Hosila yordamida funksiyani tekshirish (ekstremum nuqtalar, eng katta va eng kichik qiymatlar).",
            "Boshlang‘ich funksiya va aniqmas integral.",
            "Aniq integral va Nyuton-Leybnits formulasi, egri chiziqli trapetsiya yuzi."
        ],
        questions: [
            {
                q: "f(x) = x³ - 3x² + 5 funksiyaning x₀ = 2 nuqtadagi hosilasini toping.",
                options: ["0", "6", "-6", "12"],
                correct: "0",
                explanation: "f'(x) = 3x² - 6x => f'(2) = 12 - 12 = 0."
            },
            {
                q: "∫₀² 3x² dx aniq integralni hisoblang.",
                options: ["8", "6", "12", "4"],
                correct: "8",
                explanation: "Boshlang‘ich funksiya F(x) = x³. F(2) - F(0) = 8 - 0 = 8."
            }
        ]
    }
];

// Imtihon variantlari (10 ta Mock Variant)
const certMathMocks = Array.from({ length: 10 }, (_, idx) => {
    const variantNum = idx + 1;
    // Barcha mavzulardan murakkab savollarni yig'ib variant hosil qiladi (keyin alohida 35-45 talik variantlar bilan boyitiladi)
    const combinedQuestions = certMathTopics.flatMap(topic =>
        topic.questions.map(q => ({
            ...q,
            topicId: topic.id,
            topicName: topic.name
        }))
    );

    return {
        name: `Variant ${variantNum}`,
        meta: `Imtihon varianti (${combinedQuestions.length} ta savol • keyin 35-45 taga kengaytiriladi)`,
        noteTitle: `Milliy Sertifikat — ${variantNum}-Imtihon Varianti`,
        noteText: "Haqiqiy imtihon formati: barcha 7 ta bo‘limdan aralash murakkab savollar. Yakunda A+, A, B+, B, C+, C darajasi va xatolar tahlili beriladi.",
        questions: combinedQuestions
    };
});
