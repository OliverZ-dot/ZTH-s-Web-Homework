import { useState } from 'react'
import { Plus, TrendingUp, Clock, CheckCircle2, FolderKanban, Lightbulb } from 'lucide-react'
import ProjectCard from './ProjectCard'
import InspirationCard from './InspirationCard'
import Modal from './Modal'
import './Dashboard.css'

function Dashboard({ projects, inspirations, stats, onAddProject, onAddInspiration }) {
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [showInspirationModal, setShowInspirationModal] = useState(false)

  const recentProjects = projects.slice(0, 4)
  const recentInspirations = inspirations.slice(0, 6)

  const handleSubmitProject = (data) => {
    onAddProject(data)
    setShowProjectModal(false)
  }

  const handleSubmitInspiration = (data) => {
    onAddInspiration(data)
    setShowInspirationModal(false)
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">欢迎回来</h1>
          <p className="dashboard-subtitle">继续你的创意之旅</p>
        </div>
        <div className="dashboard-actions">
          <button 
            className="btn-primary"
            onClick={() => setShowProjectModal(true)}
          >
            <Plus size={18} />
            <span>新建项目</span>
          </button>
          <button 
            className="btn-secondary"
            onClick={() => setShowInspirationModal(true)}
          >
            <Plus size={18} />
            <span>记录灵感</span>
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.2)' }}>
            <FolderKanban size={24} />
          </div>
          <div className="stat-info">
            <div className="stat-number">{stats.totalProjects}</div>
            <div className="stat-text">总项目数</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <div className="stat-number">{stats.activeProjects}</div>
            <div className="stat-text">进行中</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.2)' }}>
            <Lightbulb size={24} />
          </div>
          <div className="stat-info">
            <div className="stat-number">{stats.totalInspirations}</div>
            <div className="stat-text">灵感收集</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon" style={{ background: 'rgba(236, 72, 153, 0.2)' }}>
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <div className="stat-number">{stats.completedTasks}</div>
            <div className="stat-text">已完成任务</div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">最近项目</h2>
            <button className="section-link">查看全部</button>
          </div>
          <div className="projects-grid">
            {recentProjects.length > 0 ? (
              recentProjects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="empty-state">
                <p>还没有项目，创建一个开始吧！</p>
              </div>
            )}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">最新灵感</h2>
            <button className="section-link">查看全部</button>
          </div>
          <div className="inspirations-grid">
            {recentInspirations.length > 0 ? (
              recentInspirations.map(inspiration => (
                <InspirationCard key={inspiration.id} inspiration={inspiration} />
              ))
            ) : (
              <div className="empty-state">
                <p>记录你的第一个灵感吧！</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {showProjectModal && (
        <Modal
          title="新建项目"
          onClose={() => setShowProjectModal(false)}
          onSubmit={handleSubmitProject}
          fields={[
            { name: 'title', label: '项目名称', type: 'text', required: true },
            { name: 'description', label: '项目描述', type: 'textarea', required: false },
            { name: 'category', label: '分类', type: 'text', required: false }
          ]}
        />
      )}

      {showInspirationModal && (
        <Modal
          title="记录灵感"
          onClose={() => setShowInspirationModal(false)}
          onSubmit={handleSubmitInspiration}
          fields={[
            { name: 'title', label: '灵感标题', type: 'text', required: true },
            { name: 'content', label: '详细内容', type: 'textarea', required: false },
            { name: 'tags', label: '标签', type: 'text', required: false, placeholder: '用逗号分隔' }
          ]}
        />
      )}
    </div>
  )
}

export default Dashboard

