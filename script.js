const navLinks = document.querySelectorAll(".nav-link");
const dockItems = document.querySelectorAll(".dock-item");
const sideDots = document.querySelectorAll(".s-dot");
const panels = document.querySelectorAll(".tab-panel");

function activateTab(tab) {
  [...navLinks, ...dockItems, ...sideDots].forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === tab);
  });
  panels.forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${tab}`);
  });
}

[...navLinks, ...dockItems, ...sideDots].forEach((el) => {
  el.addEventListener("click", () => activateTab(el.dataset.tab));
});

const copyBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("rajanverma828452@gmail.com");
  } catch (_) {}
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
});
