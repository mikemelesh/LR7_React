import { useState, useEffect, useRef } from 'react'
import '../styles/StatusDropdown.css'

const STATUS_OPTIONS = {
  active: { label: 'Активная задача', color: 'active' },
  completed: { label: 'Задача выполнена', color: 'completed' },
  cancelled: { label: 'Задача отменена', color: 'cancelled' }
}

const StatusDropdown = ({ value, onChange, taskId }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleStatusChange = (newStatus) => {
    onChange(newStatus)
    setIsOpen(false)
  }

  return (
    <div className="status-dropdown" ref={dropdownRef}>
      <button 
        className={`status-button ${value} ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {STATUS_OPTIONS[value].label}
      </button>
      {isOpen && (
        <div className="status-dropdown-menu">
          {Object.entries(STATUS_OPTIONS).map(([key, option]) => (
            <div
              key={key}
              className={`status-option ${key}`}
              onClick={() => handleStatusChange(key)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StatusDropdown
