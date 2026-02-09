import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./signin.css";

// Images
import logo from "../../assets/logos/logo.main.png";
import seeIcon from "../../assets/icons/see.icon.png";
import bgImage from "../../assets/images/school_avatar.jpg";

const Signin = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Name validation
    if (!/^[a-zA-Z\s]+$/.test(fullName)) {
      newErrors.fullName = "not a valid name";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email must not be blank.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password validation
    if (!password.trim()) {
      newErrors.password = "Password must not be blank.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Check against stored registration data
    const storedUser = localStorage.getItem('registeredUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      if (userData.email === email && userData.password === password) {
        alert("Logged in successfully");
        setFullName("");
        setEmail("");
        setPassword("");
        setErrors({});
        navigate('/dashboard');
        return;
      }
    }
    
    alert("Invalid email or password");
  };

  return (
    <Container fluid className="auth-container">
      <Row className="auth-row">
        {/* LEFT SECTION */}
        <Col md={6} className="auth-left">
          {/* Logo */}
          <div className="auth-logo">
            <img src={logo} alt="SchoolHub Logo" />
            <h2>SchoolHub</h2>
          </div>

          <div className="auth-content">
            <h1 className="auth-title">
              Logout the past, Login<br />to the <span className="auth-title-accent">new</span>!
            </h1>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="auth-form-label">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="auth-form-input"
                />
                {errors.fullName && <div className="auth-error">{errors.fullName}</div>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="auth-form-label">E-mail Address</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-form-input"
                />
                {errors.email && <div className="auth-error">{errors.email}</div>}
              </Form.Group>

              <Form.Group className="mb-3 position-relative">
                <div className="d-flex justify-content-between align-items-center">
                  <Form.Label className="auth-form-label">Password</Form.Label>
                  <span className="auth-forgot-link">Forgot Password</span>
                </div>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-form-input auth-password-input"
                />
                <img
                  src={seeIcon}
                  alt="Show Password"
                  className="auth-password-icon"
                  onClick={() => setShowPassword(!showPassword)}
                />
                {errors.password && <div className="auth-error">{errors.password}</div>}
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Check
                  type="checkbox"
                  label="Remember my password"
                  className="auth-checkbox"
                />
              </Form.Group>

              <Button type="submit" className="auth-button">
                Login
              </Button>

              <p className="auth-link-text">
                Don't have an account? <span onClick={() => navigate('/')} className="auth-link">Sign Up</span>
              </p>
            </Form>
          </div>
        </Col>

        {/* RIGHT SECTION */}
        <Col md={6} className="d-none d-md-flex flex-column align-items-center justify-content-center auth-right">
          <div className="auth-right-content">
            <div>
              <img src={bgImage} alt="School Avatar" className="auth-right-image" />
            </div>

            <h1 className="auth-right-title">
              Where <span className="signup-right-accent">remote </span> teams<br />get work done
            </h1>
            <p className="auth-right-description">
              The online collaborative whiteboard platform to bring teams<br />
              together, anytime, anywhere.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Signin;