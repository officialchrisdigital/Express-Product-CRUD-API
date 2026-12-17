import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from '../store/productStore.js';
import { validateProductPayload } from '../validators/productValidator.js';

/**
 * Handles POST /api/products - creates a new product.
 */
export function handleCreateProduct(req, res) {
  const { errors, data } = validateProductPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const product = createProduct(data);
  return res.status(201).json(product);
}

/**
 * Handles GET /api/products - retrieves all products.
 */
export function handleGetAllProducts(_req, res) {
  const items = getAllProducts();
  return res.status(200).json(items);
}

/**
 * Handles GET /api/products/:id - retrieves a single product by ID.
 */
export function handleGetProductById(req, res) {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.status(200).json(product);
}

/**
 * Handles PUT /api/products/:id - updates an existing product by ID.
 */
export function handleUpdateProduct(req, res) {
  const { errors, data } = validateProductPayload(req.body, { isUpdate: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const updated = updateProduct(req.params.id, data);
  if (!updated) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.status(200).json(updated);
}

/**
 * Handles DELETE /api/products/:id - deletes a product by ID.
 */
export function handleDeleteProduct(req, res) {
  const deleted = deleteProduct(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.status(200).json({ message: 'Product deleted successfully' });
}
