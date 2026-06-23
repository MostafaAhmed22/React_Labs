import React, { useState } from "react";
import TodoItem from "./ToDoItem";
import TitleComponent from "../Component/TitleComponent"

function TodoComponent() {
  const [tasks, setTasks] = useState([]);
  const [inputTask, setInputTask] = useState("");
  const [error, setError] = useState("");

  // Create a new task 
  const handleAddTask = (e) => {
    e.preventDefault();

    // Validation
    if (!inputTask.trim()) {
      setError("Task title cannot be blank.");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputTask,
      isDone: false,
    };
    setTasks([...tasks, newTask]);
    setInputTask(""); // Reset the form input field
    setError("");
  };

  // togdle done
  const toggleTaskDone = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isDone: !task.isDone };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // Remove elements from array 
  const deleteTask = (id) => {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    setTasks(remainingTasks);
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div
        className="card shadow rounded-0 bg-white text-dark"
        style={{ width: "650px" }}
      >
        <div className="bg-primary text-white p-4 text-center">
          <TitleComponent title="To-Do App!	"/>
          <small className="opacity-75 text-uppercase tracking-widest">
            Add New To-Do
          </small>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleAddTask} className="mb-4" noValidate>
            <div className="input-group">
              <input
                type="text"
                className={`form-control rounded-0 p-2 ${error ? "is-invalid" : ""}`}
                placeholder="Enter new task name..."
                value={inputTask}
                onChange={(e) => {
                  setInputTask(e.target.value);
                  if (error) setError("");
                }}
              />
              <button
                type="submit"
                className="btn btn-primary rounded-0 px-4 text-uppercase fw-semibold"
              >
                Add
              </button>
            </div>
            {error && <div className="text-danger small mt-1">{error}</div>}
          </form>

          <hr className="my-4 text-muted" />

          <div>
            {tasks.length === 0 ? (
              <div className="text-center text-muted py-4">
                <h5 className="font-monospace">Let's get some work done!</h5>
              </div>
            ) : (
              tasks.map((task) => (
                <TodoItem
                  key={task.id}
                  task={task}
                  onToggleDone={toggleTaskDone}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoComponent;
