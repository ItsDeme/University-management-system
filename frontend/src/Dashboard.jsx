import { useEffect, useState } from "react";
import API from "./api";

export default function Dashboard({ token, user }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await API.get("/courses");
    setCourses(res.data);
  };

  const enroll = async (id) => {
    try {
      await API.post(
        `/enrollments/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Enrolled!");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome, {user.name}</h2>
        <p>Role: {user.role}</p>
      </div>

      <h3>Courses</h3>

      {courses.map((c) => (
        <div className="card" key={c._id}>
          <h3>{c.courseName}</h3>
          <p>{c.description}</p>
          <span className="badge">{c.courseCode}</span>

          {user.role === "student" && (
            <button onClick={() => enroll(c._id)}>Enroll</button>
          )}
        </div>
      ))}
    </div>
  );
}