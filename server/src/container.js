import { CartController } from "./controllers/CartController.js";
import { ProductController } from "./controllers/ProductController.js";
import { WishlistController } from "./controllers/WishlistController.js";
import { CartRepository } from "./repositories/CartRepository.js";
import { ProductRepository } from "./repositories/ProductRepository.js";
import { WishlistRepository } from "./repositories/WishlistRepository.js";
import { CartService } from "./services/cartService.js";
import { ProductService } from "./services/productService.js";
import { WishlistService } from "./services/wishlistService.js";

export function buildContainer() {
  const productRepository = new ProductRepository();
  const cartRepository = new CartRepository();
  const wishlistRepository = new WishlistRepository();

  const productService = new ProductService(productRepository);
  const cartService = new CartService(cartRepository, productService);
  const wishlistService = new WishlistService(wishlistRepository, productService);

  const productController = new ProductController(productService);
  const cartController = new CartController(cartService);
  const wishlistController = new WishlistController(wishlistService);

  return {
    productController,
    cartController,
    wishlistController,
  };
}
