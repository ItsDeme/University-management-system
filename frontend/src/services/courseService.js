import API from "../api";

// GET ALL COURSES
export const getCourses = () => API.get("/courses");

// CREATE COURSE
export const createCourse = (data, token) =>
  API.post("/courses", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// DELETE COURSE
export const deleteCourse = (id, token) =>
  API.delete(`/courses/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });