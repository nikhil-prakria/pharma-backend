import { Router } from "express";
import { createBlog, getAllBlogs, getBlogById } from "../controllers/blog.controller";
import fileUpload from "../middlewares/multer.middleware";

const blogRouter = Router();

blogRouter.post("/", fileUpload.single("coverImageUrl"), createBlog);
blogRouter.get("/", getAllBlogs);
blogRouter.get("/:id", getBlogById);

export default blogRouter;
