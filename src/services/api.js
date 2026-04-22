import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6000/api/tasks",
});

export const fetchTasks = () => API.get("/analytics/bottlenecks");
export const markTaskDone = (id) => API.patch(`/${id}/done`);