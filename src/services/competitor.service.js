import api from "./api";

export const getCompetitors = () => api.get("/competitors");
export const createCompetitor = (data) => api.post("/competitors", data);
export const deleteCompetitor = (id) => api.delete(`/competitors/${id}`);
