import { Hash, Sparkles } from 'lucide-react'
import './InspirationCard.css'

function InspirationCard({ inspiration }) {
  const tags = inspiration.tags ? inspiration.tags.split(',').map(t => t.trim()).filter(Boolean) : []

  return (
    <div className="inspiration-card">
      <div className="inspiration-header">
        <Sparkles className="inspiration-icon" size={20} />
        <h3 className="inspiration-title">{inspiration.title}</h3>
      </div>
      
      {inspiration.content && (
        <p className="inspiration-content">{inspiration.content}</p>
      )}
      
      {tags.length > 0 && (
        <div className="inspiration-tags">
          {tags.map((tag, index) => (
            <span key={index} className="inspiration-tag">
              <Hash size={12} />
              {tag}
            </span>
          ))}
        </div>
      )}
      
      {inspiration.createdAt && (
        <div className="inspiration-date">
          {new Date(inspiration.createdAt).toLocaleDateString('zh-CN')}
        </div>
      )}
    </div>
  )
}

export default InspirationCard

