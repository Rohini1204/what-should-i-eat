function renderChefResults(data) {
  const target = document.querySelector("#chefResults");

  target.innerHTML = `
    <div>
      <span class="tag">${data.source === "gemini" ? "Gemini AI Studio" : "Fallback mode"}</span>
      <h2>${data.headline}</h2>
    </div>
    <div class="chef-result-list">
      ${data.suggestions
        .map(
          (item) => `
            <article class="chef-result-item">
              <div class="section-heading" style="margin-bottom:1rem;">
                <div>
                  <h3>${item.title}</h3>
                  <p>${item.whyItFits}</p>
                </div>
                <span class="tag">${item.calories} cal</span>
              </div>
              <p><strong>Ingredients:</strong> ${item.ingredients.join(", ")}</p>
              <ol class="steps-list">
                ${item.steps.map((step) => `<li>${step}</li>`).join("")}
              </ol>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#chefForm");
  const promptInput = document.querySelector("#chefPrompt");
  const resultArea = document.querySelector("#chefResults");

  document.querySelectorAll("[data-example-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      promptInput.value = button.dataset.examplePrompt;
      promptInput.focus();
    });
  });

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    resultArea.innerHTML = `<div class="loading-state"><div><div class="spinner" style="margin:0 auto 0.75rem;"></div><p>AI Chef is cooking up ideas...</p></div></div>`;

    try {
      const response = await api.askChef({
        prompt: payload.prompt,
        preferences: {
          diet: payload.diet,
          cuisine: payload.cuisine
        }
      });
      renderChefResults(response);
    } catch (error) {
      resultArea.innerHTML = `<div class="empty-state"><p>${error.message}</p></div>`;
    }
  });
});
