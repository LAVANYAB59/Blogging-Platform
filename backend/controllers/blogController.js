const Blog = require("../models/blog");

// Get all blogs
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username")
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
};

// Create a new blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Unauthorized: No user info found" });
    }

    const blog = new Blog({
      title,
      content,
      author: req.user.id,
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: "Failed to create blog" });
  }
};

// Get blog by ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "username");
    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve blog" });
  }
};
exports.handlePublish = async (id) => {
  try {
    await axiosInstance.post(`/blogs/${id}/publish`);
    Swal.fire("Published!", "The post is now visible.", "success");

    const updatedBlogs = await axiosInstance.get("/blogs");
    setBlogs(updatedBlogs.data);
  } catch (error) {
    console.error("Error publishing post:", error.response || error);
    Swal.fire("Error", error.response?.data?.error || "Could not publish the post.", "error");
  }
};

