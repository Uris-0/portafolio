/* Portafolio — comportamiento del sitio: menú móvil, sección activa,
   modal del caso de estudio y validación del formulario de contacto. */
(() => {
  "use strict";

  /* ---------- Año del pie ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu");

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Cerrar menú" : "Abrir menú";
    menu.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Enlace activo según la sección visible ---------- */
  const links = [...menu.querySelectorAll("a[href^='#']")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + entry.target.id)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Modal (caso de estudio) ---------- */
  let lastTrigger = null;

  const openModal = (dialog, trigger) => {
    lastTrigger = trigger;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("modal-open");
    dialog.querySelector("[data-close]")?.focus();
  };

  const closeModal = (dialog) => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  };

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.dataset.modal);
      if (dialog) openModal(dialog, btn);
    });
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      lastTrigger?.focus();
    });
    dialog.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(dialog)));
    // Clic en el fondo oscuro (fuera del panel) cierra el modal.
    dialog.addEventListener("click", (e) => { if (e.target === dialog) closeModal(dialog); });
  });

  // Enlace directo al caso de estudio: index.html#caso-brazo
  if (location.hash === "#caso-brazo") {
    const d = document.getElementById("modal-brazo");
    if (d) openModal(d, document.querySelector("[data-modal='modal-brazo']"));
  }

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById("contact-form");
  if (!form) return;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const status = form.querySelector(".form__status");
  const message = form.elements.mensaje;
  const counter = document.getElementById("mensaje-count");

  const rules = {
    nombre: (v) => {
      if (!v) return "Escribe tu nombre.";
      if (v.length < 2) return "El nombre debe tener al menos 2 caracteres.";
      if (!/^[\p{L}\s'.-]+$/u.test(v)) return "Usa solo letras y espacios.";
      return "";
    },
    correo: (v) => {
      if (!v) return "Escribe tu correo electrónico.";
      if (!EMAIL_RE.test(v)) return "El correo no tiene un formato válido (ej. nombre@empresa.com).";
      return "";
    },
    asunto: (v) => (v ? "" : "Elige un asunto."),
    mensaje: (v) => {
      if (!v) return "Escribe tu mensaje.";
      if (v.length < 20) return `El mensaje es muy corto: faltan ${20 - v.length} caracteres.`;
      return "";
    },
  };

  const validate = (field) => {
    const error = rules[field.name](field.value.trim());
    const wrap = field.closest(".field");
    wrap.classList.toggle("is-invalid", Boolean(error));
    wrap.classList.toggle("is-valid", !error);
    field.setAttribute("aria-invalid", String(Boolean(error)));
    document.getElementById(field.name + "-error").textContent = error;
    return !error;
  };

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    // Valida al salir del campo y, si ya mostró un error, mientras se corrige.
    field.addEventListener("blur", () => validate(field));
    field.addEventListener("input", () => {
      if (field.closest(".field").classList.contains("is-invalid")) validate(field);
    });
  });

  message.addEventListener("input", () => {
    counter.textContent = `${message.value.length} / ${message.maxLength}`;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form__status";
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const results = fields.map(validate);

    if (results.includes(false)) {
      status.textContent = "Revisa los campos marcados.";
      status.classList.add("is-error");
      fields[results.indexOf(false)].focus();
      return;
    }

    // Sitio estático: el mensaje se abre en el cliente de correo del visitante.
    const v = (n) => form.elements[n].value.trim();
    const to = form.getAttribute("action").replace("mailto:", "");
    const subject = `[Portafolio] ${v("asunto")} — ${v("nombre")}`;
    const body = `${v("mensaje")}\n\n—\n${v("nombre")}\n${v("correo")}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent = "Listo. Se abrió tu cliente de correo con el mensaje; solo falta enviarlo.";
    status.classList.add("is-ok");
    form.reset();
    counter.textContent = `0 / ${message.maxLength}`;
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("is-valid", "is-invalid"));
  });
})();
