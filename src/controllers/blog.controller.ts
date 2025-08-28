import { Blog } from "../model/blog.model";
import { ApiResponse } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";

// Create a new blog
export const createBlog = async function createBlog(req: { body: { title: any; content: any; author: any; tags: any; }; file: any; }, res: any) {
  const { title, content, author, tags } = req.body;
  if (!title || !content || !author) {
    throw new ApiError("Title, content, and author are required", 400);
  }
  const coverImageUrl = (req.file as any).location;
  const blog = await Blog.create({ title, content, author, coverImageUrl, tags });
  return new ApiResponse(201, blog, "Blog created successfully");
}

// Get all blogs or blogs with a specific tag
export const getAllBlogs = async function getAllBlogs(req: { query: { tag: string; }; }, res: any) {
  const { tag } = req.query as { tag: string };
  let filter = {};
  if (tag) {
    filter = { tags: { $in: [...tag.split(",")] } };
  }
  const blogs = await Blog.find(filter).sort({ createdAt: -1 });
  return new ApiResponse(200, blogs, tag ? `Blogs with tag '${tag}' fetched successfully` : "Blogs fetched successfully");
}

export const getBlogById = async function getBlogById(req: { params: { id: any; }; }, res: any) {
  const { id } = req.params;
  if (!id) {
    throw new ApiError("Blog ID is required", 400);
  }
  const blog = await Blog.findById(id);
  if (!blog) {
    throw new ApiError("Blog not found", 404);
  }
  return new ApiResponse(200, blog, "Blog fetched successfully");
}
