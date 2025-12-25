import { LayoutDashboard, FolderKanban, Lightbulb, BarChart3 } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Sidebar.css'

function Sidebar({ activeView, onViewChange, stats }) {
  const navigate = useNavigate()
  const location = useLocation()
  
  const menuItems = [
    { id: 'dashboard', label: '仪表板', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'projects', label: '项目', icon: FolderKanban, path: '/projects' },
    { id: 'inspirations', label: '灵感', icon: Lightbulb, path: '/inspirations' },
    { id: 'stats', label: '统计', icon: BarChart3, path: '/stats' }
  ]

  const handleNavigation = (item) => {
    navigate(item.path)
    onViewChange(item.id)
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || activeView === item.id
          
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => handleNavigation(item)}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{item.label}</span>
              {isActive && <div className="active-indicator" />}
            </button>
          )
        })}
      </nav>
      
      <div className="sidebar-stats">
        <div className="stat-card">
          <div className="stat-value">{stats.totalProjects}</div>
          <div className="stat-label">项目总数</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalInspirations}</div>
          <div className="stat-label">灵感收集</div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

