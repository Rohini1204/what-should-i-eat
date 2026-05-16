function renderFavorites(favorites) {
  const target = document.querySelector("#favoritesGrid");

  if (!favorites.length) {
    target.innerHTML = `
      <div class="empty-state">
        <div>
          <h3>Your favorites list is empty</h3>
          <p class="muted">Save meals from the home page or meal detail page to keep them here.</p>
        </div>
      </div>
    `;
    return;
  }

  target.innerHTML = `<div class="meal-grid">
    ${favorites
      .map(
        (recipe) => `
          <article class="card meal-card card-hover">
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="meal-card-body">
              <div>
                <h3>${recipe.title}</h3>
                <p class="muted">${recipe.calories || 0} cal • ${recipe.readyInMinutes || 0} min</p>
              </div>
              <div class="meal-card-actions">
                <a class="btn btn-secondary" href="/meal?id=${recipe.recipeId}">Open</a>
                <button class="btn btn-primary remove-favorite-btn" data-id="${recipe.recipeId}">Remove</button>
              </div>
            </div>
          </article>
        `
      )
      .join("")}
  </div>`;

  document.querySelectorAll(".remove-favorite-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await api.removeFavorite(button.dataset.id);
        createToast("Favorite removed.");
        initFavoritesPage();
      } catch (error) {
        createToast(error.message, "error");
      }
    });
  });
}

async function initFavoritesPage() {
  const target = document.querySelector("#favoritesGrid");
  target.innerHTML = `<div class="loading-state"><div class="spinner"></div></div>`;

  try {
    const { favorites } = await api.favorites();
    renderFavorites(favorites);
    document.querySelector("#favoritesCount").textContent = favorites.length;
  } catch (error) {
    target.innerHTML = `<div class="empty-state"><p>${error.message}</p></div>`;
  }
}

document.addEventListener("DOMContentLoaded", initFavoritesPage);
