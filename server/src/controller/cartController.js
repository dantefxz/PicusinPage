import {
  addCartItem,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../services/cartService.js";
import { SERVICE_ERRORS } from "../services/serviceErrors.js";

export async function listCart(_req, res) {
  res.json(await getCart());
}

export async function createCartItem(req, res) {
  const { productId, quantity = 1 } = req.body ?? {};
  const result = await addCartItem(productId, Number.parseInt(quantity, 10));

  if (result.error === SERVICE_ERRORS.PRODUCT_NOT_FOUND) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  if (result.error === SERVICE_ERRORS.INVALID_QUANTITY) {
    return res.status(400).json({ message: "Cantidad invalida" });
  }

  return res.status(201).json(result.cart);
}

export async function editCartItem(req, res) {
  const { quantity } = req.body ?? {};
  const result = await updateCartItem(
    req.params.productId,
    Number.parseInt(quantity, 10)
  );

  if (result.error === SERVICE_ERRORS.PRODUCT_NOT_FOUND) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  if (result.error === SERVICE_ERRORS.INVALID_QUANTITY) {
    return res.status(400).json({ message: "Cantidad invalida" });
  }

  return res.json(result.cart);
}

export async function deleteCartItem(req, res) {
  const cart = await removeCartItem(req.params.productId);
  return res.json(cart);
}

export async function deleteCart(_req, res) {
  const cart = await clearCart();
  return res.json(cart);
}
