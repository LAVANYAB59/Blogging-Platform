import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Overview = ({ isLoggedIn, setIsLoggedIn, handleLoginLogout, blogs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option) => {
    if (option === "writing") {
      if (!isLoggedIn) {
        alert("You need to log in first.");
        navigate("/login");
      } else {
        navigate("/blogs/writing");
      }
    } else if (option === "reading") {
      navigate("/blogs/read");
    } else if (option === "login" && isLoggedIn) {
      alert("You are already logged in.");
    } else {
      navigate(`/${option}`);
    }
    setIsOpen(false);
  };

  return (
    <div className="overview">
      <div className="home-container">
        <h1 className="home-title">Publish your passions, your way</h1>
        <p className="home-subtitle">Create a unique and beautiful blog easily.</p>
      </div>

      <div className="dropdown-container">
        <button className="dropdown-button" onClick={toggleDropdown}>
          Explore the Blog
        </button>
        {isOpen && (
          <div className="dropdown-menu" >
            <div className="dropdown-item" onClick={() => handleOptionClick("writing")}>
              ➜ Write Blog
            </div>
            <div className="dropdown-item" onClick={() => handleOptionClick("reading")}>
              ➜ Read Blog
            </div>
            <div className="dropdown-item" onClick={() => handleOptionClick("about")}>
              ➜ About
            </div>
            <div className="dropdown-item" onClick={() => handleOptionClick("contact")}>
              ➜ Contact
            </div>
            {!isLoggedIn ? (
              <div className="dropdown-item" onClick={() => handleOptionClick("login")}>
                ➜ Login
              </div>
            ) : (
              <div className="dropdown-item" onClick={handleLoginLogout}>
                ➜ Logout
              </div>
            )}
          </div>
        )}
      </div>

      {/* Animated Images Section Below the Content */}
      <div className="animated-images-container">
        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/736x/3e/fe/26/3efe26f459ce47a94da3f17c3b2a1c62.jpg"
              alt="Blog Writing"
              className="animated-img"
            />
          </div>
          <hr />
          <div className="content-container">
            <h2><b>Choose the perfect design</b></h2>
            <p>Create a beautiful blog that fits your style. Choose from a selection of easy-to-use templates – all with flexible layouts and hundreds of background images – or design something new.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/474x/0b/18/78/0b18782e02c8f13a41ffabd3c6a194da.jpg"
              alt="Reading Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Get a domain</b></h2>
            <p>Give your blog the perfect home. Get a blogspot.com domain or buy a custom domain with just a few clicks.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/474x/ee/8d/91/ee8d917c7657c86de9a698ca956b5571.jpg"
              alt="Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Earn money</b></h2>
            <p>Get paid for your hard work. Google AdSense can automatically display relevant targeted ads on your blog so that you can earn income by posting about your passion.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/736x/29/32/97/2932976634b26ea751db046d3759a31c.jpg"
              alt="Reading Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Know your audience</b></h2>
            <p>Find out which posts are a hit with Blogger’s built-in analytics. You’ll see where your audience is coming from and what they’re interested in. You can even connect your blog directly to Google Analytics for a more detailed look.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/474x/fd/d0/0a/fdd00a13160452b80ef556e770747b78.jpg"
              alt="Reading Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Hang onto your memories</b></h2>
            <p>Save the moments that matter. Blogger lets you safely store thousands of posts, photos, and more with Google.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/736x/de/f3/13/def31390f47232db93c3980b4ae6855d.jpg"
              alt="Reading Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Join millions of others</b></h2>
            <p>Whether sharing your expertise, breaking news, or whatever’s on your mind, you’re in good company on Blogger. Sign up to discover why millions of people have published their passions here.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/474x/28/c2/58/28c258ad03021dd8d1b08e77855b723c.jpg"
              alt="Sharing Blog"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Share your Blogs</b></h2>
            <p>Share your blogs with friends and social media platforms.</p>
          </div>
        </div>

        {/* New Content Section */}
        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/474x/99/a8/5f/99a85f2389c99702a168a75d1320340d.jpg"
              alt="Collaborating with Others"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Collaborate with Others</b></h2>
            <p>Invite friends, colleagues, or other bloggers to collaborate with you on your blog. Share content, insights, and grow your audience together.</p>
          </div>
        </div>

        <div className="image-content">
          <div className="image-container">
            <img
              src="https://i.pinimg.com/736x/90/56/38/905638fb7f9b9f5c8386fbb8385eeac7.jpg"
              alt="Stay Updated"
              className="animated-img"
            />
          </div>
          <div className="content-container">
            <h2><b>Stay connected</b></h2>
            <p>Get notifications about new blog posts, comments, and even tips on improving your blog. Stay on top of trends and keep your blog fresh.</p>
          </div>
        </div>

        <div className="cta-section">
          <h2><b>Start Blogging Today!</b></h2>
          <p>Ready to share your ideas with the world? Sign up now and get started with creating your blog. The possibilities are endless!</p>
          <button onClick={() => navigate("/signup")} className="cta-button">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Overview;
