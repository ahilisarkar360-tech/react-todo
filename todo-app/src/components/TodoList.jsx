import TodoItem from './TodoItem'

function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div className="mt-6 space-y-3">
      {todos.length === 0 ? (
        <p className="py-8 text-center text-gray-400">
          No tasks yet. Add your first task!
        </p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </div>
  )
}

export default TodoList