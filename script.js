const body = document.body;
const header = document.querySelector(".header");
const overlay = document.getElementById("block");
const iconOpen = document.getElementById("icon_1"); // hamburger
const iconClose = document.getElementById("icon_2"); // close
const menuCard = document.querySelector(".background");

// header height ke hisaab se overlay top set karo
function setOverlayTop() {
  const h = header.offsetHeight;
  document.documentElement.style.setProperty("--header-h", h + "px");
}
setOverlayTop();
window.addEventListener("resize", setOverlayTop);

function openMenu() {
  overlay.classList.add("open");
  body.classList.add("no-scroll", "menu-open");
}
function closeMenu() {
  overlay.classList.remove("open");
  body.classList.remove("no-scroll", "menu-open");
}

// open
iconOpen.addEventListener("click", openMenu);
// close icon
iconClose.addEventListener("click", closeMenu);

// dark area click -> close
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeMenu();
});

// ESC to close
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// menu link click par close
document.querySelectorAll(".links_1 a").forEach((a) => {
  a.addEventListener("click", closeMenu);
});
