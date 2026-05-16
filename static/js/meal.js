document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("id");
  const state = document.querySelector("#mealState");

  if (!recipeId) {
    state.innerHTML = `<div class="empty-state"><p>No meal selected.</p></div>`;
    return;
  }

  state.innerHTML = `<div class="loading-state"><div class="spinner"></div></div>`;

  try {
    const { recipe } = await api.recipeDetails(recipeId);
    state.innerHTML = `
      <section class="meal-layout">
        <div class="grid" style="gap:1.25rem;">
          <article class="card meal-hero">
            <img src="${recipe.image}" alt="${recipe.title}">
          </article>
          <article class="card meal-content glass-panel">
            <div class="section-heading">
              <div>
                <h1>${recipe.title}</h1>
                <p>${recipe.summary || "A flavorful meal curated to match your cravings."}</p>
              </div>
            </div>
            <div class="chip-row" style="margin-bottom:1rem;">
              <span class="chip">${recipe.calories || 0} calories</span>
              <span class="chip">${recipe.readyInMinutes || 0} minutes</span>
              <span class="chip">${recipe.cuisine || "Mixed cuisine"}</span>
              <span class="chip">${recipe.servings || 1} servings</span>
            </div>
            <div class="meal-card-actions">
              <button class="btn btn-primary" id="saveMealBtn">Save to favorites</button>
              <a class="btn btn-secondary" href="/">Back to discover</a>
            </div>
          </article>
        </div>
        <aside class="grid" style="gap:1.25rem;">
          <article class="card meal-sidebar glass-panel">
            <h2>Ingredients</h2>
            <ul>
              ${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="card meal-sidebar glass-panel">
            <h2>Instructions</h2>
            <ol class="steps-list">
              ${recipe.instructions.map((step) => `<li>${step}</li>`).join("")}
            </ol>
          </article>
        </aside>
      </section>
    `;

    document.querySelector("#saveMealBtn")?.addEventListener("click", async () => {
      try {
        await api.addFavorite({
          recipeId: recipe.id,
          title: recipe.title,
          image: recipe.image,
          readyInMinutes: recipe.readyInMinutes,
          calories: recipe.calories,
          cuisine: recipe.cuisine
        });
        createToast("Meal saved to favorites.");
      } catch (error) {
        createToast(error.message, "error");
      }
    });
  } catch (error) {
    state.innerHTML = `<div class="empty-state"><p>${error.message}</p></div>`;
  }
});
