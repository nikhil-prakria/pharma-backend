import express from "express";
import {
  createSlider,
  getAllSliders,
  getActiveSliders,
  getSliderById,
  updateSlider,
  deleteSlider,
  toggleSliderStatus,
  updateSliderOrder,
  bulkUpdateSliderOrders,
} from "../controllers/slider.controller";

const router = express.Router();

// Public routes
router.get("/active", getActiveSliders);
router.get("/:id", getSliderById);

// Admin routes
router.post("/", createSlider);
router.get("/", getAllSliders);
router.put("/:id", updateSlider);
router.patch("/:id/toggle", toggleSliderStatus);
router.patch("/:id/order", updateSliderOrder);
router.patch("/bulk/orders", bulkUpdateSliderOrders);
router.delete("/:id", deleteSlider);

export default router;
