import { Router } from 'express';
import { createFaq, deleteFaq, getAllFaqs } from '../controllers/faq.controller';

const faqRouter = Router();

faqRouter.get("/" , getAllFaqs);
faqRouter.post("/" , createFaq);
faqRouter.delete("/:id" , deleteFaq);



export default faqRouter;
