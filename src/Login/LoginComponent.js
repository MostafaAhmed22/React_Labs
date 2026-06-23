import React, { useState } from "react";

function LoginComponent() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // show pass States
  const [showPassword, setShowPassword] = useState(false);

  //  Validation Error State
  const [errors, setErrors] = useState({ email: "", password: "" });

  // Email validation regex 
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleLogin = (e) => {
    e.preventDefault(); 

    let currentErrors = { email: "", password: "" };
    let isValid = true;

    // Email validation check
    if (!email) {
      currentErrors.email = "Email address is required.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      currentErrors.email = "Please enter a valid email format (exdsssaf@example.com).";
      isValid = false;
    }

    // Password validation check
    if (!password) {
      currentErrors.password = "Password is required.";
      isValid = false;
    } else if (password.length < 8) {
      currentErrors.password = "Password must be at least 8 characters long.";
      isValid = false;
    }

    // Update error state
    setErrors(currentErrors);


  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-sm rounded-0 bg-white text-dark" style={{ width: "400px" }}>
        <h3 className="text-center mb-4 text-uppercase fw-bold tracking-wider">Login</h3>
        
        <form onSubmit={handleLogin} noValidate>
          
          <div className="mb-3">
            <label className="form-label small fw-semibold">Email </label>
            <input
              type="email"
              className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.email ? "is-invalid" : ""}`}
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label small fw-semibold">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className={`form-control rounded-0 bg-transparent text-dark border-secondary ${errors.password ? "is-invalid" : ""}`}
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-outline-secondary rounded-0 text-dark border-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
              {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
            </div>
          </div>

          <button type="submit" className="btn btn-outline-dark w-100 rounded-0 py-2 fw-medium text-uppercase">
            Sign In
          </button>
          
        </form>
      </div>
    </div>
  );
}

export default LoginComponent;