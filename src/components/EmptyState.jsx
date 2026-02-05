import '../styles/EmptyState.css'

const EmptyState = ({ activeTab }) => {
  const getMessage = () => {
    switch (activeTab) {
      case 'all':
        return 'Нет задач'
      case 'active':
        return 'Нет активных задач'
      case 'completed':
        return 'Нет выполненных задач'
      default:
        return 'Нет задач'
    }
  }

  return (
    <div className="empty-state">
      <div className="empty-state-icon">📋</div>
      <div className="empty-state-text">{getMessage()}</div>
    </div>
  )
}

export default EmptyState
