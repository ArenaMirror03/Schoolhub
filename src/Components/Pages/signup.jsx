import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./signup.css";

// Images
import logo from "../../assets/logos/logo.main.png";
import seeIcon from "../../assets/icons/see.icon.png";
import bgImage from "../../assets/images/school_avatar.jpg";


const Signup = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // State for password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State for validation errors
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Full Name Validation
    if (!/^[a-zA-Z\s]+$/.test(fullName)) {
      newErrors.fullName = "not a valid name";
    }

    // Email Validation: simple check
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password Validation: Minimum 6 characters
    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Store user data in console
    const userData = {
      name: fullName,
      email: email,
      password: password
    };
    console.log('User Registration Data:', JSON.stringify(userData, null, 2));
    
    // Store in localStorage for signin validation
    localStorage.setItem('registeredUser', JSON.stringify(userData));

    // Form submission successful
    alert('Your account is created successfully');
    
    // Clear form
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    navigate('/signin');
  };

  return (
    <Container fluid className="signup-container">
      <Row className="signup-row">
        {/* LEFT SECTION */}
        <Col md={6} className="signup-left">
          {/* Logo */}
          <div className="signup-logo">
            <img src={logo} alt="SchoolHub Logo" />
            <h2>SchoolHub</h2>
          </div>

          <div className="signup-content">
            <h1 className="signup-title">
              If opportunity doesn't<br />knock, build a <span className="signup-title-accent">door</span>.
            </h1>

            <p className="signup-description">
              A designer knows he has achieved perfection not when<br />
              there is nothing left to add, but when there is nothing left<br />
              to take away.
            </p>

            {/* Signup Form */}
            <Form onSubmit={handleSubmit} className="signup-form">
              <Form.Group className="signup-form-group">
                <Form.Label className="signup-form-label">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="signup-form-input"
                  required
                />
                {errors.fullName && <div className="signup-error">{errors.fullName}</div>}
              </Form.Group>

              <Form.Group className="signup-form-group">
                <Form.Label className="signup-form-label">E-mail Address</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="signup-form-input"
                  required
                />
                {errors.email && <div className="signup-error">{errors.email}</div>}
              </Form.Group>

              <Form.Group className="signup-form-group position-relative">
                <Form.Label className="signup-form-label">Password</Form.Label>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="signup-form-input signup-password-input"
                  required
                />
                <img
                  src={seeIcon}
                  alt="Show Password"
                  className="signup-password-icon"
                  onClick={() => setShowPassword(!showPassword)}
                />
                {errors.password && <div className="signup-error">{errors.password}</div>}
              </Form.Group>

              <Form.Group className="signup-form-group position-relative">
                <Form.Label className="signup-form-label">Confirm Password</Form.Label>
                <Form.Control
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="signup-form-input signup-password-input"
                  required
                />
                <img
                  src={seeIcon}
                  alt="Show Confirm Password"
                  className="signup-password-icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
                {errors.confirmPassword && <div className="signup-error">{errors.confirmPassword}</div>}
              </Form.Group>

              <Form.Group className="signup-checkbox-group">
                <Form.Check
                  type="checkbox"
                  className="signup-checkbox"
                  label={
                    <span className="signup-checkbox-label">
                      I agree to all the Term of <span className="signup-checkbox-accent">conditions</span> & <span className="signup-checkbox-accent">Privacy Policy</span>
                    </span>
                  }
                  required
                />
              </Form.Group>

              <Button type="submit" className="signup-button">
                Create Account
              </Button>

              <p className="signup-link-text">
                Already have an account? <span onClick={() => navigate('/signin')} className="signup-link">Log In</span>
              </p>
            </Form>
          </div>
        </Col>

        {/* RIGHT SECTION */}
        <Col md={6} className="d-none d-md-flex signup-right">
          <div className="signup-right-content">
            <div className="signup-image-container">
              <img src={bgImage} alt="School Avatar" className="signup-right-image" />
            </div>

            <h1 className="signup-right-title">
              Where <span className="signup-right-accent">remote</span> teams<br />   get work done
            </h1>
            <p className="signup-right-description">
              The online collaborative whiteboard platform to bring teams<br />
              together, anytime, anywhere.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Signup;