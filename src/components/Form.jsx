import React, { useState } from "react";
import { useTodo } from "../context";

export default function Form() {
    const [todo, setTodo] = useState("");
    const { addTodo } = useTodo();

    const add = (e) => {
        e.preventDefault();
        if (!todo) return;
        addTodo(todo);
        setTodo("");
    };

    return (
        <form
            onSubmit={add}
            className="flex items-stretch rounded-xl border border-white/15 bg-slate-900/75 p-1 shadow-inner transition-all duration-200 focus-within:border-emerald-400/70 focus-within:ring-2 focus-within:ring-emerald-400/20"
        >
            <input
                type="text"
                placeholder="Write Todo..."
                aria-label="Write Todo"
                className="w-full rounded-l-lg bg-transparent px-3.5 py-2 text-sm font-medium text-white placeholder-slate-400 outline-none"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />
            {todo && (
                <button
                    type="button"
                    aria-label="Clear todo input"
                    onClick={() => setTodo("")}
                    className="px-2.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
                >
                    Clear
                </button>
            )}
            <button
                type="submit"
                className="shrink-0 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-all duration-150 hover:bg-emerald-400 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            >
                Add
            </button>
        </form>
    );
}