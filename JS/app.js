document.addEventListener("DOMContentLoaded", () => {
  const submenu = document.querySelector(".submenu");
  const item = document.querySelector(".has-submenu");
  if (submenu && item) {
    item.addEventListener("mouseenter", () => submenu.classList.add("activo"));
    item.addEventListener("mouseleave", () => submenu.classList.remove("activo"));
  }

  const slides = document.querySelectorAll(".hero-slider .slide");
  if (slides.length > 1) {
    let indexHero = 0;
    window.setInterval(() => {
      slides[indexHero].classList.remove("activa");
      indexHero = (indexHero + 1) % slides.length;
      slides[indexHero].classList.add("activa");
    }, 4000);
  }

  const mensaje = document.getElementById("mensaje-dinamico");
  if (mensaje) {
    const hora = new Date().getHours();
    mensaje.textContent = hora < 12
      ? "¡Buenos días, viajero! Cusco te espera."
      : hora < 18
        ? "Buenas tardes, aventurero. ¿Listo para explorar Cusco?"
        : "Buenas noches. Cusco sigue brillando incluso bajo las estrellas.";
  }

  const translations = {
    es: {
      "home.heroTitle": "Bienvenidos a Cusco",
      "home.heroLead": "Aventura, naturaleza, cultura e historia en la capital andina.",
      "home.explore": "Explora Cusco",
      "home.discover": "Descubre Cusco",
      "common.more": "Ver más"
    },
    en: {
      "home.heroTitle": "Welcome to Cusco",
      "home.heroLead": "Adventure, nature, culture and history in the Andean capital.",
      "home.explore": "Explore Cusco",
      "home.discover": "Discover Cusco",
      "common.more": "Learn more"
    }
  };

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      document.documentElement.lang = lang;
      document.querySelectorAll("[data-lang]").forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const translated = translations[lang]?.[element.dataset.i18n];
        if (translated) element.textContent = translated;
      });
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    const status = document.getElementById("form-status");
    const showError = (field, message) => {
      const error = document.getElementById(`${field.id}-error`);
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) error.textContent = message;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nombre = form.elements.nombre;
      const correo = form.elements.correo;
      const asunto = form.elements.asunto;
      const mensajeCampo = form.elements.mensaje;
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      showError(nombre, nombre.value.trim().length < 2 ? "Escribe un nombre válido." : "");
      showError(correo, !emailValido.test(correo.value.trim()) ? "Escribe un correo válido." : "");
      showError(asunto, !asunto.value ? "Selecciona un asunto." : "");
      showError(mensajeCampo, mensajeCampo.value.trim().length < 10 ? "El mensaje debe tener al menos 10 caracteres." : "");

      const invalido = form.querySelector('[aria-invalid="true"]');
      if (invalido) {
        status.textContent = "Revisa los campos señalados antes de continuar.";
        status.className = "form-status error";
        invalido.focus();
        return;
      }

      status.textContent = "Mensaje validado correctamente. Esta demostración no almacena ni envía datos personales.";
      status.className = "form-status success";
      form.reset();
    });
  }
});
