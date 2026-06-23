import React from "react";

function TodoItem({ task, onToggleDone, onDelete }) {
  return (
    <div className="d-flex justify-content-between align-items-center bg-light text-dark p-3 mb-2 border-start border-primary border-4 shadow-sm animate-fade-in">
      <span
        style={{
          textDecoration: task.isDone ? "line-through" : "none",
          color: task.isDone ? "#a0a0a0" : "#212529",
          transition: "all 0.2s ease",
        }}
        className="fw-medium flex-grow-1 me-3"
      >
        {task.text}
      </span>

      <div className="d-flex gap-2">
        <button
          className={`btn btn-sm ${task.isDone ? "btn-secondary" : "btn-success"} rounded-0 text-uppercase`}
          onClick={() => onToggleDone(task.id)}
        >
          {task.isDone ? "Undo" : "Done"}
        </button>
        <button
          className="btn btn-sm btn-danger rounded-0 text-uppercase"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
