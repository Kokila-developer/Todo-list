import React, { useState } from "react";

const categories = ["Work", "Personal", "Shopping"];
const priorities = ["🚀 Critical", "⚡ Important", "🌱 Casual"];
const colors = ["Red", "Blue", "Green"];

const priorityColors = {
  "🚀 Critical": "#ff4d4d",
  "⚡ Important": "#ffa500",
  "🌱 Casual": "#00cc66",
};

const colorMap = {
  Red: "#ff4d4d",
  Blue: "#0072ff",
  Green: "#00cc66",
};

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTodo, setEditTodo] = useState(todo);

  const handleSave = () => {
    if (!editTodo.text.trim()) return;
    onUpdate(todo.id, { ...editTodo });
    setIsEditing(false);
  };

  return (
    <div
      className="todo-item"
      style={{ borderLeft: `6px solid ${colorMap[todo.color] || "#ccc"}` }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <div className="edit-form">
          <input
            value={editTodo.text}
            onChange={(e) => setEditTodo({ ...editTodo, text: e.target.value })}
          />

          <select
            value={editTodo.category}
            onChange={(e) => setEditTodo({ ...editTodo, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <input
            type="date"
            value={editTodo.dueDate}
            min={new Date().toISOString().split("T")[0]}   
            onChange={(e) => setEditTodo({ ...editTodo, dueDate: e.target.value })}
          />


          <select
            value={editTodo.color}
            onChange={(e) => setEditTodo({ ...editTodo, color: e.target.value })}
          >
            {colors.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            value={editTodo.priority}
            onChange={(e) => setEditTodo({ ...editTodo, priority: e.target.value })}
          >
            {priorities.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <button onClick={handleSave}>💾 Save</button>
          <button onClick={() => setIsEditing(false)}>❌ Cancel</button>
        </div>
      ) : (
        <div className="todo-main">
          <span className={todo.completed ? "completed" : ""}>{todo.text}</span>
          <span className="meta">
            {todo.category} {todo.dueDate && `• Due: ${todo.dueDate}`}
          </span>
          <span
            className="priority-pill"
            style={{ background: priorityColors[todo.priority] }}
          >
            {todo.priority}
          </span>
          <button onClick={() => setIsEditing(true)}>✏️</button>
          <button onClick={() => onDelete(todo.id)}>❌</button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
