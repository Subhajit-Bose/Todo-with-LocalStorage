import React, { useEffect, useRef, useState } from "react";
import { useTodo } from "../context";

function Item({ todo }) {
    const [isTodoEditable, setIsTodoEditable] = useState(false);
    const [todoMsg, setTodoMsg] = useState(todo.todo);
    const inputRef = useRef(null);

    const { updateTodo, deleteTodo, markComplete } = useTodo();

    useEffect(() => {
        if (!isTodoEditable) {
            setTodoMsg(todo.todo);
        } else {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [isTodoEditable, todo.todo]);

    const editTodo = () => {
        const trimmedMsg = todoMsg.trim();
        if (!trimmedMsg) {
            setTodoMsg(todo.todo);
            setIsTodoEditable(false);
            return;
        }
        updateTodo(todo.id, { ...todo, todo: trimmedMsg });
        setIsTodoEditable(false);
    };

    const toggleCompleted = () => {
        markComplete(todo.id);
    };

    const handleKeyDown = (e) => {
        if (!isTodoEditable) return;
        if (e.key === "Enter") {
            editTodo();
        } else if (e.key === "Escape") {
            setTodoMsg(todo.todo);
            setIsTodoEditable(false);
        }
    };

    return (
        <div
            className={`group flex items-center gap-3 rounded-xl border px-3.5 py-2.5 shadow-sm transition-all duration-200 ${
                todo.completed
                    ? "border-emerald-300/80 bg-[#c6e9a7]/90 text-slate-700"
                    : "border-white/15 bg-[#ccbed7] text-slate-900 hover:border-white/30 hover:shadow-md"
            }`}
        >
            <input
                type="checkbox"
                aria-label={`Mark "${todo.todo}" as completed`}
                className="h-4 w-4 shrink-0 cursor-pointer rounded accent-slate-900 focus:ring-2 focus:ring-slate-900/20"
                checked={todo.completed}
                onChange={toggleCompleted}
            />

            <input
                ref={inputRef}
                type="text"
                aria-label="Todo text"
                className={`w-full rounded-lg border bg-transparent text-sm font-medium outline-none transition-colors ${
                    isTodoEditable
                        ? "border-slate-900/25 bg-white/85 px-2.5 py-1 text-slate-900 shadow-inner focus:border-slate-900"
                        : "border-transparent px-1 py-0.5 read-only:cursor-default"
                } ${todo.completed ? "text-slate-600 line-through decoration-slate-600/70" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                onKeyDown={handleKeyDown}
                readOnly={!isTodoEditable}
            />

            <div className="flex shrink-0 items-center gap-1.5">
                <button
                    type="button"
                    aria-label={isTodoEditable ? "Save todo" : "Edit todo"}
                    title={isTodoEditable ? "Save" : "Edit"}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slate-900/20 disabled:cursor-not-allowed disabled:opacity-40 ${
                        isTodoEditable
                            ? "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700"
                            : "border-black/10 bg-white/80 text-slate-800 hover:bg-white"
                    }`}
                    onClick={() => {
                        if (todo.completed) return;

                        if (isTodoEditable) {
                            editTodo();
                        } else {
                            setIsTodoEditable((prev) => !prev);
                        }
                    }}
                    disabled={todo.completed}
                >
                    {isTodoEditable ? "📁" : "✏️"}
                </button>

                <button
                    type="button"
                    aria-label="Delete todo"
                    title="Delete"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white/80 text-sm text-slate-800 transition-all hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    onClick={() => deleteTodo(todo.id)}
                >
                    ❌
                </button>
            </div>
        </div>
    );
}

export default Item;