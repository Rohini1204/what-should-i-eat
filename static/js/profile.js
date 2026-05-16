function renderSavedMiniList(favorites) {
  const target = document.querySelector("#savedMiniList");

  if (!favorites.length) {
    target.innerHTML = `<p class="muted">No saved meals yet. Start exploring and save your favorites.</p>`;
    return;
  }

  target.innerHTML = favorites
    .slice(0, 4)
    .map(
      (item) => `
        <a class="saved-mini-item" href="/meal?id=${item.recipeId}">
          <img src="${item.image}" alt="${item.title}">
          <div>
            <strong>${item.title}</strong>
            <p class="muted">${item.calories || 0} cal • ${item.readyInMinutes || 0} min</p>
          </div>
        </a>
      `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", async () => {
  const profileState = document.querySelector("#profileState");
  const preferencesForm = document.querySelector("#preferencesForm");

  try {
    const { profile } = await api.profile();
    profileState.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>${profile.name}</h1>
          <p class="muted">${profile.email}</p>
        </div>
        <span class="tag">${profile.favorites.length} saved meals</span>
      </div>
      <div class="chip-row" style="margin-top:1rem;">
        <span class="chip">Diet: ${profile.preferences.diet}</span>
        <span class="chip">Cuisine: ${profile.preferences.cuisine}</span>
        <span class="chip">Budget: ${profile.preferences.budget}</span>
        <span class="chip">Theme: ${profile.preferences.theme}</span>
      </div>
    `;

    preferencesForm.diet.value = profile.preferences.diet;
    preferencesForm.cuisine.value = profile.preferences.cuisine;
    preferencesForm.budget.value = profile.preferences.budget;
    preferencesForm.theme.value = profile.preferences.theme;
    renderSavedMiniList(profile.favorites);
  } catch (error) {
    profileState.innerHTML = `<p>${error.message}</p>`;
  }

  preferencesForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const payload = Object.fromEntries(new FormData(preferencesForm).entries());
      await api.updatePreferences(payload);
      theme.apply(payload.theme);
      createToast("Preferences updated.");
    } catch (error) {
      createToast(error.message, "error");
    }
  });
});
