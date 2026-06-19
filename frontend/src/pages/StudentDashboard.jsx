import { useEffect, useState } from "react";
import API from "../api";

export default function StudentDashboard({ token }) {
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const all = await API.get("/courses");

    const mine = await API.get("/enrollments/my", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setCourses(all.data || []);
    setMyCourses(mine.data || []);
  };

  const enroll = async (id) => {
    await API.post(
      `/enrollments/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    load();
  };

  const drop = async (id) => {
    await API.delete(`/enrollments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    load();
  };

  const isEnrolled = (courseId) => {
    return myCourses.some(
      (c) => c.course && c.course._id === courseId
    );
  };
  return (
    <div className="container">
      <div className="card">
        <h2>Student Dashboard</h2>
      </div>

      <h3>My Courses</h3>

      {myCourses.map((c) => {
        // 🧠 SAFE GUARD
        if (!c || !c.course) return null;

        return (
          <div className="card" key={c._id}>
            <p>{c.course.courseName}</p>
            <button onClick={() => drop(c.course._id)}>
              Drop
            </button>
          </div>
        );
      })}

      <h3>All Courses</h3>

      {courses.map((c) => (
        <div className="card" key={c._id}>
          <h3>{c.courseName}</h3>
          <p>{c.description}</p>

          {isEnrolled(c._id) ? (
            <button disabled style={{ background: "gray" }}>
              Enrolled
            </button>
          ) : (
            <button onClick={() => enroll(c._id)}>
              Enroll
            </button>
          )}
        </div>
      ))}
    </div>
  );
}