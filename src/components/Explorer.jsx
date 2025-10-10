import React, { useState } from "react";
import "./Explorer.css";

export function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  function addTask(e) {
    e.preventDefault();
    if (title.trim() === "") return;
    let newTask = {
      id: Date.now(),
      title,
      priority,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTitle("");
    setPriority("Medium");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function changePriority(id, newPriority) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, priority: newPriority } : task
      )
    );
  }

  function sortTasks(list) {
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return list.sort(
      (a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]
    );
  }

  let filteredTasks = tasks.filter((task) => {
    let byPriority =
      filterPriority === "All" ? true : task.priority === filterPriority;
    let byStatus =
      filterStatus === "All"
        ? true
        : filterStatus === "Completed"
        ? task.completed
        : !task.completed;
    return byPriority && byStatus;
  });

  let sortedTasks = sortTasks(filteredTasks);

  return (
    <div className="container">
      <h1 className="heading">Task Manager</h1>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="task-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="task-select"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button className="btn-add">Add</button>
      </form>

      <div className="filters">
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="filter-select"
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option>All</option>
          <option>Completed</option>
          <option>Incomplete</option>
        </select>
      </div>

      <ul className="task-list">
        {sortedTasks.length === 0 ? (
          <p className="no-task">No tasks found.</p>
        ) : (
          sortedTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.priority.toLowerCase()}-priority`}
            >
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />
                <span className={task.completed ? "completed" : ""}>
                  {task.title}
                </span>
                <span className="priority-label">({task.priority})</span>
              </div>

              <div className="task-actions">
                <select
                  value={task.priority}
                  onChange={(e) => changePriority(task.id, e.target.value)}
                  className="task-select"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
