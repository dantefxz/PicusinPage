export class CartController {
  constructor(cartService) {
    this.cartService = cartService;
  }

  listCart = async (_req, res) => {
    const cart = await this.cartService.getCart();
    res.json(cart);
  };

  createCartItem = async (req, res) => {
    const { productId, quantity = 1 } = req.body ?? {};

    const cart = await this.cartService.addItem({
      productId,
      quantity: Number.parseInt(quantity, 10),
    });

    res.status(201).json(cart);
  };

  editCartItem = async (req, res) => {
    const { quantity } = req.body ?? {};

    const cart = await this.cartService.updateItem({
      productId: req.params.productId,
      quantity: Number.parseInt(quantity, 10),
    });

    res.json(cart);
  };

  deleteCartItem = async (req, res) => {
    const cart = await this.cartService.removeItem(req.params.productId);
    res.json(cart);
  };

  deleteCart = async (_req, res) => {
    const cart = await this.cartService.clear();
    res.json(cart);
  };
}
