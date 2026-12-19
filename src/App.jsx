import { useState, useEffect } from "react";
import "./App.css";
import { TodoProvider } from "./context";
import Form from "./components/form";
import Item from "./components/item";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), todo: todo, completed: false }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((eachTodo) => (eachTodo.id === id ? todo : eachTodo)));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((eachTodo) => eachTodo.id !== id));
  };

  const markComplete = (id) => {
    setTodos((prev) =>
      prev.map((eachTodo) =>
        eachTodo.id === id ? { ...eachTodo, completed: !eachTodo.completed } : eachTodo
      )
    );
  };

  useEffect(() => {
    const st_todos = JSON.parse(localStorage.getItem("todos"));
    if (st_todos && st_todos.length > 0) {
      setTodos(st_todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, markComplete }}>
      <div className="min-h-screen bg-gradient-to-b from-[#172842] via-[#132138] to-[#0e1829] px-4 py-10 text-white">
        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Manage Your Todos
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                Saved automatically in your browser
              </p>
            </div>
            {todos.length > 0 && (
              <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                {completedCount} of {todos.length} done
              </span>
            )}
          </div>

          <div className="mb-6">
            <Form />
          </div>

          {todos.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-10 text-center">
              <p className="text-sm font-medium text-slate-200">No todos yet</p>
              <p className="mt-1 text-xs text-slate-400">
                Add a task above to get started.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {todos.map((todo) => (
                <div key={todo.id} className="w-full">
                  <Item todo={todo} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;