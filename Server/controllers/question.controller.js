const { getRandomQuestion } = require("../data/questions");

const getQuestion = async (req, res) => {
  try {
    const question = getRandomQuestion();
    res.json(question);
  } catch (error) {
    console.error("Error fetching question:", error);
    res.status(500).json({ error: "Failed to fetch question" });
  }
};

module.exports = { getQuestion };
