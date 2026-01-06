import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';  // Import SweetAlert2

export default function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const LoginSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (username === "Vennish" && password === "bhuvana@123") {
      // Save a token to localStorage (dummy token for now)
      const token = "dummy-jwt-token"; 
      localStorage.setItem('token', token);

      setSuccess(`Login successful! Welcome to the Blog, ${username}.`);

      // SweetAlert for login success
      Swal.fire({
        title: 'Login successful!',
        text: `Welcome to the Blog, ${username}.`,
        icon: 'success',
        confirmButtonText: 'OK',
      }).then((result) => {
        if (result.isConfirmed) {
          setIsLoggedIn(true);
          navigate("/blogs/writing");
        }
      });
    } else {
      setError("Invalid username or password.");

      // SweetAlert for login error
      Swal.fire({
        title: 'Error!',
        text: 'Invalid username or password.',
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    }
  };

  const handleBack = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to go back to the home page?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, go back!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/");
      }
    });
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2 className="form-title">Blogging Platform</h2>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}
        <form onSubmit={LoginSubmit} className="form-fields">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
          />
          <div className="pswd-btn">
            <i className="fas fa-lock"></i> {/* Font Awesome lock icon */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field password-field"
            />
          </div>
          <div className="nav-btn">
            <button type="submit" className="submit-btn">Login</button>
            <button type="button" onClick={handleBack} className="back-button">Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}
