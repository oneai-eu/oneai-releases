# OneGlue v0.328.1 — Novedades

**Publicado:** 2026-12-04

**Agentes: las lecturas se ejecutan sin clic, los cambios piden confirmación**

- Los comandos que solo leen se siguen ejecutando sin preguntar, por ejemplo `ip -br a` o `cat /etc/hostname`.
- Los comandos que suben archivos, envían datos, escriben o ejecutan algo ahora piden su confirmación antes de empezar, aunque parezcan una consulta, por ejemplo `curl -T` o `sort … -o`.
- Las respuestas del agente ocultan más tipos de credenciales, como claves privadas, datos de acceso en URL y líneas `KEY=VALUE`. La entrada del registro de auditoría se oculta de la misma forma.

**Inicio de sesión y notificaciones**

- Las sesiones de inicio de sesión quedan vinculadas a la dirección en la que inició sesión. Si abre la dirección de un segundo Tenant en el mismo navegador, OneGlue le pide que inicie sesión allí. La actualización no cierra ninguna sesión: las sesiones existentes siguen funcionando hasta que terminan, como máximo a las 24 horas.
- Los correos sobre solicitudes de aprobación ahora abren la solicitud en OneGlue. Allí decide después de iniciar sesión; el enlace del correo no decide nada.
- Cuando un administrador de la plataforma abre un acceso de lectura a su Tenant en caso de emergencia, los administradores del Tenant reciben un correo de aviso con el motivo y el periodo, y el registro de auditoría de su Tenant muestra una entrada.
