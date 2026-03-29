export class WishlistController {
  constructor(wishlistService) {
    this.wishlistService = wishlistService;
  }

  listWishlist = async (_req, res) => {
    const wishlist = await this.wishlistService.getWishlist();
    res.json(wishlist);
  };

  createWishlistItem = async (req, res) => {
    const { productId } = req.body ?? {};

    const wishlist = await this.wishlistService.addItem({ productId });
    res.status(201).json(wishlist);
  };

  deleteWishlistItem = async (req, res) => {
    const wishlist = await this.wishlistService.removeItem(req.params.productId);
    res.json(wishlist);
  };

  deleteWishlist = async (_req, res) => {
    const wishlist = await this.wishlistService.clear();
    res.json(wishlist);
  };
}
