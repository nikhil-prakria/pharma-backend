import express from "express";
import {
  createEvent,
  getAllEvents,
  getUpcomingEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventsByCategory,
  getAllEventCategories,
  toggleEventStatus,
} from "../controllers/event.controller";

const router = express.Router();

// Public routes
router.get("/", getAllEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/categories", getAllEventCategories);
router.get("/category/:category", getEventsByCategory);
router.get("/:id", getEventById);

// Admin routes
router.post("/", createEvent);
router.put("/:id", updateEvent);
router.patch("/:id/toggle", toggleEventStatus);
router.delete("/:id", deleteEvent);

export default router;
