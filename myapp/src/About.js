import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="about-page">
      <h1 style={{ margin: "20px" }}>About Us</h1>
      <p style={{ margin: "20px" }}>
        <br />
        Welcome to our blog platform! We believe that everyone has a story to
        tell, insights to share, and a voice that deserves to be heard. Our
        mission is to provide a space where writers and readers can connect,
        explore ideas, and inspire one another.
      </p>

      <h1>What We Offer is</h1>
      <p>
        <br />
        A seamless writing experience for bloggers..
      </p>
      <p>
        <br />
        An engaging reading environment for visitors..
      </p>
      <p>
        <br />
        A community-driven approach to sharing knowledge and creativity..!
      </p>

      <button style={{ margin: "20px" }} onClick={handleBackToHome}>
        Back to Home
      </button>
    </div>
  );
};

export default About;
