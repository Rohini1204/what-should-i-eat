document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#loginForm");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Logging in...";

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      await api.login(payload);
      createToast("Welcome back.");
      window.location.href = "/";
    } catch (error) {
      createToast(error.message, "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Login";
    }
  });
});
