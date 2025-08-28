import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getAllCategories,
} from "../controllers/product.controller";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/categories", getAllCategories);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getProductById);

// Admin routes
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
