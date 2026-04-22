import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6000/api/tasks",
});

// GET all tasks
export const getTasks = () => API.get("/");

// MARK DONE
export const markDone = (id) => API.patch(`/${id}/done`);