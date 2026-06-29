const parts = ["neoh.i.s.a.belle+devportfolio", "@gmail.com"];
const address = parts.join(String.fromCharCode(64));

const link = document.getElementById("email-link");

if (link) {
  link.textContent = address;
  link.setAttribute("href", "mailto:" + address);
}

const button = document.getElementById("copy-email");

if (button) {
  const label = button.querySelector("[data-copy-label]");
  const originalText = label ? label.textContent : "";
  let resetTimer;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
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
