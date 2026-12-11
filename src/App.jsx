import "./App.css";
import { useState, useEffect } from "react";

const [editIndex, setEditIndex] = useState(null);
const [editText, setEditText] = useState("");
function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  }

  function deleteTasks(index) {
    const updateTasks = tasks.filter((item, i) => i !== index);
    setTasks(updateTasks);
  }
  function toggleTask(index) {
    const updateTasks = tasks.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item,
    );

    setTasks(updateTasks);
  }
function startEdit(index) {
  setEditIndex(index);
  setEditText(tasks[index].text);
}
function saveEdit() {
  if (editText.trim() === "") return;

  const updatedTasks = tasks.map((item, i) =>
    i === editIndex
      ? { ...item, text: editText }
      : item
  );

  setTasks(updatedTasks);
  setEditIndex(null);
  setEditText("");
}

  const filteredTasks = tasks.filter((item) => {
    if (filter === "pending") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>Task Management App</h1>
      <p> Manage your daily task easily</p>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter your task..........."
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />
        <button onClick={addTask}>Add task</button>
      </div>

      <div className="task-list">
        <h2>My Tasks</h2>

        {filteredTasks.map((item) => {
          const index = tasks.indexOf(item);

          return (
            <div className="task-item" key={index}>
              <p className={item.completed ? "completed" : ""}>{item.text}</p>

              <button onClick={() => toggleTask(index)}>
                {item.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTasks(index)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
