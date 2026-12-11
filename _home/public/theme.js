// Theme before first paint: the saved choice, else the OS setting (handled by CSS).
// Same localStorage key as every app on the origin.
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.dataset.theme = saved;
