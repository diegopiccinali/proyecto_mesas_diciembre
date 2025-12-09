import axios from "axios";

const API_URL = "http://localhost:3001/tasks";

export async function getTasks() {
  const res = await axios.get(API_URL);
  return res.data;
}

export async function addTask(task) {
  const res = await axios.post(API_URL, task);
  return res.data;
}

export async function updateTask(id, fields) {
  const res = await axios.patch(`${API_URL}/${id}`, fields);
  return res.data;
}

export async function deleteTask(id) {
  await axios.delete(`${API_URL}/${id}`);
}

