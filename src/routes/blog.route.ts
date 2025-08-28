import { Router } from "express";
import {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
    getBlogsByTag,
    getAllTags
} from "../controllers/blog.controller";
import fileUpload from "../middlewares/multer.middleware";

const blogRouter = Router();

// Public routes
blogRouter.get("/", getAllBlogs);
blogRouter.get("/tags", getAllTags);
blogRouter.get("/tag/:tag", getBlogsByTag);
blogRouter.get("/:id", getBlogById);

// Admin routes
blogRouter.post("/", fileUpload.single("coverImageUrl"), createBlog);
blogRouter.put("/:id", updateBlog);
blogRouter.delete("/:id", deleteBlog);

export default blogRouter;
