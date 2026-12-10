"use strict";

const menuToggle = document.getElementById("menu-toggle");
const siteRail = document.getElementById("site-rail");

menuToggle?.addEventListener("click", () => {
  const expanded = siteRail?.classList.toggle("nav-open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(expanded));
});

siteRail?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteRail.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !siteRail?.classList.contains("nav-open")) return;
  siteRail.classList.remove("nav-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.focus();
});
