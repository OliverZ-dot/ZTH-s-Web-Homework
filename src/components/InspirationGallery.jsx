import { useState } from 'react'
import { Plus, Search, Grid, List } from 'lucide-react'
import InspirationCard from './InspirationCard'
import Modal from './Modal'
import './InspirationGallery.css'

function InspirationGallery({ inspirations, onAddInspiration, onDeleteInspiration }) {
  const [showModal, setShowModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  const filteredInspirations = inspirations.filter(inspiration => {
    const searchLower = searchTerm.toLowerCase()
    return inspiration.title.toLowerCase().includes(searchLower) ||
           inspiration.content?.toLowerCase().includes(searchLower) ||
           inspiration.tags?.toLowerCase().includes(searchLower)
  })

  const handleSubmit = (data) => {
    onAddInspiration({
      ...data,
      createdAt: new Date().toISOString()
    })
    setShowModal(false)
  }

  return (
    <div className="inspiration-gallery">
      <div className="gallery-header">
        <div>
          <h1 className="gallery-title">灵感收集</h1>
          <p className="gallery-subtitle">记录和整理你的创意想法</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>记录灵感</span>
        </button>
      </div>

      <div className="gallery-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="搜索灵感..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <Grid size={18} />
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      <div className={`inspirations-container ${viewMode}`}>
        {filteredInspirations.length > 0 ? (
          <div className={`inspirations-grid ${viewMode}`}>
            {filteredInspirations.map(inspiration => (
              <InspirationCard key={inspiration.id} inspiration={inspiration} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{searchTerm ? '没有找到匹配的灵感' : '记录你的第一个灵感吧！'}</p>
          </div>
        )}
      </div>

      {showModal && (
        <Modal
          title="记录灵感"
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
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

export default InspirationGallery

