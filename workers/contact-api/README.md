# BaseLogic Contact API — Cloudflare Worker (`POST /api/contact`)

El Worker procesa las consultas del formulario de `baselogic.cl`, notifica al equipo y envía el correo de confirmación al visitante mediante Resend.

---

## 1. Verificar el dominio emisor en Resend

1. Agregar `baselogic.cl` en Resend → Domains.
2. Publicar en Cloudflare los registros de envío que muestre Resend para ese dominio. Mantener los MX y SPF de `baselogic.cl` que usa Zoho Mail.
3. Cuando el dominio figure como verificado, crear una clave con permiso de envío limitado a `baselogic.cl` y cargarla en el Worker como `RESEND_API_KEY`.

---

## 2. Envío y seguimiento

- El remitente de ambos correos es `notificaciones@baselogic.cl`. La notificación interna llega a `contacto@baselogic.cl` y permite responder al visitante.
- Cuando Resend acepta la notificación interna, el Worker envía una confirmación al visitante con la referencia y la opción de responder a `contacto@baselogic.cl`.
- Ambos asuntos y la respuesta del formulario incluyen la misma referencia. Resend recibe las etiquetas `contact_reference` y `notification_type`. El Worker registra la referencia y los identificadores de correo aceptados para localizar el envío.
- Si falla la confirmación, la web conserva la referencia de la consulta recibida por el equipo. El estado `accepted` indica que Resend aceptó el mensaje. La entrega se verifica en Resend.

---

## 3. Seguridad y Rate Limiting en Cloudflare

- **Rate Limiting consistente en el Edge:** Configurado en `wrangler.toml` mediante el binding nativo `CONTACT_RATE_LIMITER` (`type = "ratelimit"` de Cloudflare Workers), más soporte opcional para `RATE_LIMIT_KV`. Adicionalmente se recomienda activar una regla en **Cloudflare Security → WAF → Rate limiting rules** para `URI Path equals /api/contact AND Method equals POST`.
- **Sin bloqueo por autocompletado:** No se aplica penalización por tiempo mínimo de llenado para no bloquear a usuarios reales que utilizan autocompletado del navegador o gestores de contraseñas.
- **Protección Antispam:** Campo *honeypot* (`company_website`), validación de `Origin` (`https://baselogic.cl`), validación de tipos/esquema, escapado HTML contra XSS y soporte opcional para Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`).
- El binding `CONTACT_CONFIRMATION_RATE_LIMITER` limita las confirmaciones por dirección de destino. El correo de confirmación usa texto fijo y la referencia generada por el Worker.

---

## 4. Comandos de Prueba y Despliegue (Cuando sea autorizado)

```bash
# 1. Ejecutar suite de pruebas unitarias e integrales localmente:
node --experimental-strip-types --test workers/contact-api/contact-confirmation.test.mjs

# 2. Cargar secreto de Resend en Cloudflare (requiere autorización):
cd workers/contact-api
npx wrangler secret put RESEND_API_KEY

# 3. Desplegar Worker (requiere autorización):
npx wrangler deploy
```
