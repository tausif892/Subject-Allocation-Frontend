import API from "./axiosInstance";

export const login = async (email, password) =>
  API.post("/auth/login", { email, password });

export const saveChoices = (choice_number, courses) =>
  API.post("/faculty/choice", { choice_number, courses });

export const fetchAllotment = () => API.get("/faculty/allotment");

export const addCourse = (data) => API.post("/admin/course", data);
export const toggleCourse = (id) => API.post(`/admin/course/toggle/${id}`);
export const runAllotment = () => API.post("/allotment/run");
export const getAllotments = () => API.get("/admin/allotments");
