import API from "../api";

export const enroll = (courseId, token) =>
  API.post(`/enrollments/${courseId}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const myCourses = (token) =>
  API.get(`/enrollments/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const dropCourse = (courseId, token) =>
  API.delete(`/enrollments/${courseId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });