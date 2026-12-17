/* ==========================================================================
   DESPEGA ESTUDIO — Interacciones
   Los datos editables (precios, WhatsApp, redes) están en js/config.js
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var CONFIG = window.DESPEGA_CONFIG || {};
  var WA = CONFIG.whatsapp || { number: "51912477224", display: "+51 912 477 224", defaultMessage: "Hola, Despega Estudio." };
  var CUR = CONFIG.currency || "S/";

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function formatPrice(n) {
    return CUR + Number(n).toLocaleString("en-US");
  }

  function waLink(message) {
    var base = "https://wa.me/" + String(WA.number).replace(/\D/g, "");
    return message ? base + "?text=" + encodeURIComponent(message) : base;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function openWhatsApp(message) {
    var url = waLink(message);
    var win = window.open(url, "_blank");
    if (win) { try { win.opener = null; } catch (e) { /* sin acción */ } }
    else { window.location.href = url; } // si el navegador bloquea la ventana emergente
  }

  /* ---------- Enlaces de WhatsApp y redes desde la configuración ---------- */
  var waMessages = {
    contact: WA.defaultMessage,
    float: WA.defaultMessage,
    footer: WA.defaultMessage,
    faq: "Hola, Despega Estudio. Tengo una pregunta sobre sus servicios:"
  };
  $$("[data-wa]").forEach(function (a) {
    var key = a.getAttribute("data-wa");
    a.href = waLink(waMessages[key] || WA.defaultMessage);
    a.target = "_blank";
    a.rel = "noopener";
  });
  $$("[data-wa-display]").forEach(function (el) { el.textContent = WA.display; });

  var social = CONFIG.social || {};
  $$("[data-social]").forEach(function (a) {
    var url = social[a.getAttribute("data-social")];
    if (url) { a.href = url; a.hidden = false; }
    else { a.hidden = true; }
  });

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Cabecera y menú móvil ---------- */
  var header = $("#header");
  var nav = $("#nav");
  var toggle = $("#menuToggle");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("no-scroll", open);
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 960 && nav.classList.contains("is-open")) setMenu(false);
  });

  /* Enlace activo según la sección visible */
  var navLinks = $$(".nav__link");
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- Planes y precios ---------- */
  var plans = CONFIG.plans || {};
  var planGrid = $("#planGrid");
  var planDesc = $("#planDesc");
  var planSwitch = $(".plan-switch");
  var tabs = $$(".plan-switch__btn");

  function planMessage(plan, segment) {
    return "Hola, Despega Estudio. Estoy interesado en el " + plan.name + " para " +
      segment.shortLabel + " de " + formatPrice(plan.price) + ". Quisiera recibir más información.";
  }

  function renderPlans(key) {
    var segment = plans[key];
    if (!segment || !planGrid) return;
    planDesc.textContent = segment.description || "";
    planGrid.innerHTML = segment.items.map(function (plan) {
      var features = plan.features.map(function (f) {
        return '<li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span>' + escapeHTML(f) + "</span></li>";
      }).join("");
      return (
        '<article class="plan' + (plan.featured ? " plan--featured" : "") + '">' +
          (plan.featured ? '<span class="plan__badge">Recomendado</span>' : "") +
          '<p class="plan__segment">' + escapeHTML(segment.label) + "</p>" +
          '<h3 class="plan__name">' + escapeHTML(plan.name) + "</h3>" +
          '<p class="plan__tagline">' + escapeHTML(plan.tagline || "") + "</p>" +
          '<div class="plan__price"><small>Desde</small><strong>' + formatPrice(plan.price) + "</strong></div>" +
          '<p class="plan__once">Pago único · Precio referencial</p>' +
          '<ul class="plan__features">' + features + "</ul>" +
          '<p class="plan__delivery">Entrega estimada: <b>' + escapeHTML(plan.delivery) + "</b></p>" +
          '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + waLink(planMessage(plan, segment)) + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-whatsapp"/></svg> Solicitar cotización</a>' +
        "</article>"
      );
    }).join("");
  }

  function selectSegment(key, focus) {
    tabs.forEach(function (t) {
      var active = t.getAttribute("data-segment") === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      if (active) {
        planGrid.setAttribute("aria-labelledby", t.id);
        if (focus) t.focus();
      }
    });
    planSwitch.setAttribute("data-active", key);
    planGrid.classList.add("is-switching");
    window.setTimeout(function () {
      renderPlans(key);
      // fuerza el reflow para animar la entrada
      void planGrid.offsetWidth;
      planGrid.classList.remove("is-switching");
    }, 220);
  }

  if (planGrid) {
    renderPlans("pequenos");
    planSwitch.setAttribute("data-active", "pequenos");
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        if (!t.classList.contains("is-active")) selectSegment(t.getAttribute("data-segment"));
      });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        selectSegment(next.getAttribute("data-segment"), true);
      });
    });
  }

  /* Precio "desde" en preguntas frecuentes */
  var minPrice = Infinity;
  Object.keys(plans).forEach(function (k) {
    plans[k].items.forEach(function (p) { if (p.price < minPrice) minPrice = p.price; });
  });
  if (isFinite(minPrice)) $$("[data-price-from]").forEach(function (el) { el.textContent = formatPrice(minPrice); });

  /* ---------- Acordeón de preguntas frecuentes ---------- */
  $$(".accordion__trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".accordion__item");
      var open = !item.classList.contains("is-open");
      $$(".accordion__item.is-open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          $(".accordion__trigger", other).setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Formulario de contacto → WhatsApp ---------- */
  var form = $("#contactForm");
  if (form) {
    var serviceSelect = $("#f-service");
    var budgetSelect = $("#f-budget");
    (CONFIG.formServices || []).forEach(function (s) { serviceSelect.add(new Option(s, s)); });
    (CONFIG.formBudgets || []).forEach(function (b) { budgetSelect.add(new Option(b, b)); });

    var rules = {
      name: "Por favor, escribe tu nombre.",
      business: "Por favor, escribe el nombre de tu negocio.",
      service: "Selecciona el servicio que te interesa.",
      message: "Cuéntanos brevemente sobre tu proyecto."
    };

    function setError(field, msg) {
      var wrap = field.closest(".field");
      wrap.classList.toggle("has-error", !!msg);
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      $(".field__error", wrap).textContent = msg || "";
    }

    function validate(field) {
      var rule = rules[field.name];
      if (!rule) return true;
      var ok = field.value.trim().length > 0;
      setError(field, ok ? "" : rule);
      return ok;
    }

    $$("input, select, textarea", form).forEach(function (f) {
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("has-error")) validate(f); });
      f.addEventListener("change", function () { validate(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = $$("input, select, textarea", form);
      var firstInvalid = null;
      fields.forEach(function (f) { if (!validate(f) && !firstInvalid) firstInvalid = f; });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var d = {};
      fields.forEach(function (f) { d[f.name] = f.value.trim(); });

      var lines = [
        "Hola, Despega Estudio. Quisiera solicitar una cotización.",
        "",
        "• Nombre: " + d.name,
        "• Negocio: " + d.business,
        "• Servicio de interés: " + d.service
      ];
      if (d.budget) lines.push("• Presupuesto aproximado: " + d.budget);
      lines.push("• Proyecto: " + d.message);

      openWhatsApp(lines.join("\n"));
    });
  }

  /* ---------- Modal de demostraciones ---------- */
  var demos = {
    barberia: {
      title: "Navaja Royal — Barbería",
      text: "Una página de una sola sección pensada para que el cliente vea los servicios, los precios y reserve su turno desde el celular en pocos toques.",
      list: ["Servicios y precios siempre visibles", "Ubicación, horarios y mapa", "Reserva de turnos por WhatsApp", "Estilo clásico y elegante, adaptable a celulares"],
      message: "Hola, Despega Estudio. Vi la demostración de la barbería y me gustaría una página web similar para mi negocio."
    },
    restaurante: {
      title: "Casa Brasa — Restaurante",
      text: "Una web cálida y apetitosa con la carta organizada por categorías, fotos de los platos y las sedes con sus horarios.",
      list: ["Carta digital por categorías", "Galería de platos", "Información de sedes y horarios", "Reserva de mesas por WhatsApp"],
      message: "Hola, Despega Estudio. Vi la demostración del restaurante y me gustaría una página web similar para mi negocio."
    },
    tienda: {
      title: "Raíz — Tienda online",
      text: "Una tienda limpia y moderna donde los productos son protagonistas, con pedidos que llegan ordenados directamente a WhatsApp.",
      list: ["Catálogo con fotos, precios y categorías", "Carrito de pedidos", "Pedidos enviados a WhatsApp", "Diseño minimalista centrado en el producto"],
      message: "Hola, Despega Estudio. Vi la demostración de la tienda online y me gustaría algo similar para mi negocio."
    }
  };

  var modal = $("#demoModal");
  var lastFocus = null;

  function openDemo(key) {
    var data = demos[key];
    var card = $('.work[data-demo="' + key + '"]');
    if (!data || !card || !modal) return;
    var media = $("#modalMedia");
    media.innerHTML = "";
    media.setAttribute("data-demo", key);

    var frame = $(".demo-frame", card).cloneNode(true);
    media.appendChild(frame);

    var phone = document.createElement("div");
    phone.className = "modal-phone";
    phone.setAttribute("aria-hidden", "true");
    phone.appendChild($(".demo", card).cloneNode(true));
    media.appendChild(phone);

    $("#modalTitle").textContent = data.title;
    $("#modalText").textContent = data.text;
    $("#modalList").innerHTML = data.list.map(function (li) { return "<li>" + escapeHTML(li) + "</li>"; }).join("");
    $("#modalCta").href = waLink(data.message);

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    $(".modal__close", modal).focus();
  }

  function closeDemo() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  $$("[data-open-demo]").forEach(function (btn) {
    btn.addEventListener("click", function () { openDemo(btn.getAttribute("data-open-demo")); });
  });
  $$(".work__media").forEach(function (m) {
    m.style.cursor = "pointer";
    m.addEventListener("click", function () { openDemo(m.closest(".work").getAttribute("data-demo")); });
  });
  if (modal) {
    $$("[data-close-modal]", modal).forEach(function (el) { el.addEventListener("click", closeDemo); });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") closeDemo();
      if (e.key === "Tab") { // mantener el foco dentro del modal
        var focusables = $$("a[href], button:not([disabled])", modal).filter(function (el) { return el.offsetParent !== null; });
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Animaciones de aparición ---------- */
  var reveals = $$(".reveal");
  // escalonar elementos hermanos
  reveals.forEach(function (el) {
    var siblings = $$(":scope > .reveal", el.parentElement);
    var idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty("--d", Math.min(idx * 0.08, 0.4) + "s");
  });
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
