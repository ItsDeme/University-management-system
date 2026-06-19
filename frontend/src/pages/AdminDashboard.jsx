import { useEffect, useState } from "react";
import API from "../api";

export default function AdminDashboard({ token }) {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({});

  // USER STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  // COURSE STATE
  const [courseName, setCourseName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [description, setDescription] = useState("");
  const [semester, setSemester] = useState("");
  const [maxStudents, setMaxStudents] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const u = await API.get("/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const s = await API.get("/admin/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const c = await API.get("/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(u.data || []);
      setStats(s.data || {});
      setCourses(c.data || []);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ================= USER FUNCTIONS =================

  const deleteUser = async (id) => {
    await API.delete(`/admin/user/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    load();
  };

  const createUser = async () => {
    await API.post(
      "/auth/register",
      { name, email, password, role },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setName("");
    setEmail("");
    setPassword("");
    setRole("student");

    load();
  };

  // ================= COURSE FUNCTIONS =================

  const createCourse = async () => {
    try {
      await API.post(
        "/courses",
        {
          courseName,
          courseCode,
          description,
          semester,
          maxStudents: Number(maxStudents),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setCourseName("");
      setCourseCode("");
      setDescription("");
      setSemester("");
      setMaxStudents("");

      load();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await API.delete(`/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      load();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="card">
        <h2>Admin Dashboard</h2>
      </div>


      {/* CREATE USER */}
      <div className="card">
        <h3>Create User</h3>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="professor">Professor</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={createUser}>Create User</button>
      </div>

      {/* CREATE COURSE */}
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
          placeholder="Semester"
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

      {/* USERS LIST */}
      <h3>Users</h3>

      {users.map((u) => (
        <div className="card" key={u._id}>
          <p>{u.name} - {u.role}</p>
          <button onClick={() => deleteUser(u._id)}>Delete</button>
        </div>
      ))}

      {/* COURSES LIST */}
      <h3>Courses</h3>

      {courses.map((c) => (
        <div className="card" key={c._id}>
          <h4>{c.courseName}</h4>
          <p>{c.courseCode}</p>
          <p>{c.description}</p>
          <p>Semester: {c.semester}</p>
          <p>Max: {c.maxStudents}</p>

          <button onClick={() => deleteCourse(c._id)}>
            Delete Course
          </button>
        </div>
      ))}
    </div>
  );
}