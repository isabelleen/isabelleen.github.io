const root = document.documentElement;
const button = document.getElementById("theme-toggle");

if (button) {
  button.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {}
  });
}
