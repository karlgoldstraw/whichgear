// Two small helpers for the page.
(function () {
  // 1. Links to #privacy and #support (the App Store uses them) open that
  //    part of the footer, so the visitor lands on the text itself.
  function openTarget() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", openTarget);
  openTarget();

  // 2. Gentle entrance animations. Nothing is hidden unless this runs, and it
  //    does nothing for visitors who ask for reduced motion.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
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
  document.querySelectorAll("[data-reveal]").forEach(function (item) {
    seen.observe(item);
  });
})();
