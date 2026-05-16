const express = require("express");

const { generateChefSuggestions } = require("../services/geminiService");

const router = express.Router();

router.post("/chef", async (req, res, next) => {
  try {
    const { prompt, preferences } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Please enter a prompt for AI Chef." });
    }

    const response = await generateChefSuggestions(prompt, preferences);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
