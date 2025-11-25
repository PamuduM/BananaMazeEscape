const express = require("express");
const { getQuestion } = require("../controllers/question.controller");

const router = express.Router();

router.get("/question", getQuestion);

module.exports = router;
