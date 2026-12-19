const themeToggle = document.getElementById("toggle");
const noteEl = document.getElementById("note");
const STORAGE_KEY = "ex22-theme";

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeToggle.checked = isDark;
  noteEl.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

try {
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark") {
    applyTheme(true);
  }
} catch (_) {
  // Ignore storage errors in restricted environments
}

themeToggle.addEventListener("change", () => {
  const isDark = themeToggle.checked;
  applyTheme(isDark);
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch (_) {
    // Ignore storage errors in restricted environments
  }
});
