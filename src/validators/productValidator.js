const ALLOWED_FIELDS = new Set([
  'name',
  'description',
  'price',
  'category',
  'brand',
  'sku',
  'stock',
  'inStock',
  'rating',
]);

const STRING_FIELDS = ['description', 'brand', 'sku'];

/**
 * Validates and sanitizes product input for create and update operations.
 * @param {unknown} body - Raw request body.
 * @param {{ isUpdate?: boolean }} [options] - Validation mode options.
 * @returns {{ errors: string[], data: object }} Validation errors and sanitized fields.
 */
export function validateProductPayload(body, { isUpdate = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Request body must be a JSON object.'], data: {} };
  }

  const errors = [];
  const data = {};

  for (const key of Object.keys(body)) {
    if (!ALLOWED_FIELDS.has(key)) {
      errors.push(`Unknown property: '${key}'.`);
    }
  }

  if (!isUpdate || body.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim().length === 0) {
      errors.push("'name' is required and must be a non-empty string.");
    } else {
      data.name = body.name.trim();
    }
  }

  if (!isUpdate || body.price !== undefined) {
    if (typeof body.price !== 'number' || Number.isNaN(body.price) || body.price < 0) {
      errors.push("'price' is required and must be a non-negative number.");
    } else {
      data.price = body.price;
    }
  }

  if (!isUpdate || body.category !== undefined) {
    if (typeof body.category !== 'string' || body.category.trim().length === 0) {
      errors.push("'category' is required and must be a non-empty string.");
    } else {
      data.category = body.category.trim();
    }
  }

  for (const field of STRING_FIELDS) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== 'string') {
        errors.push(`'${field}' must be a string.`);
      } else {
        data[field] = body[field].trim();
      }
    }
  }

  if (body.stock !== undefined) {
    if (!Number.isInteger(body.stock) || body.stock < 0) {
      errors.push("'stock' must be a non-negative integer.");
    } else {
      data.stock = body.stock;
    }
  }

  if (body.inStock !== undefined) {
    if (typeof body.inStock !== 'boolean') {
      errors.push("'inStock' must be a boolean.");
    } else {
      data.inStock = body.inStock;
    }
  }

  if (body.rating !== undefined) {
    if (
      typeof body.rating !== 'number' ||
      Number.isNaN(body.rating) ||
      body.rating < 0 ||
      body.rating > 5
    ) {
      errors.push("'rating' must be a number between 0 and 5.");
    } else {
      data.rating = body.rating;
    }
  }

  if (isUpdate && Object.keys(data).length === 0 && errors.length === 0) {
    errors.push('At least one valid product property must be provided for update.');
  }

  return { errors, data };
}
