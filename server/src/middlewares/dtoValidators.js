import { ValidationError } from "../exceptions/ValidationError.js";

function parsePositiveInt(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}

function parseNonNegativeInt(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

function validateProductId(productId, source) {
  if (typeof productId !== "string" || productId.trim().length === 0) {
    throw new ValidationError(`productId invalido en ${source}`, "INVALID_PRODUCT_ID");
  }
}

export function validateCartCreateDto(req, _res, next) {
  const { productId, quantity = 1 } = req.body ?? {};

  validateProductId(productId, "body");

  const parsedQuantity = parsePositiveInt(quantity);
  if (parsedQuantity === null) {
    throw new ValidationError("quantity debe ser un entero mayor que 0", "INVALID_QUANTITY");
  }

  req.body = {
    ...req.body,
    productId: productId.trim(),
    quantity: parsedQuantity,
  };

  next();
}

export function validateCartUpdateDto(req, _res, next) {
  const { quantity } = req.body ?? {};

  const parsedQuantity = parseNonNegativeInt(quantity);
  if (parsedQuantity === null) {
    throw new ValidationError("quantity debe ser un entero mayor o igual a 0", "INVALID_QUANTITY");
  }

  req.body = {
    ...req.body,
    quantity: parsedQuantity,
  };

  next();
}

export function validateWishlistCreateDto(req, _res, next) {
  const { productId } = req.body ?? {};

  validateProductId(productId, "body");

  req.body = {
    ...req.body,
    productId: productId.trim(),
  };

  next();
}

export function validateProductIdParam(req, _res, next) {
  validateProductId(req.params.productId, "params");

  req.params.productId = req.params.productId.trim();
  next();
}
