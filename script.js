document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  if (!header || !toggle) return;

  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-locked", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setOpen(!header.classList.contains("is-open"));
  });

  header.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function placeBackToTop() {
  const backToUp = document.getElementById('back-to-up');
  const footer = document.querySelector('footer');
  if (!backToUp || !footer) {
    return;
  }
  const gap = 12;
  const footerHeight = Math.ceil(footer.getBoundingClientRect().height);
  backToUp.style.bottom = `${footerHeight + gap}px`;
}

function toggleTopButton() {
  const btn = document.getElementById("back-to-up");
  if (!btn) return;
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    btn.classList.remove("d-none");
  } else {
    btn.classList.add("d-none");
  }
}

window.addEventListener("scroll", toggleTopButton);
