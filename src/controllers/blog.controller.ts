import { Request, Response, NextFunction } from "express";
import { Blog, IBlog } from "../model/blog.model";
import { ApiResponse } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";

// Create a new blog
export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, content, author, tags } = req.body;

    if (!title || !content || !author) {
      throw new ApiError("Title, content, and author are required", 400);
    }

    const coverImageUrl = (req.file as any)?.location || req.body.coverImageUrl;

    const blog = await Blog.create({
      title,
      content,
      author,
      coverImageUrl,
      tags: tags ? tags.split(',') : []
    });

    return res.status(201).json(
      new ApiResponse(201, blog, "Blog created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all blogs with pagination, filtering, and search
export const getAllBlogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const tag = req.query.tag as string;
    const search = req.query.search as string;
    const author = req.query.author as string;

    const skip = (page - 1) * limit;

    let filter: any = {};

    if (tag) {
      filter.tags = { $in: tag.split(",") };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    if (author) {
      filter.author = { $regex: author, $options: "i" };
    }

    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Blog.countDocuments(filter);

    return res.status(200).json(
      new ApiResponse(200, {
        blogs,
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

// Get single blog by ID
export const getBlogById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new ApiError("Blog ID is required", 400);
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      throw new ApiError("Blog not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, blog, "Blog retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update blog
export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { title, content, author, tags, coverImageUrl } = req.body;

    const updateData: any = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (author) updateData.author = author;
    if (tags) updateData.tags = tags.split(',');
    if (coverImageUrl) updateData.coverImageUrl = coverImageUrl;

    const blog = await Blog.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!blog) {
      throw new ApiError("Blog not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, blog, "Blog updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete blog
export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      throw new ApiError("Blog not found", 404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Blog deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get blogs by tag
export const getBlogsByTag = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { tag } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ tags: { $in: [tag] } })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Blog.countDocuments({ tags: { $in: [tag] } });

    return res.status(200).json(
      new ApiResponse(200, {
        blogs,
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

// Get all tags
export const getAllTags = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tags = await Blog.distinct("tags");

    return res.status(200).json(
      new ApiResponse(200, tags, "Tags retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};
