import axios from 'axios'

// 模拟API延迟
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 模拟数据存储（实际应用中应该连接真实后端）
let projectsData = [
  {
    id: '1',
    title: '个人网站重构',
    description: '使用React和现代设计系统重构个人作品集网站',
    category: '开发',
    status: 'active',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    tasks: [
      { id: '1', title: '设计系统搭建', completed: true },
      { id: '2', title: '组件开发', completed: true },
      { id: '3', title: '内容填充', completed: false }
    ]
  },
  {
    id: '2',
    title: '移动应用设计',
    description: '为本地咖啡店设计移动点餐应用',
    category: '设计',
    status: 'planning',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    tasks: [
      { id: '1', title: '用户调研', completed: false },
      { id: '2', title: '原型设计', completed: false }
    ]
  },
  {
    id: '3',
    title: '数据可视化项目',
    description: '创建交互式数据仪表板展示销售数据',
    category: '开发',
    status: 'active',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    tasks: [
      { id: '1', title: '数据收集', completed: true },
      { id: '2', title: '图表实现', completed: true },
      { id: '3', title: '交互优化', completed: false }
    ]
  }
]

let inspirationsData = [
  {
    id: '1',
    title: '暗色主题设计系统',
    content: '创建一个具有科技感的暗色主题设计系统，使用渐变和玻璃态效果',
    tags: '设计,UI,主题',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    title: '微交互动画库',
    content: '收集和整理各种微交互动画效果，用于提升用户体验',
    tags: '动画,UX,交互',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    title: '响应式布局方案',
    content: '研究最新的响应式设计模式和最佳实践',
    tags: '响应式,布局,设计',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  }
]

// 创建axios实例（实际应用中配置真实API地址）
const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 可以在这里添加token等认证信息
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// 项目相关API
export const getProjects = async () => {
  await delay(300)
  return [...projectsData]
}

export const getProject = async (id) => {
  await delay(200)
  const project = projectsData.find(p => p.id === id)
  if (!project) throw new Error('Project not found')
  return { ...project }
}

export const createProject = async (projectData) => {
  await delay(400)
  const newProject = {
    id: Date.now().toString(),
    ...projectData,
    status: projectData.status || 'planning',
    createdAt: projectData.createdAt || new Date().toISOString(),
    tasks: projectData.tasks || []
  }
  projectsData.push(newProject)
  return { ...newProject }
}

export const updateProject = async (id, updates) => {
  await delay(400)
  const index = projectsData.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Project not found')
  projectsData[index] = { ...projectsData[index], ...updates }
  return { ...projectsData[index] }
}

export const deleteProject = async (id) => {
  await delay(300)
  const index = projectsData.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Project not found')
  projectsData.splice(index, 1)
  return { success: true }
}

// 灵感相关API
export const getInspirations = async () => {
  await delay(300)
  return [...inspirationsData]
}

export const getInspiration = async (id) => {
  await delay(200)
  const inspiration = inspirationsData.find(i => i.id === id)
  if (!inspiration) throw new Error('Inspiration not found')
  return { ...inspiration }
}

export const createInspiration = async (inspirationData) => {
  await delay(400)
  const newInspiration = {
    id: Date.now().toString(),
    ...inspirationData,
    createdAt: inspirationData.createdAt || new Date().toISOString()
  }
  inspirationsData.push(newInspiration)
  return { ...newInspiration }
}

export const updateInspiration = async (id, updates) => {
  await delay(400)
  const index = inspirationsData.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Inspiration not found')
  inspirationsData[index] = { ...inspirationsData[index], ...updates }
  return { ...inspirationsData[index] }
}

export const deleteInspiration = async (id) => {
  await delay(300)
  const index = inspirationsData.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Inspiration not found')
  inspirationsData.splice(index, 1)
  return { success: true }
}

// 默认导出所有API方法
export default {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getInspirations,
  getInspiration,
  createInspiration,
  updateInspiration,
  deleteInspiration
}

