import { NavLink } from 'react-router-dom'
import '../styles/Header.css'

function Header() {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <NavLink
          to="/"
          className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
          end
        >
          Все задачи
        </NavLink>
        <NavLink
          to="/active"
          className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
        >
          Активные задачи
        </NavLink>
        <NavLink
          to="/completed"
          className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
        >
          Выполненные задачи
        </NavLink>
      </div>
    </header>
  )
}

export default Header
