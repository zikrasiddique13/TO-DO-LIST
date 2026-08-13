import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  return (
    <div className="app">
      <div className="todo-card">

        <div className="header">
          <h1>My To-Do List</h1>
          <p>Stay organized. Get things done.</p>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask} className="add-btn">
            + Add
          </button>
        </div>

        <div className="stats">
          <div>
            <strong>{tasks.length}</strong>
            <span>Total</span>
          </div>

          <div>
            <strong>{completedTasks}</strong>
            <span>Completed</span>
          </div>

          <div>
            <strong>{pendingTasks}</strong>
            <span>Pending</span>
          </div>
        </div>

        <div className="task-list">

          {tasks.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📝</div>
              <h3>No tasks yet</h3>
              <p>Add your first task above!</p>
            </div>
          ) : (
            tasks.map((item) => (
              <div
                className={`task ${
                  item.completed ? "completed" : ""
                }`}
                key={item.id}
              >
                <div
                  className="task-content"
                  onClick={() => toggleTask(item.id)}
                >
                  <div className="checkbox">
                    {item.completed && "✓"}
                  </div>

                  <span>{item.text}</span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(item.id)}
                >
                  🗑️
                </button>
              </div>
            ))
          )}

        </div>

        {tasks.length > 0 && (
          <div className="footer">
            <p>
              {completedTasks === tasks.length
                ? "🎉 All tasks completed!"
                : `${pendingTasks} task${
                    pendingTasks !== 1 ? "s" : ""
                  } remaining`}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;