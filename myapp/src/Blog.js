import React, { useState ,useEffect} from "react"; 
import { Routes, Route, useNavigate } from "react-router-dom"; 
import Writing from "./Writing";
import Reading from "./Reading";
import Post from "./Post";  // Importing the Post component

const Blog = ({ isLoggedIn }) => {
  const [editIndex, setEditIndex] = useState(null);
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

    useEffect(() => {
    fetch("/api/read")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Failed to fetch blogs:", err));
  }, []);

  return (
    <div className="blog-container">
      <div className="main-actions">
        <button className="write-blog" onClick={() => {
          if (!isLoggedIn) {
            alert("Please login to enter the page.");
            navigate('/login');
          } else {
            navigate("/blogs/writing");
          }
        }}>Write Blog</button>
        <button className="read-blog" onClick={() => navigate("/blogs/read")}>Read Blogs</button>
        <button className="create-post" onClick={() => navigate("/blogs/post")}>Create Post</button>  {/* New Button */}
      </div>

      <Routes>
        <Route 
          path="writing" 
          element={
            <Writing 
              blogs={blogs} 
              setBlogs={setBlogs} 
              editIndex={editIndex} 
              setEditIndex={setEditIndex} 
            />
          } 
        />
        <Route path="read" element={<Reading blogs={blogs} />} />
        <Route path="post" element={<Post />} /> {/* Added Post Route */}
      </Routes>
    </div>
  );
};

export default Blog;
