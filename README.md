# React Todo App with Local Storage

A responsive Todo application built with **React, Tailwind CSS, and Context API**. It supports task management, inline editing, completion tracking, and automatic data persistence using Local Storage.

## ✨ Features

- **Add Todos:** Create tasks with empty-input validation.
- **Clear Input:** Reset the input field.
- **Complete Todos:** Toggle tasks between completed and active.
- **Progress Tracking:** Display completed and total tasks.
- **Inline Editing:** Edit tasks directly.
- **Keyboard Shortcuts:** `Enter` to save and `Escape` to cancel.
- **Delete Todos:** Remove tasks instantly.
- **Local Storage:** Automatically save and restore tasks.
- **Responsive UI:** Clean interface using Tailwind CSS.

## 🛠️ Tech Stack

- React (Hooks and Context API)
- JavaScript (ES6+)
- Tailwind CSS
- Local Storage API
- Vite

## 📂 Project Structure

```text
src/
├── components/
│   ├── form.jsx
│   └── item.jsx
├── context/
│   └── index.js
├── App.jsx
├── App.css
└── main.jsx

screenshots/
├── main.png
├── editing.png
└── completed.png

index.html
package.json

## 🚀 Getting Started

git clone <your-repository-url>
cd react-todo-app
npm install
npm run dev
npm run build

## ⚙️ How It Works

### 1. State Management

Todos are stored in a React state array. Each todo follows this structure:

```javascript
{
  id: 1,
  todo: "Learn React",
  completed: false
}
```

### **2. Context API**

A custom `TodoProvider` and `useTodo()` hook provide shared access to:

| State / Function | Purpose            |
| ---------------- | ------------------ |
| `todos`          | Stores all tasks   |
| `addTodo()`      | Adds a task        |
| `updateTodo()`   | Updates a task     |
| `deleteTodo()`   | Deletes a task     |
| `markComplete()` | Toggles completion |

### **3. Local Storage**

Two `useEffect` hooks handle persistence:

- **Loading:** Retrieves saved todos when the application starts.
- **Saving:** Updates Local Storage whenever the todos state changes.

### **4. Component Architecture**

- **App:** Main application component.
- **Form:** Handles input and task creation.
- **Item:** Handles editing, completion, and deletion.
- **TodoProvider:** Shares state and functions.
- **useTodo:** Custom hook for accessing Context.

## **🧠 Concepts Practiced**

- React Components and Props
- `useState`, `useEffect`, and `useContext`
- Context API and Custom Hooks
- Controlled Components
- Conditional Rendering
- Event Handling
- Array Methods (`map`, `filter`)
- Spread Operator
- Local Storage API

## **🔮 Future Improvements**

- Search and filter tasks.
- Task priorities and due dates.
- Dark/light theme.
- Drag-and-drop ordering.
- Backend integration.
- User authentication.

## **📄 License**

This project is available under the MIT License (add a `LICENSE` file to the repository if applicable).

---

**Built with ❤️ using React and Tailwind CSS.**