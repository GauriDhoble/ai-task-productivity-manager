import api from "./api";

export const getBreakdown = (data) => api.post("/ai/breakdown", data);
export const getDescription = (data) => api.post("/ai/description", data);