import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StatusDropdown from '../components/StatusDropdown'
import '../styles/AddTaskModal.css'
import '../styles/AddTodoPage.css'

function AddTodoPage({ onAdd }) {
  const navigate = useNavigate()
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
      setDescription('')
      setStatus('active')
      setDeadline('')
      setErrors({})
      navigate('/')
    }
  }

  return (
    <div className="add-todo-page">
      <div className="add-todo-card">
        <div className="add-todo-header">
          <h1 className="add-todo-title">Добавить новую задачу</h1>
          <Link to="/" className="back-link">← К списку задач</Link>
        </div>

        <form onSubmit={handleSubmit} className="add-todo-form">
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
            <StatusDropdown
              value={status}
              onChange={setStatus}
              taskId={null}
            />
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

export default AddTodoPage
