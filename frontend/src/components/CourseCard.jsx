export default function CourseCard({ course, user, onEnroll, onDelete }) {
  return (
    <div className="card">
      <h3>{course.courseName}</h3>
      <p>{course.description}</p>

      <span className="badge">{course.courseCode}</span>

      {user.role === "student" && (
        <button onClick={() => onEnroll(course._id)}>
          Enroll
        </button>
      )}

      {(user.role === "professor" || user.role === "admin") && (
        <button onClick={() => onDelete(course._id)}>
          Delete
        </button>
      )}
    </div>
  );
}