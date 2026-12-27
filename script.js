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

const infoButton = document.querySelector(".info button");

function setInfoOpen(open) {
  infoButton.setAttribute("aria-expanded", String(open));
}

infoButton.addEventListener("click", () => {
  setInfoOpen(infoButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".info")) {
    setInfoOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setInfoOpen(false);
  }
});
