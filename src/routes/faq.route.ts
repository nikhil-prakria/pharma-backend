import { Router } from 'express';
import { createFaq, deleteFaq, getAllFaqs, getFaqById, updateFaq } from '../controllers/faq.controller';

const faqRouter = Router();

// Public routes
faqRouter.get("/", getAllFaqs);
faqRouter.get("/:id", getFaqById);

// Admin routes
faqRouter.post("/", createFaq);
faqRouter.put("/:id", updateFaq);
faqRouter.delete("/:id", deleteFaq);

export default faqRouter;
