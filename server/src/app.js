import cors from "cors";
import express from "express";
import morgan from "morgan";
import { buildContainer } from "./container.js";
import { asyncHandler } from "./middlewares/asyncHandler.js";
import { errorHandler } from "./middlewares/errorHandler.js";

export function buildApp({ corsOrigin }) {
  const app = express();
  const { productController, cartController, wishlistController } =
    buildContainer();

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "anime-shop-api" });
  });

  app.get("/api/products", asyncHandler(productController.getProducts));
  app.get("/api/products/:id", asyncHandler(productController.getProductById));

  app.get("/api/cart", asyncHandler(cartController.listCart));
  app.post("/api/cart/items", asyncHandler(cartController.createCartItem));
  app.patch(
    "/api/cart/items/:productId",
    asyncHandler(cartController.editCartItem)
  );
  app.delete(
    "/api/cart/items/:productId",
    asyncHandler(cartController.deleteCartItem)
  );
  app.delete("/api/cart", asyncHandler(cartController.deleteCart));

  app.get("/api/wishlist", asyncHandler(wishlistController.listWishlist));
  app.post(
    "/api/wishlist/items",
    asyncHandler(wishlistController.createWishlistItem)
  );
  app.delete(
    "/api/wishlist/items/:productId",
    asyncHandler(wishlistController.deleteWishlistItem)
  );
  app.delete("/api/wishlist", asyncHandler(wishlistController.deleteWishlist));

  app.use(errorHandler);

  app.use((_req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
  });

  return app;
}
