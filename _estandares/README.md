# Estándares Biban

> Lo que se repite en todos los proyectos. Los detalles de cada cliente viven en `clientes/<cliente>/cerebro/`.
> Referencia completa (primer caso): `clientes/hotel-roseliere/cerebro/`.

## 1. Arranque de un cliente nuevo
1. Crear `clientes/<cliente>/` con `CLAUDE.md` y `cerebro/` (estructura 01–13 del caso Roseliere).
2. Proyecto desde plantilla: `clientes/<cliente>/<cliente>-<tipo>/`.
3. Workflow `.github/workflows/<proyecto>.yml` (copiar `roseliere-web.yml` y cambiar rutas, URLs y ramas de deploy).
4. Hosting del cliente: subdominio `nuevo.` + auto-deploy de Git de la rama `deploy/<proyecto>-staging`.
5. Agregar la fila del cliente en el `README.md` raíz.

## 2. Stack por defecto
Astro (estático) + Tailwind · PHP solo para integraciones del lado del servidor · Hostinger · GitHub Actions.

## 3. Medición obligatoria antes de invertir en pauta
- GTM + GA4 con dominio cruzado si hay un motor o checkout externo.
- Una sola conversión de compra/reserva primaria en Google Ads; nunca dos.
- Meta Pixel + CAPI con `event_id` para deduplicar.
- WhatsApp con código de referencia → CRM → conversiones offline.
- Línea base medida y congelada el día 1 (es el "antes" del caso de éxito).

## 4. Checklist de lanzamiento
- [ ] Respaldo completo del sitio anterior
- [ ] Redirecciones 301 de todas las URLs indexadas
- [ ] QA de medición (GTM Preview, DebugView, Events Manager)
- [ ] Core Web Vitals en verde (móvil)
- [ ] Políticas legales y aviso de cookies (Ley 1581)
- [ ] Search Console: sitemap enviado
- [ ] Aprobación escrita del cliente

## 5. Seguridad
Credenciales en `/home/<usuario>/config/<proyecto>.php` del servidor, nunca en el repo ni en el chat. `.env` siempre en `.gitignore`.
