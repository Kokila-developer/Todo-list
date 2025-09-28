import React, { useState, useRef, useMemo, useEffect, useCallback } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useTodos } from "./hooks/useTodos";
import Footer from "./components/Footer";

import AddTodoForm from "./components/AddTodoForm";
import TodoItem from "./components/TodoItem";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

import "./App.css";

const priorityRank = { "🚀 Critical": 1, "⚡ Important": 2, "🌱 Casual": 3 };

const AppContent = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { todos, addTodo, toggleComplete, deleteTodo, updateTodo, counts } = useTodos();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const addInputRef = useRef(null);

 
  useEffect(() => {
    const handler = (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const meta = isMac ? e.metaKey : e.ctrlKey;

      if (meta && e.key.toLowerCase() === "n") {
        e.preventDefault();
        addInputRef.current && addInputRef.current.focus();
      }
      if (meta && e.key.toLowerCase() === "d") {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggleTheme]);


  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let result = todos.filter((t) => {
      if (category && t.category !== category) return false;
      if (filterStatus === "Active" && t.completed) return false;
      if (filterStatus === "Completed" && !t.completed) return false;
      if (!s) return true;
      return (
        t.text.toLowerCase().includes(s) ||
        (t.category && t.category.toLowerCase().includes(s)) ||
        (t.priority && t.priority.toLowerCase().includes(s))
      );
    });


    result.sort((a, b) => {
      const rankA = priorityRank[a.priority] || 99;
      const rankB = priorityRank[b.priority] || 99;
      return rankA - rankB;
    });

    return result;
  }, [todos, search, category, filterStatus]);

  const completedCount = counts.completed;
  const progress = counts.total ? Math.round((completedCount / counts.total) * 100) : 0;

  const handleAdd = useCallback((todo) => addTodo(todo), [addTodo]);
  const handleToggle = useCallback((id) => toggleComplete(id), [toggleComplete]);
  const handleDelete = useCallback((id) => deleteTodo(id), [deleteTodo]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="app-header">
        <h1>Todo List</h1>
        <button onClick={toggleTheme} className="ghost">
          {darkMode ? "Light" : "Dark"}
        </button>
      </header>

      <main>
        <section className="controls-row">
          <AddTodoForm onAdd={handleAdd} inputFocusRef={addInputRef} />
          <div className="filters">
            <SearchBar value={search} onChange={setSearch} />
            <CategoryFilter selected={category} setSelected={setCategory} />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option>All</option>
              <option>Active</option>
              <option>Completed</option>
            </select>
          </div>
        </section>

        {/* Progress Bar */}
        <section className="progress-wrap">
          <div className="progress-info">
            <div>{counts.completed} / {counts.total} done</div>
            <div>{progress}%</div>
          </div>
          <div className="progress-bar-outer">
            <div className="progress-bar-inner" style={{ width: `${progress}%` }} />
          </div>
        </section>

        {/* Todo List */}
        <section className="todo-list">
          {filtered.length === 0 ? (
            <div className="empty">No todos found</div>
          ) : (
            filtered.map((t) => (
              <TodoItem
                key={t.id}
                todo={t}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onUpdate={updateTodo}
              />
            ))
          )}
        </section>
      </main>
    <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
