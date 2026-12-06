/* Avenor — nav state and the mobile menu. Nothing else is needed. */
(function () {
  "use strict";

  var nav = document.getElementById("nav");
  if (nav) {
    var stick = function () { nav.classList.toggle("stuck", window.scrollY > 4); };
    stick();
    window.addEventListener("scroll", stick, { passive: true });
  }

  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("navlinks");
  if (toggle && links) {
    var set = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      links.classList.toggle("open", open);
    };
    toggle.addEventListener("click", function () {
      set(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { set(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) set(false); });
  }

})();
