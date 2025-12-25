import { Sparkles } from 'lucide-react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <Sparkles className="logo-icon" />
          <span className="logo-text">创意空间</span>
        </div>
        <div className="header-actions">
          <div className="user-avatar">
            <span>U</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

