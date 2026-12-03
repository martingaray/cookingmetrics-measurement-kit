const bottle = {
  item_id: 'DEMO-BOTTLE',
  item_name: 'Demo bottle',
  price: 12.5,
  quantity: 2,
};
const sleeve = {
  item_id: 'DEMO-SLEEVE',
  item_name: 'Demo sleeve',
  price: 5,
  quantity: 1,
};
const list = { item_list_id: 'demo-home', item_list_name: 'Demo homepage' };
const promotion = {
  promotion_id: 'demo-summer',
  promotion_name: 'Demo summer collection',
  creative_name: 'demo-banner',
  creative_slot: 'home-hero',
  items: [{ item_id: bottle.item_id, item_name: bottle.item_name }],
};
const cart = { currency: 'USD', value: 30, items: [bottle, sleeve] };

export const ecommerceFixtures = [
  ['view_promotion', promotion],
  ['select_promotion', promotion],
  ['view_item_list', {
    ...list,
    items: [
      { ...bottle, quantity: 1, index: 0 },
      { ...sleeve, index: 1 },
    ],
  }],
  ['select_item', { ...list, items: [{ ...bottle, quantity: 1, index: 0 }] }],
  ['view_item', { currency: 'USD', value: 12.5, items: [{ ...bottle, quantity: 1 }] }],
  ['add_to_cart', { currency: 'USD', value: 25, items: [bottle] }],
  ['remove_from_cart', { currency: 'USD', value: 12.5, items: [{ ...bottle, quantity: 1 }] }],
  ['add_to_wishlist', { currency: 'USD', value: 5, items: [sleeve] }],
  ['view_cart', cart],
  ['begin_checkout', { ...cart, coupon: 'DEMO-SUMMER' }],
  ['add_shipping_info', { ...cart, shipping_tier: 'Standard' }],
  ['add_payment_info', { ...cart, payment_type: 'Card' }],
  ['purchase', { ...cart, transaction_id: 'DEMO-ORDER-001', shipping: 5, tax: 2 }],
  ['refund', {
    transaction_id: 'DEMO-ORDER-001',
    currency: 'USD',
    value: 5,
    items: [sleeve],
  }],
];
