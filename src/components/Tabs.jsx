import '../styles/Tabs.css'

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tabs-container">
      <button 
        className={`tab ${activeTab === 'all' ? 'active' : ''}`}
        onClick={() => setActiveTab('all')}
      >
        Все задачи
      </button>
      <button 
        className={`tab ${activeTab === 'active' ? 'active' : ''}`}
        onClick={() => setActiveTab('active')}
      >
        Активные задачи
      </button>
      <button 
        className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
        onClick={() => setActiveTab('completed')}
      >
        Выполненные задачи
      </button>
    </div>
  )
}

export default Tabs
