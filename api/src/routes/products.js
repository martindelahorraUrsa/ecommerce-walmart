const { Router } = require("express");
const {
  getProducts,
  getProductById,
} = require("../controllers/products");

const router = Router();

// GET /api/products
// Query params: page, limit, search, category, brand, minPrice, maxPrice, sortBy, sortOrder
router.get("/", getProducts);

// GET /api/products/:id
router.get("/:id", getProductById);

module.exports = router;
