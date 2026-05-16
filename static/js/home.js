function renderRecipes(recipes, target) {
  if (!recipes.length) {
    target.innerHTML = `
      <div class="empty-state">
        <div>
          <h3>No meals matched this search</h3>
          <p class="muted">Try widening the filters or using a different ingredient mix.</p>
        </div>
      </div>
    `;
    return;
  }

  target.innerHTML = `<div class="meal-grid">${recipes.map((recipe) => renderMealCard(recipe)).join("")}</div>`;
  attachFavoriteHandlers();
}

async function loadRecommendedMeals(params = {}) {
  const target = document.querySelector("#recommendedMeals");
  target.innerHTML = `
    <div class="meal-grid">
      ${Array.from({ length: 6 })
        .map(
          () => `
            <div class="card">
              <div class="skeleton" style="height:210px;"></div>
              <div style="padding:1rem;display:grid;gap:0.75rem;">
                <div class="skeleton" style="height:22px;border-radius:12px;"></div>
                <div class="skeleton" style="height:16px;border-radius:12px;"></div>
                <div class="skeleton" style="height:40px;border-radius:16px;"></div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;

  try {
    const { recipes } = await api.discoverRecipes(params);
    renderRecipes(recipes, target);
  } catch (error) {
    target.innerHTML = `<div class="empty-state"><p>${error.message}</p></div>`;
  }
}

function setupCategories() {
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-category]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      loadRecommendedMeals({ category: button.dataset.category });
    });
  });
}

function setupFilters() {
  const form = document.querySelector("#filtersForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const params = Object.fromEntries(formData.entries());
    await loadRecommendedMeals(params);
  });
}

function setupIngredientsSearch() {
  const form = document.querySelector("#ingredientsForm");
  const output = document.querySelector("#ingredientResults");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ingredients = document.querySelector("#ingredientsInput").value;
    output.innerHTML = `<div class="loading-state"><div class="spinner"></div></div>`;

    try {
      const { recipes } = await api.findByIngredients(ingredients);
      renderRecipes(recipes, output);
    } catch (error) {
      output.innerHTML = `<div class="empty-state"><p>${error.message}</p></div>`;
    }
  });
}

function setupRoulette() {
  const button = document.querySelector("#surpriseBtn");
  const display = document.querySelector("#rouletteDisplay");

  button?.addEventListener("click", async () => {
    display.classList.add("spinning");
    display.innerHTML = `<div><div class="spinner" style="margin:0 auto 0.75rem;"></div><p>Spinning the meal roulette...</p></div>`;

    try {
      const { recipe } = await api.randomRecipe();
      display.classList.remove("spinning");
      display.innerHTML = `
        <div>
          <h3>${recipe.title}</h3>
          <p class="muted">${recipe.calories} calories • ${recipe.readyInMinutes} min</p>
          <a class="btn btn-primary" href="/meal?id=${recipe.id}">Open Meal</a>
        </div>
      `;
    } catch (error) {
      display.classList.remove("spinning");
      display.innerHTML = `<p>${error.message}</p>`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadRecommendedMeals();
  setupCategories();
  setupFilters();
  setupIngredientsSearch();
  setupRoulette();
});
