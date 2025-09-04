import React from "react";

export default function TodoItem({ task, toggleComplete }) {
  return (
    <li style={{ marginBottom: "8px" }}>
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginRight: "10px"
        }}
      >
        {task.text}
      </span>
      <button onClick={() => toggleComplete(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>
      
    </li>
  );
}
