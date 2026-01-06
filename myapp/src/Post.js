import React, { useEffect, useState, useRef } from "react";
import { MoreVertical, Trash, RefreshCcw } from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaHeart } from "react-icons/fa";

const Post = () => {
  const [publishedPosts, setPublishedPosts] = useState([]);
  const [menuIndex, setMenuIndex] = useState(null);
  const [likes, setLikes] = useState({});
  const [liked, setLiked] = useState({});
  const [comments, setComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

const fetchPosts = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/posts");
    setPublishedPosts(res.data);

    const initLikes = {};
    const initLiked = {};
    const initComments = {};
    const initInputs = {};

    res.data.forEach(post => {
      initLikes[post._id] = post.likes || 0;           // from backend
      initLiked[post._id] = false;                     // assume not liked yet
      initComments[post._id] = post.comments || [];    // from backend
      initInputs[post._id] = "";
    });

    setLikes(initLikes);
    setLiked(initLiked);
    setComments(initComments);
    setCommentInputs(initInputs);
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
};


  const toggleMenu = (index) => {
    setMenuIndex(menuIndex === index ? null : index);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This post will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        Swal.fire("Deleted!", "Your post has been deleted.", "success");
        fetchPosts();
      } catch (error) {
        console.error("Error deleting post:", error);
        Swal.fire("Error", "Could not delete the post.", "error");
      }
    }
  };

  const handleReshare = async (post) => {
    const confirm = await Swal.fire({
      title: "Repost this?",
      text: "It will be added again.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, repost!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        const { title, content, image } = post;
        await axios.post("http://localhost:5000/api/posts", {
          title,
          content,
          image,
          published: true,
        });
        Swal.fire("Reposted!", "Post added again.", "success");
        fetchPosts();
      } catch (error) {
        console.error("Error reposting:", error);
        Swal.fire("Error", "Could not repost the post.", "error");
      }
    }
  };

  const handleToggleLike = async (postId) => {
  if (liked[postId]) return; // prevent multiple likes

  try {
    await axios.post(`http://localhost:5000/api/posts/${postId}/like`);
    setLikes((prev) => ({ ...prev, [postId]: prev[postId] + 1 }));
    setLiked((prev) => ({ ...prev, [postId]: true }));
  } catch (err) {
    console.error("Error liking post:", err);
  }
};


  const handleCommentInputChange = (postId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

const handleAddComment = async (postId) => {
  const comment = commentInputs[postId].trim();
  if (!comment) return;

  try {
    const res = await axios.post(`http://localhost:5000/api/posts/${postId}/comment`, {
      text: comment,
    });

    setComments((prev) => ({
      ...prev,
      [postId]: res.data.comments, // replace with updated comments array
    }));

    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  } catch (err) {
    console.error("Error adding comment:", err);
  }
};


  const handleKeyDown = (e, postId) => {
    if (e.key === "Enter") {
      handleAddComment(postId);
    }
  };

const handleDeleteComment = async (postId, commentId) => {
  try {
    const res = await axios.delete(
      `http://localhost:5000/api/posts/${postId}/comment/${commentId}`
    );

    setComments((prev) => ({
      ...prev,
      [postId]: res.data.comments, // backend should return updated comments
    }));
  } catch (err) {
    console.error("Error deleting comment:", err);
  }
};

  const dropdownRef = useRef(null);

useEffect(() => {
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setMenuIndex(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  return (
    <div style={{ padding: "20px" }}>
      <h1>Post Platform</h1>

      {publishedPosts.length === 0 ? (
        <p>No posts are available.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {publishedPosts.map((post, index) => (
            <div
              key={post._id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "16px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                position: "relative",
              }}
            >
              <h3>{post.title}</h3>
              {post.image && (
                <img
                  src={post.image}
                  alt="Post"
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                  }}
                />
              )}
              <p>{post.content}</p>

              {/* Like + Comment Section */}
              <div style={{ marginTop: "16px" }}>
                <h4>Comments:</h4>
              {comments[post._id]?.length > 0 ? (
  comments[post._id].map((commentObj) => (
    <div key={commentObj._id} style={{ marginBottom: "5px" }}>
      {commentObj.text}
      <button
        onClick={() => handleDeleteComment(post._id, commentObj._id)}
        style={{
          marginLeft: "10px",
          background: "#f88",
          border: "none",
          borderRadius: "3px",
          padding: "2px 5px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  ))
) : (
  <p>No comments yet.</p>
)}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "8px",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentInputs[post._id] || ""}
                    onChange={(e) =>
                      handleCommentInputChange(post._id, e.target.value)
                    }
                    onKeyDown={(e) => handleKeyDown(e, post._id)}
                    style={{
                      flex: 1,
                      padding: "6px 10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <button
                    onClick={() => handleToggleLike(post._id)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: liked[post._id] ? "red" : "#888",
                      fontSize: "1.5rem",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <FaHeart />
                    <span style={{ fontSize: "1rem", marginLeft: "6px" }}>
                      {likes[post._id]}
                    </span>
                  </button>
                </div>
              </div>
<div style={{ position: "absolute", top: "12px", right: "12px" }}>
  <button
    onClick={() => toggleMenu(index)}
    style={{
      background: "transparent",
      border: "none",
      cursor: "pointer",
      color: "#444",
      padding: "4px",
    }}
  >
    <MoreVertical size={20} />
  </button>

  {menuIndex === index && (
    <div
      ref={dropdownRef}
      style={{
        position: "absolute",
        top: "28px",
        right: "0",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
        zIndex: 1000,
        width: "150px",
        fontSize: "14px",
        transition: "opacity 0.2s ease, transform 0.2s ease",
        opacity: 1,
        transform: "scale(1)",
      }}
    >
      <button
        onClick={() => handleDelete(post._id)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "transparent",
          border: "none",
          padding: "10px 14px",
          cursor: "pointer",
          color: "#e74c3c",
          width: "100%",
        }}
      >
        <Trash size={16} /> Delete
      </button>
      <button
        onClick={() => handleReshare(post)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "transparent",
          border: "none",
          padding: "10px 14px",
          cursor: "pointer",
          color: "#3498db",
          width: "100%",
        }}
      >
        <RefreshCcw size={16} /> Repost
      </button>
    </div>
  )}
</div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Post;
