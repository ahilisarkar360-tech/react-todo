import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    }

    setTodos((prevTodos) => [...prevTodos, newTodo])
  }

  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    )
  }

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length

  const pendingCount = todos.length - completedCount

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          My Todo List
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Organize your tasks and stay productive
        </p>

        <TodoForm addTodo={addTodo} />

        <TodoList
          todos={todos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />

        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-gray-100 pt-5">

          <div className="rounded-xl bg-indigo-50 p-3 text-center">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-indigo-600">
              {todos.length}
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-3 text-center">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-2xl font-bold text-green-600">
              {completedCount}
            </p>
          </div>

          <div className="rounded-xl bg-orange-50 p-3 text-center">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-orange-600">
              {pendingCount}
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Appgit 