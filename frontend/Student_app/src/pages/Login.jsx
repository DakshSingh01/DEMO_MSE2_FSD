import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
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
      const res = await axios.post(
        "https://demo-mse2-fsd.onrender.com/api/login",
        form
      );

      localStorage.setItem("token", res.data.token);
      alert("Login Successful");

      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          <input className="input" name="email" placeholder="Email" onChange={handleChange} required />
          <input className="input" type="password" name="password" placeholder="Password" onChange={handleChange} required />

          <button className="btn">Login</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <p className="link" onClick={() => navigate("/")}>
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
}

export default Login;