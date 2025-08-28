import { Request, Response, NextFunction } from "express";
import { Product, IProduct } from "../model/product.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

// Create new product
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      name,
      description,
      price,
      category,
      images,
      features,
      specifications,
      availability,
    } = req.body;

    if (!name || !description || !price || !category) {
      throw new ApiError("Name, description, price, and category are required", 400);
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      images: images || [],
      features: features || [],
      specifications: specifications || {},
      availability: availability !== undefined ? availability : true,
    });

    return res.status(201).json(
      new ApiResponse(201, product, "Product created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all products with pagination, filtering, and sorting
export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;
    const search = req.query.search as string;
    const minPrice = parseFloat(req.query.minPrice as string);
    const maxPrice = parseFloat(req.query.maxPrice as string);
    const sortBy = req.query.sortBy as string || "createdAt";
    const sortOrder = req.query.sortOrder as string || "desc";
    const availability = req.query.availability as string;

    const skip = (page - 1) * limit;

    let query: any = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined) query.price.$gte = minPrice;
      if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (availability !== undefined) {
      query.availability = availability === "true";
    }

    const sortOptions: any = {};
    sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

    const products = await Product.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    return res.status(200).json(
      new ApiResponse(200, {
        products,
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

// Get single product by ID
export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      throw new ApiError("Product not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, product, "Product retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update product
export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      price,
      category,
      images,
      features,
      specifications,
      availability,
      rating,
      reviewCount,
    } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (category) updateData.category = category;
    if (images !== undefined) updateData.images = images;
    if (features !== undefined) updateData.features = features;
    if (specifications !== undefined) updateData.specifications = specifications;
    if (availability !== undefined) updateData.availability = availability;
    if (rating !== undefined) updateData.rating = rating;
    if (reviewCount !== undefined) updateData.reviewCount = reviewCount;

    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!product) {
      throw new ApiError("Product not found",404);
    }

    return res.status(200).json(
      new ApiResponse(200, product, "Product updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete product
export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new ApiError("Product not found",404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Product deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get products by category
export const getProductsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { category } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const skip = (page - 1) * limit;

    const products = await Product.find({ category })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ category });

    return res.status(200).json(
      new ApiResponse(200, {
        products,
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

// Get all categories
export const getAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categories = await Product.distinct("category");

    return res.status(200).json(
      new ApiResponse(200, categories, "Categories retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};
