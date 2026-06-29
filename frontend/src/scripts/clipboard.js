const button = document.getElementById("copy-email");

if (button) {
  const label = button.querySelector("[data-copy-label]");
  const email = button.dataset.email ?? "";
  const originalText = label ? label.textContent : "";
  let resetTimer;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = "Copied!";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        if (label) label.textContent = originalText;
      }, 1500);
    } catch (e) {
      if (label) label.textContent = "Press Ctrl+C";
    }
  });
}
