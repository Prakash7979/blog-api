import express from "express";
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import { protect } from "../middleware/auth.js";
import { advancedResults } from "../middleware/advancedResults.js";
import Blog from "../models/Blog.js";

const router = express.Router();

router
  .route("/")
  .get(
    advancedResults(Blog, {
      path: "author",
      select: "name",
    }),
    getBlogs
  )
  .post(protect, createBlog);

router
  .route("/:id")
  .get(getBlog)
  .put(protect, updateBlog)
  .delete(protect, deleteBlog);

export default router;
