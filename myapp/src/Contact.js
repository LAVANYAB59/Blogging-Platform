import React from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/"); 
  };

  return (
    <div className="contact-page">
      <h2 style={{margin:"20px"}}>Contact Us</h2>
      <p style={{margin:"20px"}}>Email: lavanyaboopathi21@gmail.com</p>
      <p style={{margin:"20px"}}>Phone: +91 98765 43210</p>
      <p style={{margin:"20px"}}>Website:www.blog.blogger.com</p>
      <button style={{margin:"20px"}} onClick={handleBackToHome}>Back to Home</button>
    </div>
  );
};

export default Contact;
