import { useState } from "react";

function TaskTracker() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task === "") return;

    const newTask = {
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((item, i) => i !== index);
    setTasks(updated);
  };

  const toggleComplete = (index) => {
    const updated = tasks.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    );

    setTasks(updated);
  };

  return (
    <div>
      <h2>Task Tracker</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {tasks.map((item, index) => (
        <div key={index}>
          <span
            onClick={() => toggleComplete(index)}
            style={{
              textDecoration: item.completed
                ? "line-through"
                : "none",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            {item.text}
          </span>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskTracker;