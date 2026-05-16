const express = require("express");

const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/profile", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.session.user.id).select("name email preferences favorites createdAt");

    res.json({
      profile: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        preferences: user.preferences,
        favorites: user.favorites,
        joinedAt: user.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
});

router.put("/preferences", requireAuth, async (req, res, next) => {
  try {
    const { diet, cuisine, budget, theme } = req.body;
    const user = await User.findById(req.session.user.id);

    user.preferences = {
      diet: diet || user.preferences.diet,
      cuisine: cuisine || user.preferences.cuisine,
      budget: budget || user.preferences.budget,
      theme: theme || user.preferences.theme
    };

    await user.save();

    res.json({ message: "Preferences updated successfully.", preferences: user.preferences });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
