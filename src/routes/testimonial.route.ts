import express from "express";
import {
  createTestimonial,
  getAllTestimonials,
  getActiveTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
  toggleTestimonialStatus,
} from "../controllers/testimonial.controller";

const router = express.Router();

// Public routes
router.get("/active", getActiveTestimonials);
router.get("/:id", getTestimonialById);

// Admin routes
router.post("/", createTestimonial);
router.get("/", getAllTestimonials);
router.put("/:id", updateTestimonial);
router.patch("/:id/toggle", toggleTestimonialStatus);
router.delete("/:id", deleteTestimonial);

export default router;
