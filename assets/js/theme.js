
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);
});

// Apply theme
function applyTheme(theme) {
  document.body.classList.remove("theme-light","theme-dark","theme-midnight","theme-neon");
  document.body.classList.add(`theme-${theme}`);
  localStorage.setItem("theme", theme);

  // icon button update
  const iconBtn = document.getElementById("themeIcon");
  if (iconBtn) {
    iconBtn.innerHTML = theme === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
  }

  // sync selects that have data-theme-selector
  const sel = document.querySelectorAll('select[data-theme-selector]');
  sel.forEach(s => s.value = theme);
}

// toggle on icon click
document.addEventListener("click", (e) => {
  if (e.target.closest("#themeIcon")) {
    const current = localStorage.getItem("theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
  }
});
