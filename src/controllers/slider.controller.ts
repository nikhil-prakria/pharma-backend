import { Request, Response, NextFunction } from "express";
import { Slider, ISlider } from "../model/slider.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

// Create new slider
export const createSlider = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      subtitle,
      description,
      imageUrl,
      buttonText,
      buttonLink,
      order,
    } = req.body;

    if (!title || !imageUrl) {
      throw new ApiError("Title and imageUrl are required", 400);
    }

    const slider = await Slider.create({
      title,
      subtitle,
      description,
      imageUrl,
      buttonText,
      buttonLink,
      order: order || 0,
    });

    return res.status(201).json(
      new ApiResponse(201, slider, "Slider created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all sliders with pagination and filtering
export const getAllSliders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const isActive = req.query.isActive as string;
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    let query: any = {};

    if (isActive !== undefined) {
      query.isActive = isActive === "true";
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { subtitle: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const sliders = await Slider.find(query)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Slider.countDocuments(query);

    return res.status(200).json(
      new ApiResponse(200, {
        sliders,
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

// Get active sliders for public display
export const getActiveSliders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;

    const sliders = await Slider.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, sliders, "Active sliders retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get single slider by ID
export const getSliderById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const slider = await Slider.findById(id);

    if (!slider) {
      throw new ApiError("Slider not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, slider, "Slider retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update slider
export const updateSlider = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const {
      title,
      subtitle,
      description,
      imageUrl,
      buttonText,
      buttonLink,
      order,
      isActive,
    } = req.body;

    const updateData: any = {};
    if (title) updateData.title = title;
    if (subtitle !== undefined) updateData.subtitle = subtitle;
    if (description !== undefined) updateData.description = description;
    if (imageUrl) updateData.imageUrl = imageUrl;
    if (buttonText !== undefined) updateData.buttonText = buttonText;
    if (buttonLink !== undefined) updateData.buttonLink = buttonLink;
    if (order !== undefined) updateData.order = order;
    if (isActive !== undefined) updateData.isActive = isActive;

    const slider = await Slider.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!slider) {
      throw new ApiError("Slider not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, slider, "Slider updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete slider
export const deleteSlider = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const slider = await Slider.findByIdAndDelete(id);

    if (!slider) {
      throw new ApiError("Slider not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Slider deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Toggle slider active status
export const toggleSliderStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const slider = await Slider.findById(id);

    if (!slider) {
      throw new ApiError("Slider not found", 404);
    }

    slider.isActive = !slider.isActive;
    await slider.save();

    return res.status(200).json(
      new ApiResponse(200, slider, "Slider status toggled successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update slider order
export const updateSliderOrder = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { order } = req.body;

    if (order === undefined || order < 0) {
      throw new ApiError("Valid order number is required", 400);
    }

    const slider = await Slider.findByIdAndUpdate(
      id,
      { order },
      { new: true }
    );

    if (!slider) {
      throw new ApiError("Slider not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, slider, "Slider order updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Bulk update slider orders
export const bulkUpdateSliderOrders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sliders } = req.body;

    if (!Array.isArray(sliders)) {
      throw new ApiError("Sliders array is required", 400);
    }

    const updatePromises = sliders.map((slider: any) =>
      Slider.findByIdAndUpdate(slider.id, { order: slider.order }, { new: true })
    );

    const updatedSliders = await Promise.all(updatePromises);

    return res.status(200).json(
      new ApiResponse(200, updatedSliders, "Slider orders updated successfully")
    );
  } catch (error) {
    next(error);
  }
};
