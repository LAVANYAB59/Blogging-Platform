const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// Get all published posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find({ published: true });
    res.status(200).json(posts);
  } catch (err) {
    console.error("GET /posts error:", err);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// Create post
router.post("/", async (req, res) => {
  try {
    const { title, content, image } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const newPost = await Post.create({ title, content, image ,published: true});
    res.status(201).json(newPost);
  } catch (err) {
    console.error("POST /posts error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete post
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.json({ message: "Post deleted" });
  } catch (err) {
    console.error("DELETE /posts/:id error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
// Publish post

router.post('/:id/publish', async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { published: true },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Error publishing post', error: err });
  }
});

router.post("/:id/comment", async (req, res) => {
  const { text } = req.body;
  const post= await Post.findById(req.params.id);
  post.comments.push({ text });
  await post.save();
  res.json(post);
});
router.delete("/:id/comment/:commentId", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments = post.comments.filter(
    (c) => c._id.toString() !== req.params.commentId
  );
  await post.save();
  res.json(post);
});
// Toggle like
router.post("/:id/like", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes += 1;
  await post.save();
  res.json(post);
});

module.exports = router;
