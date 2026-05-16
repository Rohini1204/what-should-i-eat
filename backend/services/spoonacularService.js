const SPOONACULAR_BASE_URL = "https://api.spoonacular.com";

const mockRecipes = [
  {
    id: "101",
    title: "Garlic Veggie Power Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    readyInMinutes: 25,
    servings: 2,
    calories: 420,
    cuisine: "Mediterranean",
    summary: "A balanced bowl with roasted vegetables, grains, and creamy garlic yogurt.",
    ingredients: ["quinoa", "broccoli", "carrots", "chickpeas", "garlic yogurt"],
    instructions: [
      "Cook quinoa according to package instructions.",
      "Roast vegetables and chickpeas until golden.",
      "Assemble in a bowl and finish with garlic yogurt."
    ]
  },
  {
    id: "102",
    title: "Budget Chicken Rice Skillet",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    readyInMinutes: 30,
    servings: 3,
    calories: 510,
    cuisine: "American",
    summary: "A high-value one-pan chicken and rice dinner with bold seasoning.",
    ingredients: ["chicken", "rice", "bell pepper", "onion", "paprika"],
    instructions: [
      "Brown the chicken with spices.",
      "Saute onion and pepper, then stir in rice.",
      "Simmer until the rice is tender and fluffy."
    ]
  },
  {
    id: "103",
    title: "Protein Breakfast Toast Stack",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    readyInMinutes: 15,
    servings: 1,
    calories: 380,
    cuisine: "Fusion",
    summary: "Quick toast stacked with eggs, cottage cheese, and chili crunch.",
    ingredients: ["bread", "eggs", "cottage cheese", "spinach", "chili flakes"],
    instructions: [
      "Toast the bread until crisp.",
      "Scramble eggs with spinach.",
      "Layer with cottage cheese and eggs, then finish with chili flakes."
    ]
  }
];

function normalizeRecipe(recipe) {
  const nutrients = recipe.nutrition?.nutrients || [];
  const calorieEntry = nutrients.find((item) => item.name === "Calories");

  return {
    id: String(recipe.id),
    title: recipe.title,
    image: recipe.image,
    readyInMinutes: recipe.readyInMinutes || 0,
    servings: recipe.servings || 1,
    calories: Math.round(calorieEntry?.amount || recipe.calories || 0),
    cuisine: recipe.cuisines?.[0] || recipe.cuisine || "Mixed",
    summary: recipe.summary?.replace(/<[^>]+>/g, "") || "",
    ingredients: recipe.extendedIngredients?.map((item) => item.original) || recipe.ingredients || [],
    instructions:
      recipe.analyzedInstructions?.[0]?.steps?.map((step) => step.step) ||
      recipe.instructions?.split(". ").filter(Boolean) ||
      recipe.instructions ||
      []
  };
}

function buildDiscoverParams(filters) {
  const params = new URLSearchParams({
    apiKey: process.env.SPOONACULAR_API_KEY || "",
    addRecipeNutrition: "true",
    fillIngredients: "true",
    number: "12",
    sort: "popularity"
  });

  const moodMap = {
    cozy: "pasta",
    energetic: "salad",
    indulgent: "dessert",
    focused: "high-protein",
    relaxed: "soup"
  };

  const budgetMap = {
    low: "1",
    medium: "2",
    high: "3"
  };

  if (filters.cuisine && filters.cuisine !== "Any") params.set("cuisine", filters.cuisine);
  if (filters.diet && filters.diet !== "Any") params.set("diet", filters.diet);
  if (filters.calories) params.set("maxCalories", filters.calories);
  if (filters.budget) params.set("maxPrice", budgetMap[filters.budget] || "3");
  if (filters.category) params.set("query", filters.category);
  if (filters.mood) params.set("query", moodMap[filters.mood] || filters.mood);

  return params;
}

async function requestSpoonacular(path, params) {
  const url = `${SPOONACULAR_BASE_URL}${path}?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Spoonacular request failed: ${text}`);
  }

  return response.json();
}

async function discoverRecipes(filters) {
  if (!process.env.SPOONACULAR_API_KEY) {
    return mockRecipes;
  }

  const data = await requestSpoonacular("/recipes/complexSearch", buildDiscoverParams(filters));
  return (data.results || []).map(normalizeRecipe);
}

async function getRecipesByIngredients(ingredients) {
  if (!ingredients.trim() || !process.env.SPOONACULAR_API_KEY) {
    return mockRecipes.filter((recipe) =>
      ingredients
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .some((ingredient) => ingredient && recipe.ingredients.join(" ").toLowerCase().includes(ingredient))
    );
  }

  const params = new URLSearchParams({
    apiKey: process.env.SPOONACULAR_API_KEY,
    ingredients,
    number: "12",
    ranking: "1",
    ignorePantry: "true"
  });

  const list = await requestSpoonacular("/recipes/findByIngredients", params);
  const recipes = await Promise.all(list.map((item) => getRecipeDetails(item.id)));
  return recipes;
}

async function getRandomRecipe() {
  if (!process.env.SPOONACULAR_API_KEY) {
    return mockRecipes[Math.floor(Math.random() * mockRecipes.length)];
  }

  const params = new URLSearchParams({
    apiKey: process.env.SPOONACULAR_API_KEY,
    number: "1"
  });

  const data = await requestSpoonacular("/recipes/random", params);
  return normalizeRecipe(data.recipes[0]);
}

async function getRecipeDetails(id) {
  const fallback = mockRecipes.find((recipe) => recipe.id === String(id));
  if (!process.env.SPOONACULAR_API_KEY) {
    return fallback || mockRecipes[0];
  }

  const params = new URLSearchParams({
    apiKey: process.env.SPOONACULAR_API_KEY,
    includeNutrition: "true"
  });

  const data = await requestSpoonacular(`/recipes/${id}/information`, params);
  return normalizeRecipe(data);
}

module.exports = {
  discoverRecipes,
  getRecipeDetails,
  getRandomRecipe,
  getRecipesByIngredients
};
