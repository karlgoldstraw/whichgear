// Gentle entrance animations for the refined designs. Nothing is hidden unless
// this script runs, and it does nothing for visitors who ask for reduced motion.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll("[data-reveal]");
  document.documentElement.classList.add("has-motion");
  const seen = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = i * 90 + "ms";
        entry.target.classList.add("is-seen");
        seen.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach(function (item) {
    seen.observe(item);
  });
})();
