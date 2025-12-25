import { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import ProjectCard from './ProjectCard'
import Modal from './Modal'
import './ProjectBoard.css'

function ProjectBoard({ projects, onAddProject, onUpdateProject, onDeleteProject }) {
  const [showModal, setShowModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleSubmit = (data) => {
    onAddProject({
      ...data,
      status: 'planning',
      createdAt: new Date().toISOString(),
      tasks: []
    })
    setShowModal(false)
  }

  return (
    <div className="project-board">
      <div className="board-header">
        <div>
          <h1 className="board-title">项目管理</h1>
          <p className="board-subtitle">管理和追踪你的所有项目</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>新建项目</span>
        </button>
      </div>

      <div className="board-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="搜索项目..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <Filter size={18} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">全部状态</option>
            <option value="planning">规划中</option>
            <option value="active">进行中</option>
            <option value="paused">已暂停</option>
            <option value="completed">已完成</option>
          </select>
        </div>
      </div>

      <div className="projects-container">
        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{searchTerm || filterStatus !== 'all' ? '没有找到匹配的项目' : '还没有项目，创建一个开始吧！'}</p>
          </div>
        )}
      </div>

      {showModal && (
        <Modal
          title="新建项目"
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
          fields={[
            { name: 'title', label: '项目名称', type: 'text', required: true },
            { name: 'description', label: '项目描述', type: 'textarea', required: false },
            { name: 'category', label: '分类', type: 'text', required: false }
          ]}
        />
      )}
    </div>
  )
}

export default ProjectBoard

