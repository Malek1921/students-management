import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

export const getStudents = (search = "") =>
  api.get("/students", { params: { search } }).then((r) => r.data);

export const getStudentById = (id) =>
  api.get(`/students/${id}`).then((r) => r.data);

export const createStudent = (data) =>
  api.post("/students", data).then((r) => r.data);

export const updateStudent = (id, data) =>
  api.put(`/students/${id}`, data).then((r) => r.data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`).then((r) => r.data);
