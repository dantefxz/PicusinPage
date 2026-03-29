import { CartEntity } from "../entities/CartEntity.js";
import { CartItemEntity } from "../entities/CartItemEntity.js";
import { ProductEntity } from "../entities/ProductEntity.js";
import { NotFoundError } from "../exceptions/NotFoundError.js";
import { ValidationError } from "../exceptions/ValidationError.js";

export class CartService {
  constructor(cartRepository, productService) {
    this.cartRepository = cartRepository;
    this.productService = productService;
  }

  async getCart() {
    const rows = await this.cartRepository.findDetailedItems();

    const items = rows.map((row) => {
      const product = ProductEntity.fromRow(row);
      return new CartItemEntity({ product, quantity: row.quantity });
    });

    return new CartEntity(items).toJSON();
  }

  async addItem({ productId, quantity = 1 }) {
    this.validateQuantity(quantity, { allowZero: false });
    await this.ensureProductExists(productId);

    await this.cartRepository.upsertItem(productId, quantity);
    return this.getCart();
  }

  async updateItem({ productId, quantity }) {
    this.validateQuantity(quantity, { allowZero: true });
    await this.ensureProductExists(productId);

    if (quantity === 0) {
      await this.cartRepository.removeItem(productId);
      return this.getCart();
    }

    await this.cartRepository.setItemQuantity(productId, quantity);
    return this.getCart();
  }

  async removeItem(productId) {
    await this.cartRepository.removeItem(productId);
    return this.getCart();
  }

  async clear() {
    await this.cartRepository.clear();
    return this.getCart();
  }

  async ensureProductExists(productId) {
    const exists = await this.productService.exists(productId);
    if (!exists) {
      throw new NotFoundError("Producto no encontrado", "PRODUCT_NOT_FOUND");
    }
  }

  validateQuantity(quantity, { allowZero }) {
    if (!Number.isInteger(quantity)) {
      throw new ValidationError("Cantidad invalida", "INVALID_QUANTITY");
    }

    if (allowZero && quantity < 0) {
      throw new ValidationError("Cantidad invalida", "INVALID_QUANTITY");
    }

    if (!allowZero && quantity <= 0) {
      throw new ValidationError("Cantidad invalida", "INVALID_QUANTITY");
    }
  }
}
