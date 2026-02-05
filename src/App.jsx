import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import TodoListPage from './pages/TodoListPage'
import AddTodoPage from './pages/AddTodoPage'
import './styles/App.css'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      description: 'Выполнить ЛР7',
      status: 'active',
      deadline: '2025-02-18'
    },
    {
      id: 2,
      description: 'Сдать курсач по БД',
      status: 'completed',
      deadline: '2026-02-27'
    },
    {
      id: 3,
      description: 'Найти работу',
      status: 'completed',
      deadline: '2026-02-27'
    }
  ])

  const handleAddTask = (newTask) => {
    setTasks([...tasks, {
      ...newTask,
      id: Date.now()
    }])
  }

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const handleUpdateTask = (taskId, field, value) => {
    if (!value || value.trim() === '') {
      return
    }
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, [field]: value } : task
    ))
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <TodoListPage
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            }
          />
          <Route
            path="/active"
            element={
              <TodoListPage
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            }
          />
          <Route
            path="/completed"
            element={
              <TodoListPage
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            }
          />
          <Route
            path="/add"
            element={<AddTodoPage onAdd={handleAddTask} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
