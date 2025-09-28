import React, { useRef, useEffect, useState } from "react";

const categories = ["Work", "Personal", "Shopping"];
const priorities = ["🚀 Critical", "⚡ Important", "🌱 Casual"];
const colors = ["Red", "Blue", "Green"]; 

const AddTodoForm = ({ onAdd, inputFocusRef }) => {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");
  const [color, setColor] = useState("Red");
  const [priority, setPriority] = useState("⚡ Important");

  const localTextRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      category,
      dueDate,
      color,
      priority,
      completed: false,
    };
    onAdd(newTodo);
    setText("");
    setCategory("Work");
    setDueDate("");
    setColor("Red");
    setPriority("⚡ Important");
    if (localTextRef.current) localTextRef.current.focus();
  };

  useEffect(() => {
    if (inputFocusRef) inputFocusRef.current = localTextRef.current;
  }, [inputFocusRef]);

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        ref={localTextRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo..."
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <input
            type="date"
            value={dueDate}
            min={new Date().toISOString().split("T")[0]}  
            onChange={(e) => setDueDate(e.target.value)}
        />


      <select value={color} onChange={(e) => setColor(e.target.value)}>
        {colors.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        {priorities.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>

      <button type="submit">Add</button>
    </form>
  );
};

export default AddTodoForm;
