import { useEffect, useState } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Load todos from LocalStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(saved);
  }, []);

  // Save todos to LocalStorage whenever updated
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (!input.trim()) return;

    // If editing
    if (editId) {
      setTodos(
        todos.map(todo =>
          todo.id === editId ? { ...todo, title: input } : todo
        )
      );
      setEditId(null);
    } else {
      // Create new todo
      setTodos([
        ...todos,
        { id: Date.now(), title: input, completed: false },
      ]);
    }
    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleEdit = (todo) => {
    setInput(todo.title);
    setEditId(todo.id);
  };

  return (
    <div style={{ width: "350px", margin: "40px auto" }}>
      <h2>CRUD Todo App</h2>

      <input
        type="text"
        placeholder="Enter todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddTodo}>
        {editId ? "Update" : "Add"}
      </button>

      <ul style={{ marginTop: "20px", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span
              onClick={() => handleToggle(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.title}
            </span>

            <div>
              <button onClick={() => handleEdit(todo)}>✏️</button>
              <button onClick={() => handleDelete(todo.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
