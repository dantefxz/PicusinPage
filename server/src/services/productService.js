import { ProductEntity } from "../entities/ProductEntity.js";
import { NotFoundError } from "../exceptions/NotFoundError.js";

export class ProductService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async getProducts({ category, search, limit }) {
    const rows = await this.productRepository.findAll({ category, search, limit });
    return rows.map((row) => ProductEntity.fromRow(row).toJSON());
  }

  async getProductById(id) {
    const row = await this.productRepository.findById(id);

    if (!row) {
      throw new NotFoundError("Producto no encontrado", "PRODUCT_NOT_FOUND");
    }

    return ProductEntity.fromRow(row).toJSON();
  }

  async exists(id) {
    const row = await this.productRepository.findById(id);
    return Boolean(row);
  }
}
