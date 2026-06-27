/* =========================================================================
   Brasa & Sal — interacciones del sitio
   - Reveal al hacer scroll (IntersectionObserver)
   - Marca el enlace activo del navbar según la página
   - Año dinámico en el footer
   ========================================================================= */
(function () {
  "use strict";

  // Marca que JS está activo: habilita el ocultamiento previo del reveal.
  // Si este script no corre, el contenido queda visible por defecto.
  document.documentElement.classList.add("js");

  // --- Reveal on scroll ---
  const revealEls = document.querySelectorAll(".reveal");
  const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (motionOk && "IntersectionObserver" in window && revealEls.length) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    // Si no hay soporte o el usuario pidió menos movimiento, mostrar todo
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // --- Navbar: enlace activo según archivo actual ---
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    const href = link.getAttribute("href").split("/").pop();
    if (href === path) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // --- Año dinámico ---
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Validación mínima del formulario de contacto ---
  const form = document.getElementById("form-contacto");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("form-status");
      if (form.checkValidity()) {
        status.textContent = "¡Gracias! Te contactaremos en menos de 48 horas.";
        status.style.color = "#6B7048";
        form.reset();
      } else {
        status.textContent = "Revisá los campos marcados antes de enviar.";
        status.style.color = "#C8492B";
        form.reportValidity();
      }
    });
  }
})();
