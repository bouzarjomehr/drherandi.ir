/* Load the single shared site header on every public page. */
document.addEventListener("DOMContentLoaded", async () => {
  const target = document.querySelector("[data-site-header]");
  if (!target) return;

  try {
    const response = await fetch("/header.html", { cache: "no-cache" });
    if (!response.ok) throw new Error("Header could not be loaded");
    target.innerHTML = await response.text();
  } catch (error) {
    console.error("Shared header loading failed:", error);
  }
});