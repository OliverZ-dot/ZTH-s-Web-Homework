import { Calendar, Tag, MoreVertical } from 'lucide-react'
import './ProjectCard.css'

function ProjectCard({ project }) {
  const statusColors = {
    active: '#10b981',
    planning: '#f59e0b',
    completed: '#6366f1',
    paused: '#6b7280'
  }

  const statusLabels = {
    active: '进行中',
    planning: '规划中',
    completed: '已完成',
    paused: '已暂停'
  }

  return (
    <div className="project-card">
      <div className="project-card-header">
        <h3 className="project-title">{project.title}</h3>
        <button className="project-menu">
          <MoreVertical size={18} />
        </button>
      </div>
      
      {project.description && (
        <p className="project-description">{project.description}</p>
      )}
      
      <div className="project-meta">
        {project.category && (
          <div className="project-tag">
            <Tag size={14} />
            <span>{project.category}</span>
          </div>
        )}
        <div 
          className="project-status"
          style={{ 
            background: `${statusColors[project.status] || statusColors.active}20`,
            color: statusColors[project.status] || statusColors.active
          }}
        >
          {statusLabels[project.status] || statusLabels.active}
        </div>
      </div>
      
      {project.tasks && project.tasks.length > 0 && (
        <div className="project-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${(project.tasks.filter(t => t.completed).length / project.tasks.length) * 100}%`,
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)'
              }}
            />
          </div>
          <span className="progress-text">
            {project.tasks.filter(t => t.completed).length} / {project.tasks.length} 任务完成
          </span>
        </div>
      )}
      
      {project.createdAt && (
        <div className="project-date">
          <Calendar size={14} />
          <span>{new Date(project.createdAt).toLocaleDateString('zh-CN')}</span>
        </div>
      )}
    </div>
  )
}

export default ProjectCard

