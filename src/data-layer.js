import { amount, copyFields, currency, requireCurrencyForValue, text, transactionId } from './validation.js';

const listFields = { item_list_id: text, item_list_name: text };
const promotionFields = { promotion_id: text, promotion_name: text, creative_name: text, creative_slot: text };
const monetaryFields = { currency, value: amount };
const checkoutFields = { ...monetaryFields, coupon: text };
const transactionFields = {
  ...checkoutFields,
  transaction_id: transactionId,
  shipping: amount,
  tax: amount,
};

const itemFields = {
  item_id: text,
  item_name: text,
  affiliation: text,
  coupon: text,
  discount: amount,
  index: (value) => Number.isSafeInteger(value) && value >= 0,
  item_brand: text,
  item_category: text,
  item_category2: text,
  item_category3: text,
  item_category4: text,
  item_category5: text,
  ...listFields,
  ...promotionFields,
  item_variant: text,
  location_id: text,
  price: amount,
  quantity: (value) => Number.isSafeInteger(value) && value > 0,
};

const ecommerceFields = {
  view_promotion: promotionFields,
  select_promotion: promotionFields,
  view_item_list: listFields,
  select_item: listFields,
  view_item: monetaryFields,
  add_to_cart: monetaryFields,
  remove_from_cart: monetaryFields,
  add_to_wishlist: monetaryFields,
  view_cart: monetaryFields,
  begin_checkout: checkoutFields,
  add_shipping_info: { ...checkoutFields, shipping_tier: text },
  add_payment_info: { ...checkoutFields, payment_type: text },
  purchase: transactionFields,
  refund: transactionFields,
};

const nonEcommerceFields = {
  search: { search_term: text },
  generate_lead: { ...monetaryFields, lead_source: text },
};

function copyItems(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 200) {
    throw new TypeError('items must contain between 1 and 200 entries');
  }

  return Array.from(items, (item) => {
    const copy = copyFields(item, itemFields, 'item');
    if (copy.item_id === undefined && copy.item_name === undefined) {
      throw new TypeError('Each item requires item_id or item_name');
    }
    return copy;
  });
}

function hasPromotionIdentity(payload) {
  return payload.promotion_id !== undefined || payload.promotion_name !== undefined;
}

function copyEcommerce(event, payload) {
  const ecommerce = copyFields(payload, { ...ecommerceFields[event], items: Array.isArray }, event);
  if (ecommerce.items !== undefined) {
    ecommerce.items = copyItems(ecommerce.items);
  } else if (event !== 'refund' && event !== 'select_promotion') {
    throw new TypeError(event + ' requires items');
  }

  if (event === 'select_item' && ecommerce.items.length !== 1) {
    throw new TypeError('select_item requires exactly one item');
  }
  if ((event === 'view_promotion' || event === 'select_promotion') &&
      !hasPromotionIdentity(ecommerce) && !ecommerce.items?.some(hasPromotionIdentity)) {
    throw new TypeError(event + ' requires promotion_id or promotion_name on the event or an item');
  }
  if ((event === 'purchase' || event === 'refund') && ecommerce.transaction_id === undefined) {
    throw new TypeError(event + ' requires transaction_id');
  }
  if (event === 'purchase' && ecommerce.value === undefined) {
    throw new TypeError('purchase requires value');
  }
  requireCurrencyForValue(ecommerce);
  return ecommerce;
}

export function createDataLayerEmitter(host = globalThis.window) {
  if (host === undefined || host === null) {
    throw new TypeError('A browser window or a test host is required');
  }
  if (host.dataLayer === undefined) {
    host.dataLayer = [];
  }
  if (!Array.isArray(host.dataLayer) || typeof host.dataLayer.push !== 'function') {
    throw new TypeError('dataLayer must be an array with a push method');
  }

  const dataLayer = host.dataLayer;
  const queuedPurchases = new Set();
  return function emit(event, payload = {}) {
    if (typeof event === 'string' && Object.hasOwn(nonEcommerceFields, event)) {
      const parameters = copyFields(payload, nonEcommerceFields[event], event);
      if (event === 'search' && parameters.search_term === undefined) {
        throw new TypeError('search requires search_term');
      }
      requireCurrencyForValue(parameters);
      if (event === 'generate_lead') {
        dataLayer.push({ currency: null, value: null, lead_source: null });
      }
      dataLayer.push({ event, ...parameters });
      return true;
    }

    if (typeof event !== 'string' || !Object.hasOwn(ecommerceFields, event)) {
      throw new TypeError('Unsupported event');
    }

    const ecommerce = copyEcommerce(event, payload);
    const purchaseId = event === 'purchase' ? ecommerce.transaction_id : undefined;
    if (purchaseId !== undefined) {
      if (queuedPurchases.has(purchaseId)) return false;
      queuedPurchases.add(purchaseId);
    }

    try {
      dataLayer.push({ ecommerce: null });
      dataLayer.push({ event, ecommerce });
      return true;
    } catch (error) {
      if (purchaseId !== undefined) queuedPurchases.delete(purchaseId);
      throw error;
    }
  };
}
