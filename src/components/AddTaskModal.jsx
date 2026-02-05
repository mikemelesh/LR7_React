import { useState } from 'react'
import '../styles/AddTaskModal.css'

const STATUS_OPTIONS = {
  active: { label: 'Активная задача' },
  completed: { label: 'Задача выполнена' },
  cancelled: { label: 'Задача отменена' }
}

const AddTaskModal = ({ isOpen, onClose, onAdd }) => {
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('active')
  const [deadline, setDeadline] = useState('')
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!description || description.trim() === '') {
      newErrors.description = 'Необходимо указать описание задачи'
    }
    
    if (!deadline) {
      newErrors.deadline = 'Необходимо указать дедлайн'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onAdd({
        description: description.trim(),
        status,
        deadline
      })
      // Очищаем форму
      setDescription('')
      setStatus('active')
      setDeadline('')
      setErrors({})
      onClose()
    }
  }

  const handleClose = () => {
    setDescription('')
    setStatus('active')
    setDeadline('')
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Добавить новую задачу</h2>
          <button className="close-button" onClick={handleClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Описание</label>
            <input
              type="text"
              className={`form-input ${errors.description ? 'error' : ''}`}
              placeholder="Введите описание"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                if (errors.description) {
                  setErrors({ ...errors, description: '' })
                }
              }}
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Статус</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {Object.entries(STATUS_OPTIONS).map(([key, option]) => (
                <option key={key} value={key}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Дедлайн</label>
            <input
              type="date"
              className={`form-input ${errors.deadline ? 'error' : ''}`}
              placeholder="Укажите дедлайн"
              value={deadline}
              onChange={(e) => {
                setDeadline(e.target.value)
                if (errors.deadline) {
                  setErrors({ ...errors, deadline: '' })
                }
              }}
            />
            {errors.deadline && (
              <span className="error-message">{errors.deadline}</span>
            )}
          </div>
          <button type="submit" className="submit-button">
            Добавить задачу
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddTaskModal
