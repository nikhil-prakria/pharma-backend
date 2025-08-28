import { Request, Response, NextFunction } from "express";
import { Inquiry, IInquiry } from "../model/inquiry.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

// Create new inquiry
export const createInquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      throw new ApiError("Name, email, subject, and message are required", 400);
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    return res.status(201).json(
      new ApiResponse(201, inquiry, "Inquiry submitted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all inquiries with pagination and filtering
export const getAllInquiries = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string;
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    let query: any = {};

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    const inquiries = await Inquiry.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Inquiry.countDocuments(query);

    return res.status(200).json(
      new ApiResponse(200, {
        inquiries,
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

// Get single inquiry by ID
export const getInquiryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      throw new ApiError("Inquiry not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, inquiry, "Inquiry retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update inquiry status
export const updateInquiryStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !["pending", "read", "replied", "closed"].includes(status)) {
      throw new ApiError("Valid status is required", 400);
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!inquiry) {
      throw new ApiError("Inquiry not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, inquiry, "Inquiry status updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update inquiry
export const updateInquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { name, email, phone, subject, message, status } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (subject) updateData.subject = subject;
    if (message) updateData.message = message;
    if (status) updateData.status = status;

    const inquiry = await Inquiry.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!inquiry) {
      throw new ApiError("Inquiry not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, inquiry, "Inquiry updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete inquiry
export const deleteInquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const inquiry = await Inquiry.findByIdAndDelete(id);

    if (!inquiry) {
      throw new ApiError("Inquiry not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Inquiry deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};
