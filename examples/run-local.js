import { createDataLayerEmitter } from '../src/data-layer.js';
import { ecommerceFixtures } from './ecommerce/fixtures.js';
import { eventFixtures } from './ga4-events/fixtures.js';

const host = { dataLayer: [] };
const emit = createDataLayerEmitter(host);

for (const [event, payload] of [...ecommerceFixtures, ...eventFixtures]) {
  emit(event, payload);
}
console.log(JSON.stringify(host.dataLayer, null, 2));
