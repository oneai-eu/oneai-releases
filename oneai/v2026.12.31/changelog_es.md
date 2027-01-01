# OneAI v2026.12.31 — Agente de navegador con confirmaciones, tarifas 2027 y Corporate Design

**Release Date:** 2027-01-01

Esta versión incorpora a OneAI un agente de navegador con confirmación de seguridad, la lista de precios 2027, kits de Corporate Design y una revisión automática de datos sensibles. Además, hemos renovado por completo el modo de voz y cerrado varias brechas de seguridad detectadas en una prueba de penetración externa.

## Novedades destacadas

**El agente de IA navega por la web y pregunta antes de los pasos irreversibles**
El asistente ahora puede controlar una sesión de navegador real en su nombre y mostrarla en directo en un panel lateral. Antes de hacer algo definitivo, como pagar, pedir, enviar, firmar, publicar o eliminar, solicita su confirmación. Si desea aprobar una acción recurrente, puede desactivar la confirmación para un único botón en un único sitio web hasta que finalice la sesión. Gracias a Pascal, usted mantiene el control en todo momento.

**Lista de precios 2027 y nuevos tipos de licencia: Standard, Light, Max e Invitado**
La nueva lista de precios se aplica a los clientes que contraten a partir de 2027. Las organizaciones existentes mantienen su lista actual.
- Los equipos eligen entre licencias **Standard**, **Light** y **Max**.
- Por cada cinco licencias de pago, obtiene **una licencia de invitado gratuita**.
- Las licencias Standard pueden crear workflows, agentes, apps y conjuntos de datos sin límite.
- Los clientes Team y Gateway ahora pueden facturar anualmente, y el cambio de plan se realiza directamente en la aplicación.
- El complemento de paquete de páginas se ha retirado.

Obaid desarrolló por completo la implementación de precios y licencias.

**Kits de Corporate Design**
Cree kits con colores, logotipo, fuentes y su propia plantilla de Word. También podemos rellenarlos automáticamente a partir de su sitio web. Los documentos, las presentaciones y las descargas de Word adoptan automáticamente el diseño de su organización y se mantienen actualizados cuando el kit cambia. Desarrollado por Pascal.

**Space PreAudit: revisión automática de datos sensibles**
Antes de que un archivo se analice o se transmita a la IA, OneAI lo revisa ahora automáticamente en busca de valores sensibles, como números de tarjeta de crédito, IBAN o credenciales. Los valores encontrados se ocultan a la IA, tanto si pasan por resultados de búsqueda, resultados de herramientas o tarjetas de workflow. En caso de duda, el sistema bloquea en lugar de dejar pasar los datos. Esto refuerza de forma notable sus requisitos de gobernanza. Desarrollado por Mirko.

**Modo de voz totalmente renovado**
- El asistente detecta con mayor fiabilidad cuándo ha terminado de hablar y responde más rápido.
- Mientras trabaja, explica brevemente lo que está haciendo.
- La salida de voz funciona ahora íntegramente con voces propias en servidores europeos, en lugar de un proveedor estadounidense.
- También es nuevo el dictado en directo mientras escribe.
- Uno detecta cuándo solo está escuchando y lee en voz alta, completas, las preguntas largas de los proyectos.

## Seguridad

Una prueba de penetración externa detectó varias vulnerabilidades, todas ellas cerradas en esta versión. Las medidas más importantes:

- **Space PreAudit** evita que valores sensibles lleguen a la IA (véase más arriba).
- **Los archivos .env** ya no son analizados ni leídos por la IA.
- **Las conexiones WebSocket** transmiten ahora el token de sesión en una cabecera. Las conexiones de envío de chat y de Uno verifican la autenticación de inmediato.
- **Las reglas de cumplimiento y los datos de contacto de socios** son visibles únicamente para los admins.
- **La exportación a Markdown** de documentos solo firma archivos de su propia organización.
- **Conexiones Relay:** solo se permite una conexión activa por clave, y la revocación surte efecto de inmediato.
- **Los tokens SCIM** pueden rotarse con un período de gracia de 24 horas o sustituirse de inmediato.
- **Los archivos de buzones de Exchange on-premises** se tratan ahora como correo externo.
- **Las operaciones repetidas de mover con reemplazo** ya no eliminan el archivo por accidente.
- La cancelación de la eliminación de una organización y el onboarding son ahora seguros frente a condiciones de carrera (race conditions).
- Se enmascaran más tipos de credenciales en los registros.

Agradecimiento especial a Justus y Mirko por la rápida y minuciosa resolución de los hallazgos de la prueba de penetración.

## Mejoras

**Uno y agentes**
- Uno planifica tareas de varios pasos y colabora con los proyectos. Desarrollado por Santi.
- Las aprobaciones «No volver a preguntar» ya están disponibles para conjuntos de datos y chats individuales.
- Se ha renovado la gestión de servidores MCP.
- Los chats nuevos ahora comienzan por defecto con «Auto».

**Knowledge Spaces y Connectors**
- Se ha rediseñado el explorador de archivos de los Spaces.
- Los resultados de búsqueda muestran archivo, fecha, Space y fuente, y enlazan al original.
- El historial de sincronización y las herramientas de los Connectors se presentan con mayor claridad.

**Apps y workflows**
- Puede guardar sus propias plantillas de apps y utilizar tres nuevas apps iniciales.
- El código de las apps se puede explorar como árbol de archivos, con un acceso directo de vuelta al chat.
- Los workflows se ejecutan con mayor fiabilidad y responden con más precisión a los eventos.
- El tablero de roadmap puede rellenarse automáticamente y admite descripciones en Markdown.

**Interfaz y onboarding**
- Un sistema de diseño unificado aporta diálogos, tarjetas, badges y estados vacíos coherentes. El Activity Hub y la campana de notificaciones se han rediseñado, y la interfaz del chat es más limpia.
- La nueva página de inicio «Primeros pasos» facilita la creación de proyectos y Spaces. El onboarding ya está disponible por completo en alemán. Oliver realizó la mayor parte de este trabajo.

**Otras novedades**
- Los mensajes externos enviados automáticamente incluyen ahora un aviso de uso de IA.
- Hay nuevos modelos de imagen disponibles, y los modelos retirados se migran automáticamente.
- El oneAI Notetaker para Microsoft Teams está disponible en lanzamiento limitado.
- Las instalaciones on-premise cuentan con un registro de licencias y con la Licencia v3.

## Corrección de errores

- La confirmación de tareas por voz es ahora más fiable.
- Las invitaciones ya no convierten a nadie en admin por accidente, y «Listo» cierra el diálogo de inmediato.
- La conectividad con la IA es más fiable: los mensajes de error son más claros y Mistral funciona en la UE.
- Las grabaciones se transcriben de forma más completa.
- Las cargas y la indexación son más fiables.
- Las revisiones de documentos conservan su diseño original.
- El plan Starter muestra ahora correctamente 14 días de registro de auditoría.
- Se han resuelto los rechazos de workers notificados incorrectamente. Gracias a Konstantin.

## Bajo el capó

Hemos modernizado la infraestructura interna (enrutamiento de workers, recuperación de la base de datos vectorial), ajustado la configuración de compilación y actualizado dependencias.

## Gracias

Esta versión ha sido posible gracias a Pascal, Mirko, Oliver, Obaid, Justus, Santi y Konstantin.

*323 commits · 3.172 archivos modificados*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
