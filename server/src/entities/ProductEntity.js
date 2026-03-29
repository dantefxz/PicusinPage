export class ProductEntity {
  constructor({ id, name, category, price, image, description, stock, rating }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = Number(price);
    this.image = image;
    this.description = description;
    this.stock = Number(stock);
    this.rating = Number(rating);
  }

  static fromRow(row) {
    return new ProductEntity(row);
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      category: this.category,
      price: this.price,
      image: this.image,
      description: this.description,
      stock: this.stock,
      rating: this.rating,
    };
  }
}
