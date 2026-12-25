/* Shared reveal animation for homepage, contact and events pages. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(
    ".contact-page .topline, .contact-page .page > .hero, .contact-page .page > .section, " +
    ".event-page .event-hero, .event-page .event-section, .event-page .event-contact, .event-page .event-archive"
  ).forEach((element) => element.classList.add("reveal"));

  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px 140px 0px",
    threshold: 0.01
  });

  elements.forEach((element) => observer.observe(element));

  const firstHero = document.querySelector(".hero.reveal, .event-hero.reveal");
  if (firstHero) firstHero.classList.add("is-visible");
});