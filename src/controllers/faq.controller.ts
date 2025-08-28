import FaqModel from "../model/faq.model";
import { ApiResponse } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";

// Get all FAQs
export const getAllFaqs = async function getAllFaqs(req: any, res: any) {
  const faqs = await FaqModel.find().sort({ created_at: -1 });
  return new ApiResponse(200, faqs, "FAQs fetched successfully");
};

// Get a single FAQ by ID
export const getFaqById = async function getFaqById(req: { params: { id: any; }; }, res: any) {
  const { id } = req.params;
  const faq = await FaqModel.findById(id);
  if (!faq) {
    throw new ApiError("FAQ not found", 404);
  }
  return new ApiResponse(200, faq, "FAQ fetched successfully");
};

// Create a new FAQ
export const createFaq = async function createFaq(req: { body: { question: any; answer: any; }; }, res: any) {
  const { question, answer } = req.body;
  if (!question || !answer) {
    throw new ApiError("Question and answer are required", 400);
  }
  const faq = await FaqModel.create({ question, answer });
  return new ApiResponse(201, faq, "FAQ created successfully");
}


// Delete an FAQ
export const deleteFaq = async function deleteFaq(req: { params: { id: any; }; }, res: any) {
  const { id } = req.params;
  const deletedFaq = await FaqModel.findByIdAndDelete(id);
  if (!deletedFaq) {
    throw new ApiError("FAQ not found", 404);
  }
  return new ApiResponse(200, deletedFaq, "FAQ deleted successfully");
}
