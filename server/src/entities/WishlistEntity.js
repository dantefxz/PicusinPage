export class WishlistEntity {
  constructor(items) {
    this.items = items;
  }

  toJSON() {
    const serializedItems = this.items.map((item) => item.toJSON());

    return {
      items: serializedItems,
      totalItems: serializedItems.length,
    };
  }
}
