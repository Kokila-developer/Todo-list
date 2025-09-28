import { useState, useEffect } from "react";

export const useTodos = () => {
  
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });

 
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => {
    setTodos((prev) => [...prev, todo]);
  };


  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTodo = (id, updatedTodo) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTodo } : t))
    );
  };

 
  const counts = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
  };

  return { todos, addTodo, toggleComplete, deleteTodo, updateTodo, counts };
};
