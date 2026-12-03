import assert from 'node:assert/strict';
import test from 'node:test';

import { ecommerceFixtures } from '../examples/ecommerce/fixtures.js';
import { eventFixtures } from '../examples/ga4-events/fixtures.js';
import { createDataLayerEmitter } from '../src/data-layer.js';

test('all reference ecommerce events queue an ecommerce reset followed by a cloned payload', () => {
  const existing = [{ event: 'existing_event' }];
  const host = { dataLayer: existing };
  const emit = createDataLayerEmitter(host);

  for (const [event, payload] of ecommerceFixtures) {
    assert.equal(emit(event, payload), true);
    assert.deepEqual(existing.at(-2), { ecommerce: null });
    assert.deepEqual(existing.at(-1), { event, ecommerce: payload });
    assert.notEqual(existing.at(-1).ecommerce, payload);
    assert.notEqual(existing.at(-1).ecommerce.items, payload.items);
    assert.notEqual(existing.at(-1).ecommerce.items[0], payload.items[0]);
  }

  assert.equal(host.dataLayer, existing);
  assert.deepEqual(existing[0], { event: 'existing_event' });
  assert.equal(existing.length, ecommerceFixtures.length * 2 + 1);
});

test('an emitter preserves an existing push hook', () => {
  const received = [];
  const host = { dataLayer: [] };
  host.dataLayer.push = function (...messages) {
    received.push(...messages);
    return Array.prototype.push.apply(this, messages);
  };

  createDataLayerEmitter(host)('view_item', { items: [{ item_id: 'DEMO' }] });

  assert.deepEqual(received, [...host.dataLayer]);
  assert.equal(received.length, 2);
});

test('search and lead events queue their own parameters outside ecommerce', () => {
  const host = {};
  const emit = createDataLayerEmitter(host);
  const leadReset = { currency: null, value: null, lead_source: null };

  emit('generate_lead', { currency: 'USD', value: 30, lead_source: 'Signup' });
  for (const [event, payload] of eventFixtures) emit(event, payload);

  assert.deepEqual(host.dataLayer, [
    leadReset,
    { event: 'generate_lead', currency: 'USD', value: 30, lead_source: 'Signup' },
    { event: 'search', search_term: 'insulated water bottle' },
    leadReset,
    { event: 'generate_lead', lead_source: 'Contact form' },
  ]);
});

test('purchase deduplication is scoped to one emitter, and refunds are repeatable', () => {
  const host = {};
  const emit = createDataLayerEmitter(host);
  const purchase = {
    currency: 'USD',
    value: 0,
    transaction_id: 'ORDER-REF',
    items: [{ item_name: 'Free sample' }],
  };

  assert.equal(emit('purchase', purchase), true);
  assert.equal(emit('purchase', purchase), false);
  assert.equal(host.dataLayer.length, 2);
  assert.equal(emit('refund', { transaction_id: purchase.transaction_id }), true);
  assert.equal(emit('refund', { transaction_id: purchase.transaction_id }), true);
  assert.equal(createDataLayerEmitter(host)('purchase', purchase), true);

  assert.deepEqual(host.dataLayer.filter((message) => message.event).map((message) => message.event), [
    'purchase', 'refund', 'refund', 'purchase',
  ]);
});

test('a failed push before acceptance permits a retry of the purchase', () => {
  const dataLayer = [];
  dataLayer.push = () => {
    throw new Error('simulated push failure');
  };
  const emit = createDataLayerEmitter({ dataLayer });
  const payload = {
    currency: 'USD',
    value: 1,
    transaction_id: 'ORDER-RETRY',
    items: [{ item_id: 'DEMO' }],
  };

  assert.throws(() => emit('purchase', payload), /simulated push failure/);
  dataLayer.push = Array.prototype.push;
  assert.equal(emit('purchase', payload), true);
});

test('unsupported events and fields are rejected before any message is queued', () => {
  const host = {};
  const emit = createDataLayerEmitter(host);
  assert.throws(() => emit('toString'), /Unsupported event/);
  assert.throws(() => emit({ toString: () => 'view_item' }), /Unsupported event/);
  assert.throws(() => emit('generate_lead', { email: 'placeholder' }), /unsupported field/);
  assert.throws(() => emit('view_item', { items: [{ item_id: 'DEMO', customer_phone: 'placeholder' }] }), /unsupported field/);
  assert.throws(() => emit('view_item', { items: [{ item_id: 'DEMO' }], debug_mode: true }), /unsupported field/);
  assert.throws(() => emit('search', { search_term: ' ' }), /search_term is invalid/);
  assert.throws(() => emit('search'), /requires search_term/);
  assert.deepEqual(host.dataLayer, []);
});

test('ecommerce rejects malformed items, money, currency and transaction identifiers', () => {
  const host = {};
  const emit = createDataLayerEmitter(host);
  const items = [{ item_id: 'DEMO' }];
  assert.throws(() => emit('view_item', { items: [] }), /between 1 and 200/);
  assert.throws(() => emit('view_item', { items: Array(201).fill(items[0]) }), /between 1 and 200/);
  assert.throws(() => emit('view_item', { items: Array(1) }), /item must be an object/);
  assert.throws(() => emit('view_item', { items: [{ quantity: 2 }] }), /requires item_id or item_name/);
  assert.throws(() => emit('view_item', { items: [{ item_id: 'DEMO', price: -1 }] }), /price is invalid/);
  assert.throws(() => emit('view_item', { items: [{ item_id: 'DEMO', quantity: 1.5 }] }), /quantity is invalid/);
  assert.throws(() => emit('view_item', { items: [{ item_id: 'DEMO', index: -1 }] }), /index is invalid/);
  assert.throws(() => emit('select_item', { items: [items[0], items[0]] }), /exactly one item/);
  assert.throws(() => emit('view_item', { items, value: Infinity, currency: 'USD' }), /value is invalid/);
  assert.throws(() => emit('view_item', { items, value: '12.50', currency: 'USD' }), /value is invalid/);
  assert.throws(() => emit('view_item', { items, value: 0 }), /currency is required/);
  assert.throws(() => emit('view_item', { items, value: 0, currency: 'usd' }), /currency is invalid/);
  assert.throws(() => emit('purchase', { items, value: 0, currency: 'USD' }), /requires transaction_id/);
  assert.throws(() => emit('purchase', { items, transaction_id: 'ORDER-1' }), /requires value/);
  assert.throws(() => emit('refund', { transaction_id: 'user@example.invalid' }), /transaction_id is invalid/);
  assert.deepEqual(host.dataLayer, []);
});

test('promotions require an event or item identity before queueing', () => {
  const host = {};
  const emit = createDataLayerEmitter(host);
  const items = [{ item_id: 'DEMO' }];

  assert.throws(() => emit('select_promotion'), /requires promotion_id or promotion_name/);
  assert.throws(() => emit('view_promotion', { items, creative_name: 'Demo creative' }), /requires promotion_id or promotion_name/);
  assert.deepEqual(host.dataLayer, []);

  const selected = { promotion_id: 'DEMO-PROMO' };
  const viewed = { items: [{ item_id: 'DEMO', promotion_name: 'Demo promotion' }] };
  assert.equal(emit('select_promotion', selected), true);
  assert.equal(emit('view_promotion', viewed), true);
  assert.deepEqual(host.dataLayer, [
    { ecommerce: null },
    { event: 'select_promotion', ecommerce: selected },
    { ecommerce: null },
    { event: 'view_promotion', ecommerce: viewed },
  ]);
});

test('invalid existing dataLayer is never overwritten', () => {
  const host = { dataLayer: {} };
  const original = host.dataLayer;
  assert.throws(() => createDataLayerEmitter(host), /dataLayer must be an array/);
  assert.equal(host.dataLayer, original);
});
