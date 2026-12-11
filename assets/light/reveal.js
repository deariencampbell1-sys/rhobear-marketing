// Scroll reveal: each .reveal fades in and rises once, when it is 10% inside the viewport.
document.documentElement.classList.add("js");
addEventListener("DOMContentLoaded", () => {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("in"));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -10% 0px" });
  els.forEach((el) => io.observe(el));
});
// The address pill: copy, then say so in the page's own word (data-done).
addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b || !navigator.clipboard) return;
  // A refused copy leaves the button as it was; a second click while it says "done" keeps the first label and restarts the timer.
  navigator.clipboard.writeText(b.dataset.copy).then(() => {
    if (!b.dataset.was) b.dataset.was = b.textContent;
    b.textContent = b.dataset.done;
    clearTimeout(b.copyTimer);
    b.copyTimer = setTimeout(() => { b.textContent = b.dataset.was; delete b.dataset.was; }, 1600);
  }, () => {});
});
