import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    agree: false,
  });

  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setMessage({ type: "error", text: "All fields are required" });
      return;
    }

    if (!form.agree) {
      setMessage({ type: "error", text: "Please accept terms & conditions" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find((u) => u.email === form.email);

    if (userExists) {
      setMessage({ type: "error", text: "User already exists. Please login." });
      return;
    }

    const newUser = {
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage({ type: "success", text: "Registration successful! Redirecting..." });

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <div className="brand">
          <span className="brand-icon">🚀</span>
          <h1>LearnPath</h1>
        </div>

        <h2>Start Your Learning Journey</h2>
        <p>
          Build skills, track progress, and achieve your career goals with LearnPath.
        </p>
      </div>

      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>
          <p>Join LearnPath today</p>

          {message && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className="input-box">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <select
              name="role"
              className="role-select"
              value={form.role}
              onChange={handleChange}
            >
              <option value="user">Student</option>
              <option value="admin">Admin</option>
            </select>

            <label className="checkbox">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
              />
              I agree to terms & conditions
            </label>

            <button type="submit" className="register-btn">
              Create Account
            </button>
          </form>

          <div className="login-link">
            Already have an account?
            <a href="/login">Login</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;