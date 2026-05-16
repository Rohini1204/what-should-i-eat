document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#signupForm");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = Object.fromEntries(new FormData(form).entries());
    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Creating account...";

    try {
      await api.signup(payload);
      createToast("Account created successfully.");
      window.location.href = "/";
    } catch (error) {
      createToast(error.message, "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Create account";
    }
  });
});
