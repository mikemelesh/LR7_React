import TaskRow from './TaskRow'
import EmptyState from './EmptyState'
import '../styles/TaskTable.css'

const TaskTable = ({ tasks, onDelete, onUpdate, activeTab }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  if (tasks.length === 0) {
    return <EmptyState activeTab={activeTab} />
  }

  return (
    <table className="tasks-table">
      <thead>
        <tr>
          <th>Описание</th>
          <th style={{ width: '250px' }}>Статус</th>
          <th style={{ width: '150px' }}>Дедлайн</th>
          <th style={{ width: '80px', textAlign: 'center', border: '1px solid #fff' }}></th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <TaskRow
            key={task.id}
            task={task}
            onDelete={onDelete}
            onUpdate={onUpdate}
            formatDate={formatDate}
          />
        ))}
      </tbody>
    </table>
  )
}

export default TaskTable
