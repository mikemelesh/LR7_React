import { useState } from 'react'
import StatusDropdown from './StatusDropdown'
import '../styles/TaskRow.css'

const todayStr = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const TaskRow = ({ task, onDelete, onUpdate, formatDate }) => {
  const [editingField, setEditingField] = useState(null)
  const [editValue, setEditValue] = useState('')
  const isOverdue = task.deadline < todayStr()

  const handleStartEdit = (field, currentValue) => {
    setEditingField(field)
    setEditValue(currentValue)
  }

  const handleSaveEdit = (field) => {
    if (editValue && editValue.trim() !== '') {
      onUpdate(task.id, field, editValue)
    }
    setEditingField(null)
    setEditValue('')
  }

  const handleKeyDown = (e, field) => {
    if (e.key === 'Enter') {
      handleSaveEdit(field)
    } else if (e.key === 'Escape') {
      setEditingField(null)
      setEditValue('')
    }
  }

  return (
    <tr>
      <td onClick={() => handleStartEdit('description', task.description)}>
        {editingField === 'description' ? (
          <input
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={() => handleSaveEdit('description')}
            onKeyDown={(e) => handleKeyDown(e, 'description')}
            autoFocus
          />
        ) : (
          <span className="editable-cell">{task.description}</span>
        )}
      </td>
      <td>
        <StatusDropdown 
          value={task.status}
          onChange={(newStatus) => onUpdate(task.id, 'status', newStatus)}
          taskId={task.id}
        />
      </td>
      <td onClick={() => handleStartEdit('deadline', task.deadline)}>
        {editingField === 'deadline' ? (
          <input
            type="date"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={() => handleSaveEdit('deadline')}
            onKeyDown={(e) => handleKeyDown(e, 'deadline')}
            autoFocus
          />
        ) : (
          <span className={`deadline editable-cell ${isOverdue ? 'deadline-overdue' : ''}`}>
            {formatDate(task.deadline)}
          </span>
        )}
      </td>
      <td style={{ textAlign: 'center', border: '1px solid #fff' }}>
        <button 
          className="delete-button"
          onClick={() => onDelete(task.id)}
          title="Удалить задачу"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}

export default TaskRow
