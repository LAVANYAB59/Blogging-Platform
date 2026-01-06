// routes/blogs.js
const express = require("express");
const router = express.Router();
const Blog = require("../models/blog");

// Get all blogs
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

// Create new blog
router.post("/", async (req, res) => {
  const { title, content, image } = req.body;
  const newBlog = new Blog({ title, content, image });
  await newBlog.save();
  res.status(201).json(newBlog);
});
//Add a comment
router.post("/:id/comment", async (req, res) => {
  const { text } = req.body;
  const blog = await Blog.findById(req.params.id);
  blog.comments.push({ text });
  await blog.save();
  res.json(blog);
});
// Update blog
router.put("/:id", async (req, res) => {
  const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete blog
router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
});

// Delete a comment
router.delete("/:id/comment/:commentId", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  blog.comments = blog.comments.filter(
    (c) => c._id.toString() !== req.params.commentId
  );
  await blog.save();
  res.json(blog);
});

// Toggle like
router.post("/:id/like", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  blog.likes += 1;
  await blog.save();
  res.json(blog);
});

// Publish blog
const Post = require("../models/Post");

router.post("/:id/publish", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }

    // Check if it's already published
    const existingPost = await Post.findOne({ title: blog.title });
    if (existingPost) {
      return res.status(400).json({ error: "Post already published" });
    }

    // Copy to Post model
    const post = new Post({
      title: blog.title,
      content: blog.content,
      image: blog.image,
      published: true,
    });

    await post.save();

    // Optional: update Blog to mark as published (for tracking)
    blog.published = true;
    await blog.save();

    res.status(201).json({ message: "Post published successfully", post });
  } catch (err) {
    console.error("Publish blog error:", err);
    res.status(500).json({ error: "Error publishing blog" });
  }
});


module.exports = router;
