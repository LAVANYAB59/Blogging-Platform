
import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaBook } from "react-icons/fa";
import Swal from "sweetalert2";
import axiosInstance from "./axiosInstance"; 
import { Check } from "lucide-react";

const API = "/blogs";

const Writing = () => {
  const [step, setStep] = useState(0);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogImage, setBlogImage] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [readMode, setReadMode] = useState(null);

  useEffect(() => {
    axiosInstance.get(API)
      .then(res => setBlogs(res.data))
      .catch(err => console.error("Error loading blogs:", err));
  }, []);

  const resetForm = () => {
    setBlogTitle("");
    setBlogImage("");
    setBlogContent("");
    setEditIndex(null);
    setStep(0);
  };

  const handleProceed = () => {
    if (blogTitle.trim() === "") return;
    setStep(1);
  };

  const handleSave = async () => {
    const isEditing = editIndex !== null;
    const url = isEditing ? `${API}/${blogs[editIndex]._id}` : `${API}`;

    try {
      const response = await axiosInstance({
        method: isEditing ? "put" : "post",
        url,
        data: {
          title: blogTitle,
          content: blogContent,
          image: blogImage,
          published: false,
        },
      });

      Swal.fire({
        title: "Success",
        text: isEditing ? "Blog has been updated." : "Blog has been saved to the server.",
        icon: "success",
        confirmButtonText: "OK",
      });

      const updatedBlogs = await axiosInstance.get(API);
      setBlogs(updatedBlogs.data);
      resetForm();

    } catch (error) {
      console.error("Error saving blog:", error);
      Swal.fire({
        title: "Error",
        text: error.response?.data?.message || error.message,
        icon: "error",
      });
    }
  };

  const handleDelete = (index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to undo this action!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const id = blogs[index]._id;
        axiosInstance.delete(`${API}/${id}`)
          .then(() => {
            Swal.fire("Deleted!", "Your blog has been deleted.", "success");
            return axiosInstance.get(API);
          })
          .then(res => setBlogs(res.data));
      }
    });
  };

  const handleEdit = (index) => {
    const blog = blogs[index];
    setBlogTitle(blog.title);
    setBlogImage(blog.image);
    setBlogContent(blog.content);
    setEditIndex(index);
    setStep(1);
    Swal.fire("Editing", `You are now editing \"${blog.title}\"`, "info");
  };

  const handleRead = (index) => {
    const blog = blogs[index];
    Swal.fire({
      title: blog.title,
      text: blog.content,
      imageUrl: blog.image,
      imageAlt: "Blog Image",
      showCancelButton: true,
      cancelButtonText: "Close",
    });
  };

const handlePublish = async (id) => {
  try {
    // Call the publish endpoint on the blog itself
    await axiosInstance.post(`/blogs/${id}/publish`);

    Swal.fire("Published!", "The post is now visible.", "success");

    // Optionally refresh blogs list to update publish status
    const updatedBlogs = await axiosInstance.get(API);
    setBlogs(updatedBlogs.data);

  } catch (error) {
    console.error("Error publishing post:", error);
    Swal.fire("Error", error.response?.data?.error || "Could not publish the post.", "error");
  }
};

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBlogImage(URL.createObjectURL(file));
    }
  };

  const renderReadContent = () => {
    if (readMode !== null) {
      const blog = blogs[readMode];
      return (
        <div>
          <h1>{blog.title}</h1>
          {blog.image && <img src={blog.image} alt="" style={{ width: "100%", height: "auto", borderRadius: "5px" }} />}
          <p>{blog.content}</p>
          <button onClick={() => setReadMode(null)}>Back</button>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="write-blog-container" style={{ display: "flex", flexDirection: "row" }}>
      <div className="saved-blogs" style={{ width: "300px", padding: "20px", background: "#f4f4f4", height: "100vh", position: "fixed", top: 0, left: 0, display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2>Saved Blogs</h2>
        <div style={{ overflowY: "auto", flexGrow: 1 }}>
          {blogs.length > 0 ? blogs.map((blog, index) => (
            <div key={index} style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px", background: "#fff", marginBottom: "15px" }}>
              <h4>{blog.title}</h4>
              {blog.image && <img src={blog.image} alt="" style={{ width: "100%", height: "auto", borderRadius: "5px" }} />}
              {readMode === index ? null : (
                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => handleEdit(index)} style={{ marginRight: "10px", padding: "5px 10px" }}><FaEdit /></button>
                  <button onClick={() => handleDelete(index)} style={{ color: "red", padding: "5px 10px" }}><FaTrash /></button>
                  <button onClick={() => handleRead(index)} style={{ marginLeft: "10px", padding: "5px 10px" }}><FaBook /></button>
                 <button
 onClick={() => handlePublish(blog._id)}
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "transparent",
    border: "none",
    padding: "8px",
    cursor: "pointer",
    color: "green",
  }}
>
  <Check size={18} /> Publish
</button>

                </div>
              )}
            </div>
          )) : <p>No saved blogs yet.</p>}
        </div>
      </div>

      <div className="writing-section" style={{ marginLeft: "320px", flexGrow: 1, padding: "20px" }}>
        {readMode === null ? (
          step === 0 ? (
            <>
              <h1>Create Blog</h1>
              <div style={{ display: "flex", alignItems: "center" }}>
                <input type="text" placeholder="Title" value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} style={{ flexGrow: 1, padding: "8px", marginRight: "10px" }} />
                <input type="file" accept="image/*" onChange={handleImageChange} style={{ padding: "8px" }} />
              </div>
              <button onClick={handleProceed}>Proceed</button>
            </>
          ) : (
            <>
              <h1>{blogTitle}</h1>
              <textarea placeholder="Write your content here..." value={blogContent} onChange={(e) => setBlogContent(e.target.value)} style={{ width: "100%", height: "300px", padding: "10px", marginTop: "10px" }} />
              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                <button onClick={handleSave}>Save</button>
                <button onClick={resetForm} style={{ backgroundColor: "#f44336", color: "white" }}>Clear</button>
              </div>
            </>
          )
        ) : renderReadContent()}
      </div>
    </div>
  );
};

export default Writing;