const theme = {
  getCurrent() {
    return localStorage.getItem("wsie-theme") || "dark";
  },

  apply(nextTheme) {
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("wsie-theme", nextTheme);
  },

  toggle() {
    const nextTheme = this.getCurrent() === "dark" ? "light" : "dark";
    this.apply(nextTheme);
    document.dispatchEvent(new CustomEvent("theme:changed", { detail: nextTheme }));
  }
};

theme.apply(theme.getCurrent());
