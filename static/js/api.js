const api = {
  async request(url, options = {}) {
    const response = await fetch(url, {
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      },
      ...options
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await response.json() : null;

    if (!response.ok) {
      throw new Error(data?.message || "Request failed.");
    }

    return data;
  },

  getSession() {
    return this.request("/api/auth/session");
  },

  login(payload) {
    return this.request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },

  signup(payload) {
    return this.request("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },

  logout() {
    return this.request("/api/auth/logout", { method: "POST" });
  },

  discoverRecipes(params) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/api/recipes/discover?${query}`);
  },

  findByIngredients(ingredients) {
    const query = new URLSearchParams({ ingredients }).toString();
    return this.request(`/api/recipes/ingredients?${query}`);
  },

  randomRecipe() {
    return this.request("/api/recipes/random");
  },

  recipeDetails(id) {
    return this.request(`/api/recipes/${id}`);
  },

  favorites() {
    return this.request("/api/favorites");
  },

  addFavorite(payload) {
    return this.request("/api/favorites", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },

  removeFavorite(recipeId) {
    return this.request(`/api/favorites/${recipeId}`, { method: "DELETE" });
  },

  profile() {
    return this.request("/api/user/profile");
  },

  updatePreferences(payload) {
    return this.request("/api/user/preferences", {
      method: "PUT",
      body: JSON.stringify(payload)
    });
  },

  askChef(payload) {
    return this.request("/api/ai/chef", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  }
};
