import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import './components/app.css'
import Hero from "./components/hero";


export default function App() {

  const [formData, setFormData] = useState({ title: "", desc: "" });
  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  }
  function add(task) {
    setTaskList((previous) => [...previous, { ...task, id: uuidv4(), isComplete: false }]); setFormData({ title: "", desc: "" });
  }
  function deleteTask(id) {
    setTaskList((previous) => previous.filter((t) => t.id !== id));
  }
  function complete(id) {
    setTaskList((previous) => previous.map((t) => t.id === id ? { ...t, isComplete: true } : t)
    );
  }

  const incompleted = taskList.filter((t) => !t.isComplete);
  const completed = taskList.filter((t) =>  t.isComplete);

  return (
    <>
    <Hero/>
    <TaskForm formData={formData} onChange={handleChange} Add={add} />

      <TaskList title="To do" tasks={incompleted} onDelete={deleteTask} onComplete={complete} />
    <TaskList title="Completed" tasks={completed} />
    </>
  );
}