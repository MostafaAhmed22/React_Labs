import React, { useState } from "react";

function RegisterComponent() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

// hide and show passwrd
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const [errors, setErrors] = useState({});

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    let tempErrors = {};
    let isValid = true;

    // Email Check
    if (!formData.email) {
      tempErrors.email = "Email address is required.";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email format.";
      isValid = false;
    }

    // Name Check
    if (!formData.name.trim()) {
      tempErrors.name = "Name is required.";
      isValid = false;
    }

    // Username Check
    if (!formData.username.trim()) {
      tempErrors.username = "Username is required.";
      isValid = false;
    } else if (formData.username.includes(" ")) {
      tempErrors.username = "Username cannot contain spaces.";
      isValid = false;
    }

    // Password Validation 
    if (!formData.password) {
      tempErrors.password = "Password is required.";
      isValid = false;
    } else if (!passwordRegex.test(formData.password)) {
      tempErrors.password =
        "Password must be at least 8 characters, include uppercase, lowercase, a digit, and a special character (e.g., P@ssword1234).";
      isValid = false;
    }

    // Confirm Password 
    if (!formData.confirmPassword) {
      tempErrors.confirmPassword = "Please confirm your password.";
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match.";
      isValid = false;
    }

    setErrors(tempErrors);

  };

  return (
    <div className="container d-flex justify-content-center align-items-center py-5 min-vh-100">
      <div
        className="card p-4 shadow-sm rounded-0 bg-white text-dark"
        style={{ width: "480px" }}
      >
        <h3 className="text-center mb-4 text-uppercase fw-bold tracking-wider">
          Register
        </h3>

        <form onSubmit={handleRegister} noValidate>
          <div className="mb-3">
            <label className="form-label small fw-semibold"> Name</label>
            <input
              type="text"
              name="name"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold">Username</label>
            <input
              type="text"
              name="username"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.username ? "is-invalid" : ""}`}
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && (
              <div className="invalid-feedback">{errors.username}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.password ? "is-invalid" : ""}`}
              value={formData.password}
              onChange={handleChange}
            />
            <button
              type="button"
              className="btn btn-outline-secondary rounded-0 text-dark border-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label small fw-semibold">
              Confirm Password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.confirmPassword ? "is-invalid" : ""}`}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <button
              type="button"
              className="btn btn-outline-secondary rounded-0 text-dark border-secondary"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
            {errors.confirmPassword && (
              <div className="invalid-feedback">{errors.confirmPassword}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-outline-dark w-100 rounded-0 py-2 fw-medium text-uppercase"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterComponent;
