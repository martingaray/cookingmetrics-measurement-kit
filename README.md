# CookingMetrics Measurement Kit

Ejemplos abiertos para implementar y revisar dataLayer, eventos de GA4 y conversiones de Google Ads. Complemento práctico de la [guía de ecommerce de CookingMetrics](https://cookingmetrics.com/es/blog/guia-ga4-ecommerce-datalayer-gtm/).

**Entendé el evento → adaptá el ejemplo → probá la implementación → revisá el contenedor.**

[Conocé GTM Wizard y pedí una demo](https://cookingmetrics.com/es/producto/gtm-wizard/?utm_source=github&utm_medium=referral&utm_campaign=measurement_kit&utm_content=readme)

GTM Wizard es la herramienta de CookingMetrics para revisar la configuración de Google Tag Manager y preparar cambios. Al 3 de diciembre de 2026, su página pública indica “Próximamente” y ofrece una demo. Este repositorio aporta ejemplos utilizables de forma independiente; no requiere una cuenta ni acceso a Wizard. No se anuncian aquí planes, precios ni límites gratuitos todavía no publicados.

## Qué incluye

- Ejemplos del recorrido ecommerce: promociones, listados, producto, carrito, checkout, compra y devolución.
- Eventos de búsqueda y generación de leads, con criterios para evitar mediciones prematuras.
- Utilidades JavaScript sin dependencias y pruebas locales con datos ficticios.
- Conversión web de Google Ads y ejemplo de consentimiento para instalaciones directas con gtag.
- Google Ads Scripts de solo lectura para revisar campañas y acciones de conversión.
- Guías de implementación, mapeo de GTM, diagnóstico, validación y vínculo con los artículos.

## Empezá por tu caso

| Necesidad | Recurso |
|---|---|
| Entender los eventos y su momento de disparo | [Catálogo](docs/event-catalog.md) |
| Configurar GTM y GA4 | [Implementación](docs/implementation.md) |
| Medir conversiones de Ads | [Google Ads](docs/google-ads.md) |
| Detectar duplicados o datos faltantes | [Diagnóstico y QA](docs/validation.md) |
| Revisar el contenedor con GTM Wizard | [Recorrido de validación](docs/gtm-wizard.md) |
| Relacionar código y contenido editorial | [Mapa de artículos](docs/articles.md) |
| Revisar fuentes y límites | [Fuentes](docs/sources.md) |

## Código y ejemplos

- [Eventos de ecommerce](examples/ecommerce/README.md) y [fixtures por evento](examples/ecommerce/fixtures.js).
- [Búsqueda y leads](examples/ga4-events/README.md).
- [Conversión de Ads y consentimiento](examples/google-tag/README.md).
- [Google Ads Scripts de solo lectura](examples/google-ads-scripts/README.md).
- [Recorrido hacia GTM Wizard y propuesta de medición](docs/product-journey.md).

## Run locally

Requires Node.js 22 or newer. Clone this repository and run `npm test`. There are no production dependencies. Read the README in `src/` and `examples/` before using a snippet. Browser modules need an ES module import or bundler; they are not GTM Custom HTML snippets.

Do not run an entire sample journey on a real storefront. Connect each event to the corresponding confirmed business action. Use synthetic data in a dedicated test property. Configure destinations separately: pushing an object to dataLayer does not itself send data to Google.

## Estado de validación

Las pruebas locales verifican contratos y comportamiento con dobles de prueba. No certifican recepción en GA4, atribución, consentimiento real, compatibilidad de una cuenta de Ads ni ejecución de Google Ads Scripts en producción. Cada integración necesita su propia validación.

Los ejemplos no incluyen configuraciones ni datos de clientes. Este proyecto no es un producto oficial de Google. Licencia MIT para el código original y la documentación original del repositorio.
