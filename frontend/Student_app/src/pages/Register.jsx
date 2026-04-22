import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post(
        "https://demo-mse2-fsd.onrender.com/api/register",
        form
      );
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.message ||
        "Registration failed"
      );
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Create Account</h2>

        <form onSubmit={handleSubmit}>
          <input className="input" name="name" placeholder="Full Name" onChange={handleChange} required />
          <input className="input" name="email" placeholder="Email" onChange={handleChange} required />
          <input className="input" type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <input className="input" name="course" placeholder="Course" onChange={handleChange} required />

          <button className="btn">Register</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <p className="link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;