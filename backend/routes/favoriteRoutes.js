const express = require("express");

const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.session.user.id).select("favorites");
    res.json({ favorites: user?.favorites || [] });
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { recipeId, title, image, readyInMinutes, calories, cuisine } = req.body;

    if (!recipeId || !title) {
      return res.status(400).json({ message: "Recipe id and title are required." });
    }

    const user = await User.findById(req.session.user.id);
    const alreadySaved = user.favorites.some((item) => item.recipeId === String(recipeId));

    if (alreadySaved) {
      return res.status(409).json({ message: "This meal is already in your favorites." });
    }

    user.favorites.unshift({
      recipeId: String(recipeId),
      title,
      image,
      readyInMinutes,
      calories,
      cuisine
    });

    await user.save();

    res.status(201).json({ message: "Meal saved to favorites.", favorites: user.favorites });
  } catch (error) {
    next(error);
  }
});

router.delete("/:recipeId", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.session.user.id);
    user.favorites = user.favorites.filter((item) => item.recipeId !== req.params.recipeId);
    await user.save();

    res.json({ message: "Meal removed from favorites.", favorites: user.favorites });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
