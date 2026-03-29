export class ProductController {
  constructor(productService) {
    this.productService = productService;
  }

  getProducts = async (req, res) => {
    const { category, search, limit } = req.query;

    const products = await this.productService.getProducts({
      category,
      search,
      limit: limit ? Number.parseInt(limit, 10) : undefined,
    });

    res.json(products);
  };

  getProductById = async (req, res) => {
    const product = await this.productService.getProductById(req.params.id);
    res.json(product);
  };
}
