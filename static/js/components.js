function buildNavbar(user) {
  const pathname = window.location.pathname;
  const linkClass = (path) => (pathname === path ? "active" : "");

  return `
    <header class="site-header">
      <nav class="navbar glass-panel" id="navbar">
        <a href="/" class="brand">
          <span class="brand-mark">WS</span>
          <span>What Should I Eat?</span>
        </a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">☰</button>
        <div class="nav-links">
          <a href="/" class="${linkClass("/")}">Home</a>
          <a href="/favorites" class="${linkClass("/favorites")}">Favorites</a>
          <a href="/profile" class="${linkClass("/profile")}">Profile</a>
          <a href="/ai-chef" class="${linkClass("/ai-chef")}">AI Chef</a>
        </div>
        <div class="nav-actions">
          <button class="btn btn-secondary" id="themeToggle" type="button">Theme</button>
          ${
            user
              ? `<button class="btn btn-primary" id="logoutBtn" type="button">Logout</button>`
              : `<a class="btn btn-secondary" href="/login">Login</a><a class="btn btn-primary" href="/signup">Sign Up</a>`
          }
        </div>
      </nav>
    </header>
  `;
}

function buildFooter() {
  return `
    <footer class="site-footer glass-panel">
      <p>Cook smarter, eat better, and discover meals that fit your vibe.</p>
      <div class="footer-links">
        <a href="/">Discover</a>
        <a href="/favorites">Favorites</a>
        <a href="/profile">Profile</a>
        <a href="/ai-chef">AI Chef</a>
      </div>
    </footer>
  `;
}

function createToast(message, type = "success") {
  const stack = document.querySelector("#toastStack");
  if (!stack) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3200);
}

function renderMealCard(recipe, showFavorite = true) {
  const encodedRecipe = encodeURIComponent(JSON.stringify(recipe));

  return `
    <article class="card meal-card card-hover">
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="meal-card-body">
        <div>
          <h3>${recipe.title}</h3>
          <p class="muted">${recipe.summary || "Tasty meal idea tailored to your filters."}</p>
        </div>
        <div class="meal-card-meta">
          <span class="tag">${recipe.calories || 0} cal</span>
          <span class="tag">${recipe.readyInMinutes || 0} min</span>
          <span class="tag">${recipe.cuisine || "Mixed"}</span>
        </div>
        <div class="meal-card-actions">
          <a class="btn btn-secondary" href="/meal?id=${recipe.id}">View details</a>
          ${showFavorite ? `<button class="btn btn-primary save-favorite-btn" data-recipe="${encodedRecipe}">Save</button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function attachFavoriteHandlers() {
  document.querySelectorAll(".save-favorite-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        const recipe = JSON.parse(decodeURIComponent(button.dataset.recipe));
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
  });
}
