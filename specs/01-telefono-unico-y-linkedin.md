# SPEC 01 — Teléfono único y enlace a LinkedIn en el pie

> **Estado:** Implementado
> **Depende de:** —
> **Fecha:** 2026-12-04
> **Objetivo:** Dejar un solo teléfono de contacto (299-4963716, clickeable) en todo el sitio público y sumar un enlace al perfil de LinkedIn de la empresa en la columna "Contacto" del pie.

---

## Por qué existe este spec

"Cambiar el teléfono" no es una edición: el número vive en tres lugares que no se hablan entre sí.

1. `src/constants/site.ts` — el texto que se muestra en el pie y en Contacto.
2. `src/shared/components/DatosDeLaEmpresa.tsx` — el dato estructurado que lee Google.
3. `src/shared/seo/paginas.json` — la meta descripción de `/contacto`.

Si se toca solo el primero, el buscador sigue publicando un número que ya no atiende. El spec existe para que los tres se muevan juntos.

LinkedIn, además, es el primer enlace a una red social del sitio público: hoy no hay ninguno. La integración de LinkedIn que ya existe en el código es otra cosa —la curaduría de posteos del panel admin— y no se toca.

---

## Alcance

**Incluye:**

- Reemplazar `299-5573812 / 299-4960901` por un único `299-4963716` en `SITE_INFO`.
- Mostrar ese número como enlace `tel:+542994963716` en el pie y en la ficha de Contacto.
- Cambiar la etiqueta de la ficha de Contacto de "Teléfonos" a "Teléfono".
- Dejar `telephone: ["+542994963716"]` en el dato estructurado y agregarle `sameAs` con la URL de LinkedIn.
- Actualizar la meta descripción de `/contacto` en `src/shared/seo/paginas.json`.
- Agregar en la columna "Contacto" del pie un enlace con ícono + texto "Seguinos en LinkedIn" a `https://www.linkedin.com/company/petrogas-s-a-/`, que abre en pestaña nueva.
- Un mock PNG del pie en escritorio como referencia visual previa (`specs/assets/01-pie-mock.png`).

**Fuera de alcance (para otros specs):**

- LinkedIn en el header, en la página de Contacto y al final de Novedades y Prensa. Se evaluaron las tres y se eligió solo el pie.
- Enlace o botón de WhatsApp (`wa.me`).
- Un bloque "Seguinos" con varias redes (Instagram, Facebook, YouTube).
- Que el teléfono y la URL de LinkedIn se administren desde el CMS. Hoy son constantes de código y eso no cambia acá.
- La curaduría de posteos de LinkedIn del panel admin (`src/admin/pages/LinkedInPage.tsx`).
- Subir la revisión del sitio a mano. La lleva el backend, una por día con cambios (ver `src/site-settings/utils/revision.ts`).
- Avisar en el sitio que el número viejo cambió.

---

## Modelo de datos

No aparecen estructuras nuevas. Cambia `SITE_INFO` en `src/constants/site.ts`:

```ts
export const SITE_INFO = {
  name: "Petrogas S.A.",
  address: "Chubut 850, Cutral-Có, Neuquén",
  // Antes: phones: "299-5573812 / 299-4960901"
  phone: "299-4963716",
  // Lo que se marca, no lo que se lee. Va aparte y no se deriva del anterior.
  phoneE164: "+542994963716",
  email: "petrogas@petrogassa.com",
  linkedinUrl: "https://www.linkedin.com/company/petrogas-s-a-/",
  mapEmbedUrl: "…",
} as const
```

Convenciones:

- `phone` es lo que lee una persona, con guion, en el estilo que ya usa el sitio.
- `phoneE164` es lo que va en el `href` y en el dato estructurado.
- Ningún componente escribe el número suelto: siempre sale de `SITE_INFO`.
- El nombre del campo pasa de plural a singular (`phones` → `phone`) a propósito: así TypeScript marca los dos consumos que hay que revisar.

---

## Plan de implementación

1. **Constante y consumos del teléfono.** En `src/constants/site.ts` reemplazar `phones` por `phone` y `phoneE164`, y agregar `linkedinUrl`. Corregir los dos consumos en el mismo paso: `src/landing/components/CustomFooter.tsx` (el `<li>` del teléfono pasa a ser un `<a href={tel:…}>`) y `src/landing/pages/ContactoPage.tsx` (etiqueta "Teléfono" y el valor como enlace). Prueba manual: `pnpm dev`, el pie de cualquier página y `/contacto` muestran `299-4963716` y el click abre el discador.
2. **Dato estructurado.** En `src/shared/components/DatosDeLaEmpresa.tsx` dejar `telephone: [SITE_INFO.phoneE164]` y agregar `sameAs: [SITE_INFO.linkedinUrl]`. Prueba manual: ver el `<script type="application/ld+json">` en el HTML de la página y que siga siendo JSON válido.
3. **Meta descripción de Contacto.** En `src/shared/seo/paginas.json`, clave `/contacto`: cambiar "Teléfonos 299-5573812 y 299-4960901." por el número nuevo en singular.
4. **Enlace a LinkedIn en el pie.** En `src/landing/components/CustomFooter.tsx`, debajo del email de la columna "Contacto": ícono `Linkedin` de `lucide-react` + texto "Seguinos en LinkedIn", con `target="_blank"`, `rel="noopener noreferrer"` y el mismo `hover:text-sky-400` que el resto de los enlaces del pie.

Cada paso es commiteable solo y deja el sitio funcionando.

---

## Criterios de aceptación

- [x] `grep -rn "5573812\|4960901" src index.html public scripts` no devuelve nada.
- [x] No queda ningún `SITE_INFO.phones` en el código: `pnpm build` no compila si queda.
- [x] El pie de cualquier página muestra `299-4963716` y ningún otro teléfono.
- [x] En `/contacto` la ficha dice "Teléfono" en singular y el valor es `299-4963716`.
- [x] El número, en el pie y en `/contacto`, es un enlace a `tel:+542994963716`.
- [x] El JSON-LD del sitio contiene `"telephone":["+542994963716"]` y `"sameAs":["https://www.linkedin.com/company/petrogas-s-a-/"]`, y parsea sin error.
- [x] La meta descripción de `/contacto` en el HTML que genera `pnpm build` nombra `299-4963716` y ningún número viejo.
- [x] El pie tiene un enlace con el texto "Seguinos en LinkedIn" apuntado a `https://www.linkedin.com/company/petrogas-s-a-/`.
- [x] Ese enlace abre en pestaña nueva y lleva `rel="noopener noreferrer"`.
- [x] Ese enlace se alcanza con Tab y se le ve el foco.
- [x] El pie sigue entrando en una fila en escritorio (≥1280px) y apilado en mobile (375px), sin desbordes.
- [x] `pnpm lint` y `pnpm build` pasan sin errores nuevos.

---

## Decisiones

- **Sí:** un solo teléfono en todo el sitio. Es lo que pidió el pedido ("pasa a ser solo") y evita que alguien llame a una línea que ya no atiende.
- **No:** dejar los dos fijos y sumar el celular como tercero. Tres números en el pie no dicen a cuál llamar.
- **Sí:** `phone` para mostrar y `phoneE164` para marcar, como dos campos explícitos.
- **No:** derivar el E.164 del texto con un `replace`. Una regex sobre un número de teléfono es más difícil de leer que el número escrito dos veces, y se rompe el día que el formato cambie.
- **Sí:** formato `299-4963716`, con guion. Es el estilo que ya usaba el sitio y el que usa el placeholder del formulario de contacto.
- **No:** `+54 9 299 496-3716` a la vista. El visitante es local: el formato internacional agrega ruido. Igual queda en el `href`, que es donde sirve.
- **Sí:** el número clickeable con `tel:`. La mayoría entra desde el celular y hoy hay que copiarlo a mano.
- **No:** enlace de WhatsApp. No está confirmado que esa línea tenga WhatsApp, y un enlace que no contesta es peor que no tenerlo.
- **Sí:** LinkedIn solo en el pie. Aparece en todas las páginas con un único cambio y es donde ya se buscan los datos de contacto.
- **No:** ícono en el header. Toca el header en escritorio y en mobile, donde el espacio ya está peleado, para un enlace que no es navegación del sitio.
- **Sí:** ícono + texto. Se entiende sin depender del ícono y no necesita `aria-label` para que un lector de pantalla lo anuncie bien.
- **No:** botón redondo con solo el ícono, y **no:** un bloque "Seguinos" con subtítulo propio. Las dos formas están pensadas para varias redes; con una sola red son andamiaje vacío. Cuando haya una segunda, se revisa.
- **Sí:** `sameAs` en el dato estructurado. Es la forma prevista por schema.org para decirle a Google que ese perfil es de esta empresa, y el dato estructurado ya está armado en el proyecto.
- **Sí:** el teléfono y la URL siguen siendo constantes de código. Pasarlos al CMS pide campos nuevos en el backend y en el panel: es otro spec, no un cambio visual.
- **Sí:** un mock PNG antes de implementar. El pedido era visual y es más barato discutir la imagen que el diff.

---

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El número viejo sobrevive en los lugares que no leen la constante (dato estructurado, meta descripción) | Los tres lugares están enumerados en el plan, y el primer criterio de aceptación es un `grep` que no debe devolver nada |
| El HTML ya prerenderizado en `dist/` conserva los números viejos | `pnpm build` regenera `dist/` (corre `scripts/prerender.mjs`); los criterios se verifican sobre un build nuevo |
| El pie queda apretado en el rango 1024–1279px, donde las columnas ya se reacomodan | Criterio de aceptación propio para escritorio y mobile; el enlace va dentro de una columna existente, sin sumar columna nueva |
| La empresa renombra el perfil y la URL de LinkedIn deja de resolver | La URL está una sola vez, en `SITE_INFO.linkedinUrl` |

---

## Lo que **no** entra en este spec

- LinkedIn en el header, en Contacto o en Novedades y Prensa.
- WhatsApp.
- Otras redes sociales ni un bloque "Seguinos" con varias.
- Administrar el teléfono o la URL de LinkedIn desde el panel.
- Avisar en el sitio que el teléfono cambió.

Cada una de esas cosas, si entra, va en su propio spec.

---

## Referencia visual

![Mock del pie con el teléfono único y el enlace a LinkedIn](assets/01-pie-mock.png)

Mock de escritorio, hecho a partir de los estilos reales del pie. No es una captura del sitio funcionando.
