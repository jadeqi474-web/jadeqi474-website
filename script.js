// JADE QI personal site — nav highlight + reveal on scroll, no framework.
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Reveal sections as they enter the viewport
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Highlight nav link for the section currently in view
  var navLinks = {};
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    navLinks[link.getAttribute("data-nav")] = link;
  });
  var sections = ["about", "projects", "studio", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActiveNav(id) {
    Object.keys(navLinks).forEach(function (key) {
      navLinks[key].classList.toggle("active", key === id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  // The last section may never reach the observer band when the page is
  // scrolled to the bottom, so highlight Contact explicitly there.
  function checkBottomNav() {
    var doc = document.documentElement;
    var atBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
    if (atBottom && navLinks.contact) setActiveNav("contact");
  }
  window.addEventListener("scroll", checkBottomNav, { passive: true });
  window.addEventListener("resize", checkBottomNav);
  checkBottomNav();
})();
