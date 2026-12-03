export function text(value) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= 100;
}

export function amount(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function currency(value) {
  return typeof value === 'string' && /^[A-Z]{3}$/.test(value);
}

export function transactionId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,99}$/.test(value);
}

export function copyFields(input, validators, context) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError(context + ' must be an object');
  }

  const copy = {};
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(validators, key)) {
      throw new TypeError(context + ' contains an unsupported field');
    }
    if (!validators[key](value)) {
      throw new TypeError(context + '.' + key + ' is invalid');
    }
    copy[key] = value;
  }
  return copy;
}

export function requireCurrencyForValue(payload) {
  if (payload.value !== undefined && payload.currency === undefined) {
    throw new TypeError('currency is required when value is set');
  }
}
