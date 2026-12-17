/* ==========================================================================
   DESPEGA ESTUDIO — CONFIGURACIÓN CENTRAL
   --------------------------------------------------------------------------
   Edita SOLO este archivo para cambiar precios, planes, número de WhatsApp
   y redes sociales. No necesitas tocar el HTML ni el resto del JavaScript.
   ========================================================================== */
window.DESPEGA_CONFIG = {
  /* ---------- Contacto ---------- */
  whatsapp: {
    number: "51912477224",            // Solo dígitos, con código de país (51 = Perú)
    display: "+51 912 477 224",       // Cómo se muestra en la página
    defaultMessage: "Hola, Despega Estudio. Quisiera recibir información sobre sus servicios."
  },
  email: "",                          // Opcional. Ej.: "hola@despegaestudio.com" (vacío = no se muestra)

  /* ---------- Redes sociales ---------- */
  social: {
    instagram: "https://www.instagram.com/despegaestudio/",
    tiktok: "https://www.tiktok.com/@despegaestudio",
    facebook: ""                      // Pega aquí tu enlace de Facebook. Vacío = el ícono se oculta.
  },

  /* ---------- Moneda ---------- */
  currency: "S/",

  /* ---------- Planes y precios ----------
     price: número sin símbolo ni comas (ej. 1400).
     featured: true marca el plan como "Recomendado".               */
  plans: {
    pequenos: {
      label: "Pequeños negocios",
      shortLabel: "pequeños negocios",
      description: "Ideal para emprendimientos, locales y profesionales independientes que necesitan presencia online clara y rápida.",
      items: [
        {
          name: "Plan Esencial",
          price: 900,
          tagline: "Tu negocio visible en internet, simple y efectivo.",
          features: [
            "Página web de una sola página",
            "Información del negocio",
            "Servicios y precios",
            "Ubicación y horarios",
            "Botón de WhatsApp",
            "Diseño adaptable a celulares",
            "SEO básico",
            "1 ronda de cambios"
          ],
          delivery: "5 a 7 días hábiles"
        },
        {
          name: "Plan Premium",
          price: 1400,
          featured: true,
          tagline: "Más secciones, catálogo y reservas para vender mejor.",
          features: [
            "Hasta 5 secciones o páginas sencillas",
            "Catálogo de productos o servicios",
            "Galería de imágenes",
            "Solicitudes de reservas por WhatsApp",
            "Integración con redes sociales",
            "Analítica básica",
            "2 rondas de cambios"
          ],
          delivery: "7 a 10 días hábiles"
        }
      ]
    },
    medianos: {
      label: "Medianos negocios",
      shortLabel: "medianos negocios",
      description: "Para empresas con varias sedes, equipos o servicios que necesitan una presencia digital más completa y profesional.",
      items: [
        {
          name: "Plan Profesional",
          price: 1800,
          tagline: "Una web completa y a medida para empresas en crecimiento.",
          features: [
            "Hasta 6 páginas",
            "Diseño personalizado",
            "Información detallada de servicios",
            "Información de diferentes sedes",
            "Formularios de consultas",
            "SEO local",
            "Medición de interacciones",
            "2 rondas de cambios"
          ],
          delivery: "10 a 15 días hábiles"
        },
        {
          name: "Plan Premium",
          price: 2800,
          featured: true,
          tagline: "La experiencia digital más completa para tu empresa.",
          features: [
            "Hasta 10 páginas",
            "Diseño personalizado premium",
            "Catálogo ampliado",
            "Presentación de múltiples sedes",
            "Presentación del equipo de trabajo",
            "Flujo personalizado de solicitudes por WhatsApp",
            "Configuración de analítica",
            "3 rondas de cambios"
          ],
          delivery: "15 a 20 días hábiles"
        }
      ]
    }
  },

  /* ---------- Opciones del formulario de contacto ---------- */
  formServices: [
    "Diseño y desarrollo web",
    "Tienda online / e-commerce",
    "Catálogo digital",
    "Reservas por WhatsApp",
    "Consultoría digital",
    "Aún no lo tengo claro"
  ],
  formBudgets: [
    "Menos de S/900",
    "S/900 – S/1,400",
    "S/1,400 – S/1,800",
    "S/1,800 – S/2,800",
    "Más de S/2,800",
    "Prefiero que me asesoren"
  ]
};
