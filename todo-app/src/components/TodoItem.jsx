function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">

      <div className="flex min-w-0 items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="h-5 w-5 cursor-pointer accent-indigo-600"
        />

        <span
          className={`break-words ${
            todo.completed
              ? 'text-gray-400 line-through'
              : 'text-gray-700'
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50"
      >
        Delete
      </button>

    </div>
  )
}

export default TodoItem