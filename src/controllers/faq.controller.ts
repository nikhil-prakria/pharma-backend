import { Request, Response, NextFunction } from "express";
import FaqModel from "../model/faq.model";
import { ApiResponse } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";

// Create a new FAQ
export const createFaq = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      throw new ApiError("Question and answer are required", 400);
    }

    const faq = await FaqModel.create({ question, answer });

    return res.status(201).json(
      new ApiResponse(201, faq, "FAQ created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all FAQs with pagination and search
export const getAllFaqs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    let filter: any = {};

    if (search) {
      filter.$or = [
        { question: { $regex: search, $options: "i" } },
        { answer: { $regex: search, $options: "i" } },
      ];
    }

    const faqs = await FaqModel.find(filter)
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit);

    const total = await FaqModel.countDocuments(filter);

    return res.status(200).json(
      new ApiResponse(200, {
        faqs,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      })
    );
  } catch (error) {
    next(error);
  }
};

// Get a single FAQ by ID
export const getFaqById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const faq = await FaqModel.findById(id);

    if (!faq) {
      throw new ApiError("FAQ not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, faq, "FAQ retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update FAQ
export const updateFaq = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { question, answer } = req.body;

    const updateData: any = {};
    if (question) updateData.question = question;
    if (answer) updateData.answer = answer;

    const faq = await FaqModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!faq) {
      throw new ApiError("FAQ not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, faq, "FAQ updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete an FAQ
export const deleteFaq = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const deletedFaq = await FaqModel.findByIdAndDelete(id);

    if (!deletedFaq) {
      throw new ApiError("FAQ not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "FAQ deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};
