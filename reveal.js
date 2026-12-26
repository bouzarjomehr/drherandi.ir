/* Scroll-triggered reveal animation shared across all public pages. */
document.addEventListener("DOMContentLoaded", () => {
  const groups = [
    ...document.querySelectorAll(".screen"),
    ...document.querySelectorAll(
      ".contact-page .topline, .contact-page .page > .hero, .contact-page .page > .section, " +
      ".event-page .event-hero, .event-page .event-section, .event-page .event-contact, .event-page .event-archive"
    )
  ];

  groups.forEach((group) => {
    group.classList.add("reveal-group");
    group.querySelectorAll(".reveal").forEach((item) => item.classList.add("reveal-item"));
  });

  if (!("IntersectionObserver" in window)) {
    groups.forEach((group) => {
      group.classList.add("is-visible");
      group.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    });
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const group = entry.target;
      group.classList.add("is-visible");
      group.querySelectorAll(".reveal").forEach((item, index) => {
        window.setTimeout(() => item.classList.add("is-visible"), Math.min(index * 90, 360));
      });
      currentObserver.unobserve(group);
    });
  }, {
    root: null,
    rootMargin: "0px",
    threshold: 0.12
  });

  groups.forEach((group) => observer.observe(group));
});
