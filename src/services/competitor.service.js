import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/competitors",
});

// 🔑 THIS is what you were missing
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const getCompetitors = () => api.get("/");
export const createCompetitor = (data) => api.post("/", data);
export const deleteCompetitor = (id) => api.delete(`/${id}`);
