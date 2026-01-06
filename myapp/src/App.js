import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Overview from './OverView';
import About from './About';
import Contact from './Contact';
import Login from './Login';
import Blog from './Blog';
import Post from './Post'; // Import Post.js component
import Swal from 'sweetalert2';
import './styles.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [blogs, setBlogs] = useState([
    { id: 1, title: "First Post", content: "This is the content of the first post." },
    { id: 2, title: "Second Post", content: "This is the content of the second post." },
    // Add more posts here
  ]);

  return (
    <Router>
      <Main isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} blogs={blogs} setBlogs={setBlogs} />
    </Router>
  );
};

const Main = ({ isLoggedIn, setIsLoggedIn, blogs, setBlogs }) => {
  const navigate = useNavigate();

  const handleLoginLogout = () => {
    if (isLoggedIn) {
      Swal.fire({
        title: 'Are you sure?',
        text: 'You want to logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Logout',
        cancelButtonText: 'Stay Logged In',
      }).then((result) => {
        if (result.isConfirmed) {
          setIsLoggedIn(false);
          navigate("/");
          Swal.fire({
            title: 'Logged Out',
            text: 'You have been logged out successfully.',
            icon: 'success',
            confirmButtonText: 'OK'
          });
        }
      });
    } else {
      Swal.fire({
        title: 'Redirecting to Login',
        text: 'Please log in to continue.',
        icon: 'info',
        confirmButtonText: 'OK'
      }).then(() => navigate("/login"));
    }
  };

  return (
    <div style={{ backgroundImage: "url('https://i.pinimg.com/736x/dc/dc/c0/dcdcc01f9757e67ab7299bfddad97789.jpg')", backgroundRepeat: "no-repeat", backgroundPosition: 'center', height: '100%', backgroundSize: "cover", width: '100%' }}>
      <div className="nav">
        <div style={{ marginRight: "auto", display: "flex", alignItems: "center" }}>
          <motion.img
            src="https://i.pinimg.com/474x/a7/b4/c0/a7b4c02d92017b7da4176b04981b452b.jpg"
            style={{ height: "80px", marginLeft: "0px", display: "block" }}
            alt="Logo"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <h1 style={{ marginLeft: "10px", fontSize: "2rem", fontFamily: "magneto", color: "#333" }}>FOX</h1>
        </div>
        <div style={{ display: "flex", gap: "10px", marginLeft: "auto" }}>
          <button className="home-button" onClick={() => navigate("/")}>Home</button>
          <button className="blog-button" onClick={() => navigate("/blogs")}>Blog</button>
          <button className="login-button" onClick={handleLoginLogout}>
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Overview isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} blogs={blogs} handleLoginLogout={handleLoginLogout} />} />
          <Route path="/blogs/*" element={<Blog blogs={blogs} setBlogs={setBlogs} isLoggedIn={isLoggedIn} />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/post/:postId" element={<Post blogs={blogs} />} /> {/* Route to view individual post */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>Help</h3>
            <ul>
              <li>Help Center</li>
              <li>Help Forum</li>
              <li>Video Tutorials</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Community</h3>
            <ul>
              <li>Blogger Buzz</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Developers</h3>
            <ul>
              <li>Blogger API</li>
              <li>Developer Forum</li>
            </ul>
          </div>
          <div className="footer-section terms">
            <h3>Legal</h3>
            <ul>
              <li>Terms of Service</li>
              <li>Privacy</li>
              <li>Content Policy</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App; 