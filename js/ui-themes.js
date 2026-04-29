let currentTheme = localStorage.getItem("app_theme") || "standard";

function changeTheme() {
  currentTheme = document.getElementById('theme-selector').value;
  localStorage.setItem("app_theme", currentTheme);
  applyTheme();
}

function applyTheme() {
  document.body.className = (currentTheme === "standard") ? "" : `theme-${currentTheme}`;
  const selector = document.getElementById('theme-selector');
  if (selector) selector.value = currentTheme;
  createBgElements();
}

function createBgElements() {
  const container = document.getElementById('bg-elements');
  if (!container) return;
  
  container.innerHTML = '';
  const icons = {
    "standard": { items: ["🌿", "🌱", "☁️"], anim: "float-down" },
    "garden": { items: ["🌸", "🌼", "🦋", "🐝"], anim: "float-down" },
    "space": { items: ["⭐", "🌙", "🚀", "🌌"], anim: "float-up" },
    "ocean": { items: ["🐟", "🐠", "🫧", "🌊"], anim: "float-up" },
    "desert": { items: ["🏝️", "🐪", "☀️", "🌴"], anim: "float-down" }
  };
  
  const config = icons[currentTheme] || icons["standard"];
  for (let i = 0; i < 15; i++) {
    const item = document.createElement('div');
    item.className = `floating-item ${config.anim}`;
    item.textContent = config.items[Math.floor(Math.random() * config.items.length)];
    item.style.left = Math.random() * 100 + 'vw';
    item.style.animationDelay = Math.random() * 20 + 's';
    item.style.fontSize = (Math.random() * 2 + 1) + 'rem';
    container.appendChild(item);
  }
}
