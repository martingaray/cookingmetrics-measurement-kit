# Examples

- [GA4 ecommerce](ecommerce/README.md)
- [GA4 search and lead events](ga4-events/README.md)
- [Direct Google tag consent and Ads conversions](google-tag/README.md)
- [Read-only Google Ads Scripts](google-ads-scripts/README.md)

From the [repository root](../README.md), run the example against an isolated test array and print the queued messages.

    node examples/run-local.js

Browser integration uses the same emitter. Copy the complete src directory into a web-served path. If your module is alongside that directory, import it as follows and reuse the emitter for the lifetime of the page.

    import { createDataLayerEmitter } from './src/data-layer.js';
    const emit = createDataLayerEmitter(window);

Call emit from confirmed application callbacks. The fixture runner uses a local array with no container or tag attached.
