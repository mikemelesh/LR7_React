import { Link, useLocation } from 'react-router-dom'
import TaskTable from '../components/TaskTable'

function TodoListPage({ tasks, onDelete, onUpdate }) {
  const location = useLocation()
  const activeTab = location.pathname === '/active' ? 'active' : location.pathname === '/completed' ? 'completed' : 'all'

  const filteredTasks = tasks.filter(task => {
    if (activeTab === 'all') return true
    if (activeTab === 'active') return task.status === 'active'
    if (activeTab === 'completed') return task.status === 'completed' || task.status === 'cancelled'
    return true
  })

  return (
    <div className="list-page">
      <div className="content-container">
        <TaskTable
          tasks={filteredTasks}
          onDelete={onDelete}
          onUpdate={onUpdate}
          activeTab={activeTab}
        />

        <Link to="/add" className="add-task-button">
          Добавить задачу
        </Link>
      </div>
    </div>
  )
}

export default TodoListPage
