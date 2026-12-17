# Despega Estudio — Página web oficial

Sitio estático (HTML + CSS + JavaScript) listo para publicar gratis en **Netlify**.
No usa bases de datos, claves API, servicios de pago ni compilación: se sube la carpeta tal cual.

## Estructura

```
despega-estudio/
├── index.html          Página principal (todas las secciones)
├── 404.html            Página de error
├── favicon.png         Favicon (logo oficial)
├── css/styles.css      Estilos
├── js/config.js        ⭐ PRECIOS, PLANES, WHATSAPP Y REDES (edita aquí)
├── js/script.js        Interacciones (menú, planes, acordeón, formulario, modal)
├── assets/             Logo, íconos, imagen para redes e ilustraciones del portafolio
├── netlify.toml        Configuración de Netlify (cabeceras y caché)
├── robots.txt          Indicaciones para buscadores
└── sitemap.xml         Mapa del sitio para Google
```

## Cómo editar lo más común

Todo está centralizado en **`js/config.js`**:

| Quiero cambiar…            | Dónde                                         |
|----------------------------|-----------------------------------------------|
| Número de WhatsApp         | `whatsapp.number` (solo dígitos, con 51)      |
| Número visible en la web   | `whatsapp.display`                            |
| Precios de los planes      | `plans.pequenos.items[].price` / `plans.medianos.items[].price` |
| Características de un plan | `features` de cada plan                       |
| Plazo de entrega           | `delivery` de cada plan                       |
| Plan "Recomendado"         | `featured: true`                              |
| Instagram / TikTok         | `social.instagram` / `social.tiktok`          |
| **Facebook**               | `social.facebook` (vacío = el ícono se oculta) |
| Opciones del formulario    | `formServices` y `formBudgets`                |

Los botones "Solicitar cotización" de cada plan generan automáticamente el mensaje, por ejemplo:

> Hola, Despega Estudio. Estoy interesado en el Plan Premium para pequeños negocios de S/1,400. Quisiera recibir más información.

> ℹ️ Si cambias el número de WhatsApp, cámbialo también en `index.html` (enlaces de respaldo `https://wa.me/...` y datos para Google en el bloque `application/ld+json`). Basta con buscar `51912477224` y reemplazarlo.

## Publicar en Netlify

### Opción A — Netlify Drop (la más rápida)
1. Entra a <https://app.netlify.com/drop>.
2. Arrastra el archivo **`despega-estudio-netlify.zip`** (o la carpeta `despega-estudio`).
3. Netlify te dará una URL del tipo `https://nombre-aleatorio.netlify.app`.
4. En *Site configuration → Change site name* puedes ponerle `despegaestudio` → `https://despegaestudio.netlify.app` (si está disponible).

### Opción B — Conectado a GitHub (se actualiza solo con cada cambio)
1. En Netlify: **Add new site → Import an existing project → GitHub**.
2. Elige el repositorio y la rama.
3. Configuración de compilación:
   - **Base directory:** `despega-estudio`
   - **Build command:** *(vacío)*
   - **Publish directory:** `despega-estudio`
4. **Deploy**. Cada `git push` publicará la nueva versión automáticamente.

## Dominio propio (despegaestudio.com / despegaestudio.pe)

1. Compra el dominio (por ejemplo `despegaestudio.com` en Namecheap, GoDaddy, etc., o `despegaestudio.pe` en un registrador autorizado por PUNTO.pe). El dominio tiene un costo anual que no depende de Netlify.
2. En Netlify: **Domain management → Add a domain** y escribe el dominio.
3. Sigue las instrucciones de DNS de Netlify (usar los *nameservers* de Netlify o crear los registros `A`/`CNAME` que indique).
4. Netlify activa el certificado HTTPS gratis automáticamente.
5. Si tu dominio final **no** es `despegaestudio.com`, reemplaza `https://despegaestudio.com` en `index.html`, `robots.txt` y `sitemap.xml`.

## Imágenes

- **Logo:** `assets/logo-original.png` es el archivo original. `assets/logo-mark.svg` y `assets/logo-icon.svg` son versiones vectoriales con las mismas formas y colores (se usan en la web para que se vea nítido).
- **Portafolio:** ilustraciones propias en `assets/portfolio/` (SVG ligeros). Para usar fotos reales, guarda la imagen en esa carpeta y cambia la ruta en el `style="background-image:url(...)"` del proyecto correspondiente en `index.html`.
- Las marcas del portafolio (Navaja Royal, Casa Brasa, Raíz) son **ficticias** y están identificadas como **demostraciones conceptuales**.

## Probar en tu computadora

Abre `index.html` con doble clic en cualquier navegador. No requiere instalar nada.
