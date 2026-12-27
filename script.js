const links = [...document.querySelectorAll(".nav a")];
const sections = links.map((link) => document.querySelector(link.hash));

function markCurrentSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections.length - 1
    : sections.findLastIndex((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4);

  links.forEach((link, index) => {
    if (index === current) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", markCurrentSection, { passive: true });
window.addEventListener("resize", markCurrentSection);
markCurrentSection();

const infoButtons = document.querySelectorAll(".info button");

function openOnly(button) {
  infoButtons.forEach((other) => other.setAttribute("aria-expanded", String(other === button)));
}

infoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openOnly(button.getAttribute("aria-expanded") === "true" ? null : button);
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".info")) {
    openOnly(null);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    openOnly(null);
  }
});
