/**
 * Portfolio interactions: section navigation, skill accordions,
 * contact-link copying, and the character status indicator.
 */

const sections = [...document.querySelectorAll(".section")];
const navigationButtons = [...document.querySelectorAll("[data-target]")];
const validSectionIds = new Set(sections.map((section) => section.id));

function showSection(sectionId) {
  if (!validSectionIds.has(sectionId)) return;

  sections.forEach((section) => {
    section.classList.toggle("active", section.id === sectionId);
  });

  navigationButtons.forEach((button) => {
    const isActive = button.dataset.target === sectionId;
    button.classList.toggle("active", isActive);
    if (isActive) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if (window.location.hash !== `#${sectionId}`) {
    history.replaceState(null, "", `#${sectionId}`);
  }
}

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => showSection(button.dataset.target));
});

// Skill cards are independent disclosure controls.
document.querySelectorAll(".tech-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".tech-card");
    if (!card) return;
    const isOpen = card.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

// Copy contact details while preserving each link's normal navigation action.
document.querySelectorAll("[data-copy]").forEach((link) => {
  link.addEventListener("click", async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(link.dataset.copy);
      link.classList.add("copied");
      window.setTimeout(() => link.classList.remove("copied"), 1600);
    } catch {
      // Clipboard access may be unavailable outside a secure context.
    }
  });
});

const requestedSection = window.location.hash.slice(1);
showSection(validSectionIds.has(requestedSection) ? requestedSection : "profile");

// Alternate between waiting and typing states with a single recursive timer.
const characterIndicator = document.querySelector(".thought");
function updateCharacterState(state) {
  if (!characterIndicator) return;

  characterIndicator.dataset.state = state;
  const delay = state === "typing"
    ? 3000 + Math.random() * 5000
    : 2000 + Math.random() * 3000;
  const nextState = state === "typing" ? "waiting" : "typing";

  window.setTimeout(() => updateCharacterState(nextState), delay);
}

if (characterIndicator) updateCharacterState("typing");
