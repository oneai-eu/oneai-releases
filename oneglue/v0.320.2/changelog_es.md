# OneGlue v0.320.2 — Novedades

**Publicado:** 2026-12-02

**Número de cliente externo para organizaciones**

- Cada organización puede tener ahora un número de cliente externo, por ejemplo el número de cliente de su sistema ERP. Aparece en la cabecera de la organización y en la tarjeta de la organización, y la búsqueda encuentra la organización por este número.
- Los administradores del Tenant establecen y cambian el número en el mismo lugar donde editan el nombre de la organización. Cada cambio queda registrado en el registro de auditoría.

**Exportar la lista de organizaciones como CSV e importar números de cliente**

- Los administradores del Tenant exportan la lista de organizaciones como archivo CSV que se abre directamente en Excel: ID, nombre, slug, estado, organización superior, número de cliente externo y fecha de creación. Las organizaciones archivadas se incluyen con su estado.
- Los números de cliente se pueden volver a importar desde un CSV. OneGlue muestra primero una vista previa con cifras (modificados, sin cambios, no encontrados, no válidos) y los aplica solo después de que usted lo confirme. La importación asigna únicamente por ID o slug y solo modifica el número de cliente.

**oneAI y claves de API**

- Cuando oneAI consulta sus organizaciones, ahora recibe la lista completa, también con más de 500 organizaciones, y puede encontrar una organización por su número de cliente externo.
- Las nuevas claves de API personales tienen una fecha de caducidad por defecto. Una clave sin caducidad solo se crea si usted lo elige expresamente; la lista muestra entonces «no caduca».
