import cors from "cors";
import express from "express";
import morgan from "morgan";
import {
  createCartItem,
  deleteCart,
  deleteCartItem,
  editCartItem,
  listCart,
} from "./controller/cartController.js";
import { getProductById, getProducts } from "./controller/productsController.js";
import {
  createWishlistItem,
  deleteWishlist,
  deleteWishlistItem,
  listWishlist,
} from "./controller/wishlistController.js";

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export function buildApp({ corsOrigin }) {
  const app = express();

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "anime-shop-api" });
  });

  app.get("/api/products", asyncHandler(getProducts));
  app.get("/api/products/:id", asyncHandler(getProductById));

  app.get("/api/cart", asyncHandler(listCart));
  app.post("/api/cart/items", asyncHandler(createCartItem));
  app.patch("/api/cart/items/:productId", asyncHandler(editCartItem));
  app.delete("/api/cart/items/:productId", asyncHandler(deleteCartItem));
  app.delete("/api/cart", asyncHandler(deleteCart));

  app.get("/api/wishlist", asyncHandler(listWishlist));
  app.post("/api/wishlist/items", asyncHandler(createWishlistItem));
  app.delete("/api/wishlist/items/:productId", asyncHandler(deleteWishlistItem));
  app.delete("/api/wishlist", asyncHandler(deleteWishlist));

  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  });

  app.use((_req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
  });

  return app;
}
