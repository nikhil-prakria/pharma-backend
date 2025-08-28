import { Request, Response, NextFunction } from "express";
import { Testimonial, ITestimonial } from "../model/testimonial.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

// Create new testimonial
export const createTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, position, company, content, rating, imageUrl } = req.body;

    if (!name || !content || !rating) {
      throw new ApiError("Name, content, and rating are required", 400);
    }

    if (rating < 1 || rating > 5) {
      throw new ApiError("Rating must be between 1 and 5", 400);
    }

    const testimonial = await Testimonial.create({
      name,
      position,
      company,
      content,
      rating,
      imageUrl,
    });

    return res.status(201).json(
      new ApiResponse(201, testimonial, "Testimonial created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all testimonials with pagination and filtering
export const getAllTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const isActive = req.query.isActive as string;
    const minRating = parseFloat(req.query.minRating as string);
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    let query: any = {};

    if (isActive !== undefined) {
      query.isActive = isActive === "true";
    }

    if (minRating !== undefined) {
      query.rating = { $gte: minRating };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    const testimonials = await Testimonial.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Testimonial.countDocuments(query);

    return res.status(200).json(
      new ApiResponse(200, {
        testimonials,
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

// Get active testimonials for public display
export const getActiveTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 6;

    const testimonials = await Testimonial.find({ isActive: true })
      .sort({ rating: -1, createdAt: -1 })
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, testimonials, "Active testimonials retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get single testimonial by ID
export const getTestimonialById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      throw new ApiError("Testimonial not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, testimonial, "Testimonial retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update testimonial
export const updateTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { name, position, company, content, rating, imageUrl, isActive } = req.body;

    if (rating !== undefined && (rating < 1 || rating > 5)) {
      throw new ApiError("Rating must be between 1 and 5", 400);
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (position !== undefined) updateData.position = position;
    if (company !== undefined) updateData.company = company;
    if (content) updateData.content = content;
    if (rating !== undefined) updateData.rating = rating;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (isActive !== undefined) updateData.isActive = isActive;

    const testimonial = await Testimonial.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!testimonial) {
      throw new ApiError("Testimonial not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, testimonial, "Testimonial updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete testimonial
export const deleteTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findByIdAndDelete(id);

    if (!testimonial) {
      throw new ApiError("Testimonial not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Testimonial deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Toggle testimonial active status
export const toggleTestimonialStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      throw new ApiError("Testimonial not found", 404);
    }

    testimonial.isActive = !testimonial.isActive;
    await testimonial.save();

    return res.status(200).json(
      new ApiResponse(200, testimonial, "Testimonial status toggled successfully")
    );
  } catch (error) {
    next(error);
  }
};
