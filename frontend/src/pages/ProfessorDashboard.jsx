import { useEffect, useState } from "react";
import API from "../api";

export default function ProfessorDashboard({ token }) {
  const [courses, setCourses] = useState([]);

  const [courseName, setCourseName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [description, setDescription] = useState("");
  const [semester, setSemester] = useState("");
  const [maxStudents, setMaxStudents] = useState("");


  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCourses(res.data || []);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const createCourse = async () => {
  try {
    const token = localStorage.getItem("token");

    const payload = {
      courseName,
      courseCode,
      description,
      semester,
      maxStudents: Number(maxStudents),
    };

    console.log("PAYLOAD:", payload);

    const res = await API.post("/courses", payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("CREATED:", res.data);

    loadCourses();
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
};
  const deleteCourse = async (id) => {
    try {
      await API.delete(`/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      loadCourses();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  
  const viewStudents = async (courseId) => {
    try {
      const res = await API.get(`/courses/${courseId}/students`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSelectedStudents(res.data || []);
      setSelectedCourse(courseId);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const closeStudents = () => {
    setSelectedCourse(null);
    setSelectedStudents([]);
  };

  return (
    <div className="container">
      {/* HEADER */}
      <div className="card">
        <h2>Professor Dashboard</h2>
      </div>

      
      <div className="card">
        <h3>Create Course</h3>

        <input
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />

        <input
          placeholder="Course Code"
          value={courseCode}
          onChange={(e) => setCourseCode(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          placeholder="Semester (e.g. Fall 2026)"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        />

        <input
          placeholder="Max Students"
          type="number"
          value={maxStudents}
          onChange={(e) => setMaxStudents(e.target.value)}
        />

        <button onClick={createCourse}>Create Course</button>
      </div>

      {/* COURSES LIST */}
      <h3>My Courses</h3>

      {courses.map((c) => (
        <div className="card" key={c._id}>
          <h3>{c.courseName}</h3>
          <p>{c.description}</p>
          <p><b>Semester:</b> {c.semester}</p>
          <p><b>Max Students:</b> {c.maxStudents}</p>

          <button onClick={() => viewStudents(c._id)}>
            View Students
          </button>

          <button onClick={() => deleteCourse(c._id)}>
            Delete Course
          </button>
        </div>
      ))}

      {/* STUDENTS PANEL */}
      {selectedCourse && (
        <div className="card" style={{ marginTop: "20px" }}>
          <h3>Enrolled Students</h3>

          {selectedStudents.length === 0 ? (
            <p>No students enrolled</p>
          ) : (
            selectedStudents.map((e) => (
              <div
                key={e._id}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <p>
                  👤 {e.student?.name || "Unknown"} <br />
                  📧 {e.student?.email || "No email"}
                </p>
              </div>
            ))
          )}

          <button onClick={closeStudents}>Close</button>
        </div>
      )}
    </div>
  );
}