export const initialCategories = [
  {
    id: 1,
    name: "Chemistry",
    subcategories: [
      {
        id: 11,
        name: "Electrochemistry",
        questions: [
          { id: 111, type: "essay", question: "What is oxidation?" },
          { 
            id: 112, 
            type: "objective", 
            question: "Which of these is a cathode reaction?",
            options: ["A) Gain of electrons", "B) Loss of electrons", "C) Neutralization", "D) Combustion", "E) Evaporation"],
            correct: "A" 
          },
        ],
      },
    ],
    questions: [],
  },
];