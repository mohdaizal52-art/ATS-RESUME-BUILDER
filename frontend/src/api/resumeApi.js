import api from "./axiosClient";

export const createResume = (data) => api.post("/api/resumes", data);
export const updateResume = (id, data) => api.put(`/api/resumes/${id}`, data);
export const getResumes = () => api.get("/api/resumes");
export const getResume = (id) => api.get(`/api/resumes/${id}`);
export const deleteResume = (id) => api.delete(`/api/resumes/${id}`);

export const generateAISummary = (data) =>
  api.post("/api/resumes/ai/summary", data);

export const generateAIFull = (data) =>
  api.post("/api/resumes/ai/full", data);

export const analyzeATS = (data) =>
  api.post("/api/resumes/ai/ats-score", data);

export const generateCoverLetter = (data) =>
  api.post("/api/resumes/ai/cover-letter", data);

export const duplicateResume = (id) => 
  api.post(`/api/resumes/${id}/duplicate`);
