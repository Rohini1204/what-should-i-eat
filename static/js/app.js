window.appState = {
  session: null
};

async function hydrateAppShell() {
  const shell = document.querySelector("#appShell");
  const footer = document.querySelector("#appFooter");
  const toastStack = document.querySelector("#toastStack");

  if (!toastStack) {
    const stack = document.createElement("div");
    stack.id = "toastStack";
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }

  try {
    const session = await api.getSession();
    window.appState.session = session;
    if (shell) shell.innerHTML = buildNavbar(session.user);
  } catch (error) {
    if (shell) shell.innerHTML = buildNavbar(null);
  }

  if (footer) footer.innerHTML = buildFooter();

  document.querySelector("#navToggle")?.addEventListener("click", () => {
    document.querySelector("#navbar")?.classList.toggle("open");
  });

  document.querySelector("#themeToggle")?.addEventListener("click", async () => {
    theme.toggle();

    if (window.appState.session?.authenticated) {
      try {
        await api.updatePreferences({ theme: theme.getCurrent() });
      } catch (error) {
        console.warn("Could not persist theme preference.");
      }
    }
  });

  document.querySelector("#logoutBtn")?.addEventListener("click", async () => {
    try {
      await api.logout();
      createToast("You have been logged out.");
      window.location.href = "/login";
    } catch (error) {
      createToast(error.message, "error");
    }
  });
}

document.addEventListener("DOMContentLoaded", hydrateAppShell);
