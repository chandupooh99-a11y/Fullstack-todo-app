import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  // Fetch Todos from Python Backend
  const fetchTodos = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/todos')
      const data = await response.json()
      setTodos(data)
    } catch (error) {
      console.error("Error connecting to backend:", error)
    }
  }

  // Run this once when the page loads
  useEffect(() => {
    fetchTodos()
  }, [])

  // Add a Todo
  const addTodo = async () => {
    if (!text) return
    const newTodo = {
      id: Date.now(), // Creates a unique ID based on time
      title: text,
      completed: false
    }
    
    await fetch('http://127.0.0.1:8000/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTodo)
    })
    setText('') // Clear the input box
    fetchTodos() // Refresh the list
  }

  // Delete a Todo
  const deleteTodo = async (id) => {
    await fetch(`http://127.0.0.1:8000/todos/${id}`, {
      method: 'DELETE'
    })
    fetchTodos()
  }

  // Toggle Completed Status
  const toggleTodo = async (id) => {
    await fetch(`http://127.0.0.1:8000/todos/${id}`, {
      method: 'PUT'
    })
    fetchTodos()
  }

  return (
    <div className="app-container">
      <h1>My Todo List</h1>
      
      <div className="input-group">
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..." 
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App