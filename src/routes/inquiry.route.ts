import express from "express";
import {
  createInquiry,
  getAllInquiries,
  getInquiryById,
  updateInquiry,
  updateInquiryStatus,
  deleteInquiry,
} from "../controllers/inquiry.controller";

const router = express.Router();

// Public routes
router.post("/", createInquiry);

// Admin routes
router.get("/", getAllInquiries);
router.get("/:id", getInquiryById);
router.put("/:id", updateInquiry);
router.patch("/:id/status", updateInquiryStatus);
router.delete("/:id", deleteInquiry);

export default router;
