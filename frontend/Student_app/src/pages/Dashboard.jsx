import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [student, setStudent] = useState(null);
  const [course, setCourse] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://demo-mse2-fsd.onrender.com/api/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setStudent(res.data);
    } catch {
      navigate("/login");
    }
  };

  const updateCourse = async () => {
    await axios.put(
      "https://demo-mse2-fsd.onrender.com/api/update-course",
      { course },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Course Updated");
    fetchData();
  };

  const updatePassword = async () => {
    await axios.put(
      "https://demo-mse2-fsd.onrender.com/api/update-password",
      { oldPassword, newPassword },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Password Updated");
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="card dashboard">
        <h2 className="title">Dashboard</h2>

        {student && (
          <>
            <div className="box">👤 {student.name}</div>
            <div className="box">📧 {student.email}</div>
            <div className="box">🎓 {student.course}</div>
          </>
        )}

        <h3>Update Course</h3>
        <input className="input" placeholder="New Course" onChange={(e) => setCourse(e.target.value)} />
        <button className="btn" onClick={updateCourse}>Update</button>

        <h3>Change Password</h3>
        <input className="input" type="password" placeholder="Old Password" onChange={(e) => setOldPassword(e.target.value)} />
        <input className="input" type="password" placeholder="New Password" onChange={(e) => setNewPassword(e.target.value)} />
        <button className="btn" onClick={updatePassword}>Change</button>

        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;