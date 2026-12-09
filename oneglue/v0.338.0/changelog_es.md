# OneGlue v0.338.0 — Novedades

**Publicado el:** 2026-12-10

**Actualización de seguridad**

- Los comandos del GlueAgent que consultan información de otro equipo Windows solo se ejecutan sin confirmación si ese equipo pertenece a su tenant y usted tiene permiso para verlo. Para destinos desconocidos, OneGlue pregunta una vez.
- Las claves públicas de sus passkeys ahora se guardan además cifradas.
- Se han corregido dos hallazgos del análisis automático de código: las direcciones web y los códigos de error se comprueban de forma más estricta.

Lo único que cambia en el uso es la nueva confirmación para equipos de destino desconocidos.
