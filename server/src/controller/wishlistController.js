import {
  addWishlistItem,
  clearWishlist,
  getWishlist,
  removeWishlistItem,
} from "../services/wishlistService.js";
import { SERVICE_ERRORS } from "../services/serviceErrors.js";

export async function listWishlist(_req, res) {
  res.json(await getWishlist());
}

export async function createWishlistItem(req, res) {
  const { productId } = req.body ?? {};
  const result = await addWishlistItem(productId);

  if (result.error === SERVICE_ERRORS.PRODUCT_NOT_FOUND) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  return res.status(201).json(result.wishlist);
}

export async function deleteWishlistItem(req, res) {
  const wishlist = await removeWishlistItem(req.params.productId);
  return res.json(wishlist);
}

export async function deleteWishlist(_req, res) {
  const wishlist = await clearWishlist();
  return res.json(wishlist);
}
