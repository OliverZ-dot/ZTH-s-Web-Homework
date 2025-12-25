import { TrendingUp, Calendar, Award, Target } from 'lucide-react'
import './StatsPanel.css'

function StatsPanel({ stats, projects, inspirations }) {
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const completionRate = projects.length > 0 
    ? Math.round((completedProjects / projects.length) * 100) 
    : 0

  const recentProjects = projects
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const categoryStats = projects.reduce((acc, project) => {
    const category = project.category || '未分类'
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="stats-panel">
      <div className="panel-header">
        <h1 className="panel-title">数据统计</h1>
        <p className="panel-subtitle">了解你的工作进展和趋势</p>
      </div>

      <div className="stats-overview">
        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(99, 102, 241, 0.2)' }}>
            <Target size={24} />
          </div>
          <div className="overview-content">
            <div className="overview-value">{stats.totalProjects}</div>
            <div className="overview-label">总项目数</div>
            <div className="overview-change positive">
              <TrendingUp size={14} />
              <span>持续增长</span>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
            <Award size={24} />
          </div>
          <div className="overview-content">
            <div className="overview-value">{completionRate}%</div>
            <div className="overview-label">完成率</div>
            <div className="overview-change positive">
              <TrendingUp size={14} />
              <span>表现优秀</span>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(139, 92, 246, 0.2)' }}>
            <Calendar size={24} />
          </div>
          <div className="overview-content">
            <div className="overview-value">{stats.totalInspirations}</div>
            <div className="overview-label">灵感收集</div>
            <div className="overview-change positive">
              <TrendingUp size={14} />
              <span>创意丰富</span>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-details">
        <div className="detail-section">
          <h2 className="section-title">项目分类</h2>
          <div className="category-list">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="category-item">
                <div className="category-info">
                  <span className="category-name">{category}</span>
                  <span className="category-count">{count} 个项目</span>
                </div>
                <div className="category-bar">
                  <div 
                    className="category-fill"
                    style={{ 
                      width: `${(count / projects.length) * 100}%`,
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h2 className="section-title">最近项目</h2>
          <div className="recent-list">
            {recentProjects.length > 0 ? (
              recentProjects.map(project => (
                <div key={project.id} className="recent-item">
                  <div className="recent-info">
                    <h3 className="recent-title">{project.title}</h3>
                    <span className="recent-date">
                      {new Date(project.createdAt).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <div 
                    className="recent-status"
                    style={{
                      background: project.status === 'active' ? 'rgba(16, 185, 129, 0.2)' :
                                 project.status === 'completed' ? 'rgba(99, 102, 241, 0.2)' :
                                 'rgba(107, 114, 128, 0.2)',
                      color: project.status === 'active' ? '#10b981' :
                            project.status === 'completed' ? '#6366f1' :
                            '#6b7280'
                    }}
                  >
                    {project.status === 'active' ? '进行中' :
                     project.status === 'completed' ? '已完成' :
                     project.status === 'planning' ? '规划中' : '已暂停'}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <p>还没有项目数据</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsPanel

