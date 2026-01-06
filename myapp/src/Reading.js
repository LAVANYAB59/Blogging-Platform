import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Reading = ({ blogs }) => {
  const navigate = useNavigate();
  const [comments, setComments] = useState({});
  const [likes, setLikes] = useState([]);
  const [liked, setLiked] = useState([]);

  useEffect(() => {
    setLikes(Array(blogs.length).fill(0));
    setLiked(Array(blogs.length).fill(false));
  }, [blogs]);

 const handleAddComment = async (index, comment) => {
  const blogId = blogs[index]._id; // Make sure blogs come from backend and include _id
  if (!comment.trim()) return;

  try {
    await fetch(`/api/blogs/${blogId}/comment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: comment }),
    });

    // Optional: re-fetch blogs or just update comments in local state
    setComments((prevComments) => ({
      ...prevComments,
      [index]: [...(prevComments[index] || []), comment],
    }));
  } catch (err) {
    console.error("Failed to post comment", err);
  }
};

  const handleDeleteComment = (blogIndex, commentIndex) => {
    setComments((prevComments) => {
      const newComments = { ...prevComments };
      newComments[blogIndex] = newComments[blogIndex].filter((_, i) => i !== commentIndex);
      return newComments;
    });
  };

  const handleToggleLike = (index) => {
    setLikes((prevLikes) => {
      const newLikes = [...prevLikes];
      newLikes[index] = liked[index] ? newLikes[index] - 1 : newLikes[index] + 1;
      return newLikes;
    });

    setLiked((prevLiked) => {
      const newLiked = [...prevLiked];
      newLiked[index] = !newLiked[index];
      return newLiked;
    });
  };

  const handleBackToMainMenu = () => {
    navigate("/");
  };

  return (
    <div className="read-blog-background">
      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div
            className="blog-card"
            key={index}
            style={{
              animationDelay: `${index * 0.1}s`,
              flexDirection: index % 2 === 0 ? "row" : "row-reverse",
            }}
          >
            <img src={blog.image} alt={blog.title} className="blog-image" />
            <div className="blog-content">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-text">{blog.content}</p>

              {/* Like & Comment Section */}
              <div className="comment-section">
                <h4 style={{ margin: "10px 0" }}>Comments:</h4>
                {comments[index]?.length > 0 ? (
                  comments[index].map((comment, i) => (
                    <div key={i} style={{ marginBottom: "5px" }}>
                      {comment}
                      <button
                        onClick={() => handleDeleteComment(index, i)}
                        style={{
                          marginLeft: "10px",
                          cursor: "pointer",
                          background: "palevioletred",
                          color: "black",
                          border: "none",
                          padding: "2px 5px",
                          borderRadius: "3px",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))
                ) : (
                  <p>No comments yet.</p>
                )}

                <input
                  type="text"
                  placeholder="Add a comment..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleAddComment(index, e.target.value);
                      e.target.value = "";
                    }
                  }}
                />

                <button
                  onClick={() => handleToggleLike(index)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: liked[index] ? "red" : "gray",
                    fontSize: "1.5rem",
                    marginTop: "10px",
                  }}
                >
                  <FaHeart />
                  <span style={{ marginLeft: "5px", fontSize: "1rem" }}>
                    {likes[index]}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={handleBackToMainMenu}
          style={{ marginTop: "40px", padding: "10px 20px", cursor: "pointer" }}
        >
          Back to Main Menu
        </button>
      </div>
    </div>
  );
};

export default Reading;
