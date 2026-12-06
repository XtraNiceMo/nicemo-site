// Mobile menu toggle. Without this script the menu links simply stay visible.
(function () {
  var btn = document.querySelector(".menu-btn");
  if (!btn) return;
  var head = btn.closest(".site-head");
  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    head.classList.toggle("nav-open", !open);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && head.classList.contains("nav-open")) {
      btn.setAttribute("aria-expanded", "false");
      head.classList.remove("nav-open");
      btn.focus();
    }
  });
})();
