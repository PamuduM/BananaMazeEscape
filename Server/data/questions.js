// Sample math questions for the API challenge
const questions = [
  {
    id: 1,
    question: "What is 5 + 3?",
    solution: "8",
  },
  {
    id: 2,
    question: "What is 10 - 4?",
    solution: "6",
  },
  {
    id: 3,
    question: "What is 7 * 2?",
    solution: "14",
  },
  {
    id: 4,
    question: "What is 20 / 5?",
    solution: "4",
  },
  {
    id: 5,
    question: "What is 15 + 8?",
    solution: "23",
  },
  {
    id: 6,
    question: "What is 100 - 25?",
    solution: "75",
  },
  {
    id: 7,
    question: "What is 6 * 3?",
    solution: "18",
  },
  {
    id: 8,
    question: "What is 50 / 2?",
    solution: "25",
  },
  {
    id: 9,
    question: "What is 12 + 9?",
    solution: "21",
  },
  {
    id: 10,
    question: "What is 30 - 13?",
    solution: "17",
  },
];

function getRandomQuestion() {
  return questions[Math.floor(Math.random() * questions.length)];
}

module.exports = { questions, getRandomQuestion };
