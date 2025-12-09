import { useState, useEffect } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/tasks";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getTasks();
    setTasks(data);
  }

  async function createTask(task) {
    const newTask = await addTask(task);
    setTasks([...tasks, newTask]);
  }

  async function changeTask(id, fields) {
    const updated = await updateTask(id, fields);
    setTasks(tasks.map(t => t.id === id ? updated : t));
  }

  async function removeTask(id) {
    await deleteTask(id);
    setTasks(tasks.filter(t => t.id !== id));
  }

  return {
    tasks,
    createTask,
    changeTask,
    removeTask,
  };
}

