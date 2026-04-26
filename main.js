const searchForm = document.getElementById("searchForm");
const newsletterForm = document.getElementById("newsletterForm");

function toast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = message;
  document.body.appendChild(el);

  requestAnimationFrame(() => el.classList.add("toast--show"));
  window.setTimeout(() => {
    el.classList.remove("toast--show");
    window.setTimeout(() => el.remove(), 180);
  }, 1800);
}

searchForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const where = new FormData(searchForm).get("where")?.toString().trim() || "";
  const dates = new FormData(searchForm).get("dates")?.toString().trim() || "";
  toast(where ? `Searching trips to ${where}${dates ? ` (${dates})` : ""}…` : "Pick a destination to search.");
});

newsletterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = new FormData(newsletterForm).get("email")?.toString().trim() || "";
  toast(email ? `Subscribed: ${email}` : "Enter an email address.");
  newsletterForm.reset();
});

