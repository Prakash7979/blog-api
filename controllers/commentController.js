import Comment from "../models/Comment.js";
import Blog from "../models/Blog.js";
import asyncHandler from "express-async-handler";
import ErrorResponse from "../utils/errorResponse.js";

// @desc    Get comments for a blog
// @route   GET /api/blogs/:blogId/comments
// @access  Public
export const getComments = asyncHandler(async (req, res, next) => {
  if (req.params.blogId) {
    const comments = await Comment.find({ blog: req.params.blogId }).populate({
      path: "user",
      select: "name",
    });

    return res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } else {
    res.status(200).json(res.advancedResults);
  }
});

// @desc    Add comment
// @route   POST /api/blogs/:blogId/comments
// @access  Private
export const addComment = asyncHandler(async (req, res, next) => {
  req.body.blog = req.params.blogId;
  req.body.user = req.user.id;

  const blog = await Blog.findById(req.params.blogId);

  if (!blog) {
    return next(
      new ErrorResponse(`No blog with the id of ${req.params.blogId}`, 404)
    );
  }

  const comment = await Comment.create(req.body);

  res.status(201).json({
    success: true,
    data: comment,
  });
});

// @desc    Update comment
// @route   PUT /api/comments/:id
// @access  Private
export const updateComment = asyncHandler(async (req, res, next) => {
  let comment = await Comment.findById(req.params.id);

  if (!comment) {
    return next(
      new ErrorResponse(`No comment with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure comment belongs to user or user is admin
  if (comment.user.toString() !== req.user.id && req.user.role !== "admin") {
    return next(
      new ErrorResponse(
        `Not authorized to update comment ${req.params.id}`,
        401
      )
    );
  }

  comment = await Comment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: comment,
  });
});

// @desc    Delete comment
// @route   DELETE /api/comments/:id
// @access  Private
export const deleteComment = asyncHandler(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    return next(
      new ErrorResponse(`No comment with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure comment belongs to user or user is admin
  if (comment.user.toString() !== req.user.id && req.user.role !== "admin") {
    return next(
      new ErrorResponse(
        `Not authorized to delete comment ${req.params.id}`,
        401
      )
    );
  }

  await comment.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});
