import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ProjectBoard from './components/ProjectBoard'
import InspirationGallery from './components/InspirationGallery'
import StatsPanel from './components/StatsPanel'
import './App.css'

function AppContent() {
  const location = useLocation()
  const [activeView, setActiveView] = useState('dashboard')
  const [projects, setProjects] = useState([])
  const [inspirations, setInspirations] = useState([])
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    totalInspirations: 0,
    completedTasks: 0
  })

  // 从API加载数据
  useEffect(() => {
    loadData()
  }, [])

  // 根据路由更新activeView
  useEffect(() => {
    const path = location.pathname.replace('/', '') || 'dashboard'
    setActiveView(path)
  }, [location])

  const loadData = async () => {
    try {
      const { default: api } = await import('./services/api')
      const [projectsData, inspirationsData] = await Promise.all([
        api.getProjects(),
        api.getInspirations()
      ])
      setProjects(projectsData)
      setInspirations(inspirationsData)
      updateStats(projectsData, inspirationsData)
    } catch (error) {
      console.error('加载数据失败:', error)
    }
  }

  const updateStats = (projectsData, inspirationsData) => {
    const activeProjects = projectsData.filter(p => p.status === 'active').length
    const completedTasks = projectsData.reduce((sum, p) => 
      sum + (p.tasks?.filter(t => t.completed).length || 0), 0
    )
    
    setStats({
      totalProjects: projectsData.length,
      activeProjects,
      totalInspirations: inspirationsData.length,
      completedTasks
    })
  }

  const handleAddProject = async (projectData) => {
    try {
      const { default: api } = await import('./services/api')
      const newProject = await api.createProject(projectData)
      setProjects([...projects, newProject])
      updateStats([...projects, newProject], inspirations)
    } catch (error) {
      console.error('创建项目失败:', error)
    }
  }

  const handleUpdateProject = async (id, updates) => {
    try {
      const { default: api } = await import('./services/api')
      const updated = await api.updateProject(id, updates)
      setProjects(projects.map(p => p.id === id ? updated : p))
      updateStats(projects.map(p => p.id === id ? updated : p), inspirations)
    } catch (error) {
      console.error('更新项目失败:', error)
    }
  }

  const handleDeleteProject = async (id) => {
    try {
      const { default: api } = await import('./services/api')
      await api.deleteProject(id)
      setProjects(projects.filter(p => p.id !== id))
      updateStats(projects.filter(p => p.id !== id), inspirations)
    } catch (error) {
      console.error('删除项目失败:', error)
    }
  }

  const handleAddInspiration = async (inspirationData) => {
    try {
      const { default: api } = await import('./services/api')
      const newInspiration = await api.createInspiration(inspirationData)
      setInspirations([...inspirations, newInspiration])
      updateStats(projects, [...inspirations, newInspiration])
    } catch (error) {
      console.error('添加灵感失败:', error)
    }
  }

  const handleDeleteInspiration = async (id) => {
    try {
      const { default: api } = await import('./services/api')
      await api.deleteInspiration(id)
      setInspirations(inspirations.filter(i => i.id !== id))
      updateStats(projects, inspirations.filter(i => i.id !== id))
    } catch (error) {
      console.error('删除灵感失败:', error)
    }
  }

  return (
    <div className="app">
      <Header />
      <div className="app-container">
        <Sidebar 
          activeView={activeView} 
          onViewChange={setActiveView}
          stats={stats}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route 
              path="/dashboard" 
              element={
                <Dashboard 
                  projects={projects}
                  inspirations={inspirations}
                  stats={stats}
                  onAddProject={handleAddProject}
                  onAddInspiration={handleAddInspiration}
                />
              } 
            />
            <Route 
              path="/projects" 
              element={
                <ProjectBoard 
                  projects={projects}
                  onAddProject={handleAddProject}
                  onUpdateProject={handleUpdateProject}
                  onDeleteProject={handleDeleteProject}
                />
              } 
            />
            <Route 
              path="/inspirations" 
              element={
                <InspirationGallery 
                  inspirations={inspirations}
                  onAddInspiration={handleAddInspiration}
                  onDeleteInspiration={handleDeleteInspiration}
                />
              } 
            />
            <Route 
              path="/stats" 
              element={
                <StatsPanel 
                  stats={stats}
                  projects={projects}
                  inspirations={inspirations}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

