import { ProductEntity } from "../entities/ProductEntity.js";
import { WishlistEntity } from "../entities/WishlistEntity.js";
import { NotFoundError } from "../exceptions/NotFoundError.js";

export class WishlistService {
  constructor(wishlistRepository, productService) {
    this.wishlistRepository = wishlistRepository;
    this.productService = productService;
  }

  async getWishlist() {
    const rows = await this.wishlistRepository.findDetailedItems();
    const items = rows.map((row) => ProductEntity.fromRow(row));
    return new WishlistEntity(items).toJSON();
  }

  async addItem({ productId }) {
    const exists = await this.productService.exists(productId);
    if (!exists) {
      throw new NotFoundError("Producto no encontrado", "PRODUCT_NOT_FOUND");
    }

    await this.wishlistRepository.addItem(productId);
    return this.getWishlist();
  }

  async removeItem(productId) {
    await this.wishlistRepository.removeItem(productId);
    return this.getWishlist();
  }

  async clear() {
    await this.wishlistRepository.clear();
    return this.getWishlist();
  }
}
