const contrastButton = document.querySelector("#contraste");
const contrastKey = "nice-etoile-contraste";
const contrastPreference = window.matchMedia("(prefers-contrast: more)");

let contrastSetting;
try {
  contrastSetting = localStorage.getItem(contrastKey);
} catch {
  // The setting can still be changed for the current page.
}

function showContrast(enabled) {
  document.documentElement.dataset.contrast = enabled ? "high" : "standard";
  contrastButton.setAttribute("aria-pressed", String(enabled));
}

showContrast(contrastSetting ? contrastSetting === "high" : contrastPreference.matches);
contrastButton.hidden = false;

contrastButton.addEventListener("click", () => {
  const enabled = contrastButton.getAttribute("aria-pressed") !== "true";
  contrastSetting = enabled ? "high" : "standard";
  showContrast(enabled);
  try {
    localStorage.setItem(contrastKey, contrastSetting);
  } catch {
    // Keep the new setting active on the current page.
  }
});

contrastPreference.addEventListener("change", (event) => {
  if (!contrastSetting) showContrast(event.matches);
});
