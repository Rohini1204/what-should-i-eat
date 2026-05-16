const express = require("express");

const {
  discoverRecipes,
  getRecipeDetails,
  getRandomRecipe,
  getRecipesByIngredients
} = require("../services/spoonacularService");

const router = express.Router();

router.get("/discover", async (req, res, next) => {
  try {
    const recipes = await discoverRecipes(req.query);
    res.json({ recipes });
  } catch (error) {
    next(error);
  }
});

router.get("/ingredients", async (req, res, next) => {
  try {
    const recipes = await getRecipesByIngredients(req.query.ingredients || "");
    res.json({ recipes });
  } catch (error) {
    next(error);
  }
});

router.get("/random", async (req, res, next) => {
  try {
    const recipe = await getRandomRecipe();
    res.json({ recipe });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const recipe = await getRecipeDetails(req.params.id);
    res.json({ recipe });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
