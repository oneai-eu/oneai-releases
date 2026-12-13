# OneAI v2026.12.13 — Los agentes se convierten en workflows

**Release Date:** 2026-12-13

## Novedades destacadas

**Los agentes se mudan a los nuevos Workflows**

Sus agentes ahora se ejecutan en workflows, un canvas visual con disparadores, pasos, subagentes, aprobaciones e historial de versiones. Los workflows se pueden iniciar mediante una programación, un archivo, un correo electrónico, un mensaje de chat o un webhook. Entre los pasos finales se incluyen el envío de un correo electrónico, el guardado en un Knowledge Space, la creación de un archivo, la definición de variables y las condiciones si/entonces. Gracias al historial de versiones, cada cambio es trazable y se puede restaurar.

Los agentes existentes se han convertido automáticamente en workflows. Se inician **desactivados**, para que pueda revisarlos con calma y activarlos de forma deliberada. Un gran agradecimiento a Oliver, que lideró esta reestructuración.

**Una plataforma propia de licencias y facturación para on-premise y partners**

Las instalaciones autoalojadas de OneAI ahora funcionan íntegramente con su propia licencia en lugar de Stripe. La página de suscripción, los límites de miembros y los casos de soporte muestran la licencia en lugar de los precios SaaS. Los partners pueden gestionar contratos anuales, tipos de puesto y eliminaciones programadas de organizaciones directamente en su portal. Mirko fue fundamental en la construcción de esta plataforma.

**Documentos y vídeos de hasta 500 MB, ahora con búsqueda**

Los PDF, los archivos de Office y los vídeos de hasta 500 MB ahora se procesan y se hacen buscables. Esto se aplica tanto a las cargas directas como a los archivos de fuentes conectadas, como OneDrive o Google Drive. Gracias a Justus, ahora también se pueden utilizar documentos muy extensos en los Knowledge Spaces.

**Voz en nuestros propios servidores en Alemania**

El reconocimiento de voz ahora se ejecuta con el modelo Whisper propio de OneAI a través de la pasarela oneStack en Alemania, para archivos de audio de hasta 49 MB. La síntesis de voz utiliza voces propias en alemán, inglés, francés, español e italiano. Ya no hay ningún desvío a través de OpenAI. Gracias a Pascal por hacer posible este cambio.

## Cambios importantes (Breaking Changes)

Esta versión incluye varios cambios que requieren su atención:

- **Los agentes independientes desaparecen.** Todos los agentes existentes de su organización se han convertido automáticamente en workflows y se han asignado a sus creadores. Los nuevos workflows están inicialmente desactivados. **Revise sus workflows y actívelos de forma deliberada** antes de confiar en automatizaciones programadas o basadas en eventos.
- **Se ha eliminado el ajuste AGENTS_V2_ENABLED.** Ya no tiene ningún efecto y puede eliminarse de su configuración.
- **Las instalaciones on-premise ignoran los ajustes STRIPE_*.** La facturación se gestiona exclusivamente a través de la licencia. Introduzca su licencia en la nueva página «Licencia y activación». Sin una licencia válida, la instalación se inicia en modo de configuración en lugar de negarse a arrancar.

En total, esta versión contiene 8 breaking changes. Nuestro equipo de soporte estará encantado de ayudarle con cualquier duda sobre la migración.

## Seguridad

**Los patrones de cumplimiento detectan muchos más casos**

Los patrones de Audit y Redact ahora ofrecen una protección mucho más amplia:

- También protegen las **llamadas directas a la API**, las descripciones de herramientas y las secuencias de parada.
- Se detectan los valores distribuidos en varias partes de un mensaje.
- Las coincidencias solapadas se tratan como un todo.
- Los valores se encuentran incluso en grafías alternativas, por ejemplo, cuando se disfrazan con caracteres especiales o ligaduras.
- Los patrones predeterminados incluidos ahora detectan de forma fiable contraseñas, números de teléfono internacionales, así como números de tarjeta e IBAN, incluidas las sumas de comprobación.

Estas mejoras son obra de Mirko. En total, la versión contiene 4 correcciones de seguridad.

## Mejoras

- **Connectors:** fiabilidad notablemente mayor en las integraciones con OneDrive, Google Drive y SharePoint.
- **Chat:** diversas mejoras en la interfaz de usuario.
- **Facturación y cuotas:** gestión más coherente en todos los planes.

## Bajo el capó

El procesamiento de documentos ahora funciona como un pipeline de streaming y lee los archivos almacenados directamente desde el almacenamiento de objetos. Todos los fragmentos de documentos procesados también se guardan allí, de modo que el índice de búsqueda puede reconstruirse a partir de ellos en cualquier momento.

## Gracias al equipo

Un sincero agradecimiento a Mirko, Oliver, Pascal, Obaid, Justus y Santi por esta versión tan completa.

---
*472 commits · 3.705 archivos modificados · 6 contribuidores*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
