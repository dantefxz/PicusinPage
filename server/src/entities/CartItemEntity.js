export class CartItemEntity {
  constructor({ product, quantity }) {
    this.product = product;
    this.quantity = Number(quantity);
  }

  get lineTotal() {
    return Number((this.product.price * this.quantity).toFixed(2));
  }

  toJSON() {
    return {
      ...this.product.toJSON(),
      quantity: this.quantity,
      lineTotal: this.lineTotal,
    };
  }
}
