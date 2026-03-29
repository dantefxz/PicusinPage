export class CartEntity {
  constructor(items) {
    this.items = items;
  }

  toJSON() {
    const serializedItems = this.items.map((item) => item.toJSON());

    return {
      items: serializedItems,
      totalItems: serializedItems.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: Number(
        serializedItems
          .reduce((sum, item) => sum + Number(item.lineTotal), 0)
          .toFixed(2)
      ),
    };
  }
}
