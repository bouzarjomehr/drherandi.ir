/* Load the single shared footer fragment on every page. */
document.addEventListener("DOMContentLoaded", async () => {
  const target = document.querySelector("[data-site-footer]");
  if (!target) return;

  try {
    const response = await fetch("/footer.html", { cache: "no-cache" });
    if (!response.ok) throw new Error("Footer could not be loaded");
    target.innerHTML = await response.text();
  } catch (error) {
    console.error("Shared footer loading failed:", error);
  }
});
