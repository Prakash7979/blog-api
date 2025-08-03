import express from "express";
import {
  getComments,
  addComment,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router({ mergeParams: true });

router.route("/").get(getComments).post(protect, addComment);

router.route("/:id").put(protect, updateComment).delete(protect, deleteComment);

export default router;
