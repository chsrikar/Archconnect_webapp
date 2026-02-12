import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import ChatComponent from '../components/ChatComponent'
import { useNavigate } from 'react-router-dom'

// Mock data
const mockClientProjects = [
  {
    id: 1,
    clientName: 'Anita Desai',
    projectName: 'Luxury Villa',
    location: 'Pune',
    budget: 8000000,
    siteArea: 3500,
    style: 'Contemporary Classical',
    complexity: 'Medium',
    description: 'Looking for a spacious villa with modern amenities and classic architecture.',
    consultationFee: 200000,
  },
  {
    id: 2,
    clientName: 'Vikram Singh',
    projectName: 'Farmhouse',
    location: 'Lonavala',
    budget: 12000000,
    siteArea: 5000,
    style: 'Sustainable Design',
    complexity: 'Complex',
    description: 'Eco-friendly farmhouse with rainwater harvesting and solar panels.',
    consultationFee: 250000,
  },
  {
    id: 3,
    clientName: 'Meera Kapoor',
    projectName: 'Apartment Renovation',
    location: 'Mumbai',
    budget: 3000000,
    siteArea: 1200,
    style: 'Modern Minimalist',
    complexity: 'Easy',
    description: '2BHK apartment interior redesign with space optimization.',
    consultationFee: 80000,
  },
]

const ArchitectDashboard = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('findClients')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [filterComplexity, setFilterComplexity] = useState('all')
  const [sortBy, setSortBy] = useState('budget')
  
  const [ongoingProjects, setOngoingProjects] = useState([
    {
      id: 1,
      projectName: 'Dream Villa',
      clientName: 'Rajesh Mehta',
      status: 'Design Phase',
      progress: 45,
      budget: 5000000,
      startDate: '2025-01-15',
      materials: 'Steel, Concrete, Glass',
      nextMilestone: 'Foundation Approval',
    },
    {
      id: 2,
      projectName: 'Corporate Office',
      clientName: 'TechCorp Pvt Ltd',
      status: 'Construction',
      progress: 70,
      budget: 15000000,
      startDate: '2024-11-01',
      materials: 'Aluminum, Wood, Marble',
      nextMilestone: 'Interior Completion',
    },
  ])

  const userName = localStorage.getItem('userName') || 'Architect'

  const handleAcceptProject = (project) => {
    const newProject = {
      id: ongoingProjects.length + 1,
      projectName: project.projectName,
      clientName: project.clientName,
      status: 'Planning',
      progress: 5,
      budget: project.budget,
      startDate: new Date().toISOString().split('T')[0],
      materials: 'TBD',
      nextMilestone: 'Client Meeting',
    }
    setOngoingProjects([...ongoingProjects, newProject])
    alert(`Project "${project.projectName}" accepted! Client will be notified.`)
  }

  const getSortedProjects = () => {
    let filtered = mockClientProjects
    
    if (filterComplexity !== 'all') {
      filtered = filtered.filter(p => p.complexity.toLowerCase() === filterComplexity)
    }

    return filtered.sort((a, b) => {
      if (sortBy === 'budget') return b.budget - a.budget
      if (sortBy === 'complexity') {
        const order = { easy: 1, medium: 2, complex: 3 }
        return order[a.complexity.toLowerCase()] - order[b.complexity.toLowerCase()]
      }
      return 0
    })
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'findClients':
        return (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold text-primary text-architectural">
                  Available Client Projects
                </h2>
                <p className="text-gray-600">Find and accept projects that match your expertise</p>
              </div>

              <div className="flex gap-3">
                <select
                  value={filterComplexity}
                  onChange={(e) => setFilterComplexity(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                >
                  <option value="all">All Complexity</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="complex">Complex</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                >
                  <option value="budget">Budget (High to Low)</option>
                  <option value="complexity">Complexity (Easy to Complex)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {getSortedProjects().map((project) => (
                <div
                  key={project.id}
                  className="glass-card p-6 rounded-2xl shadow-architectural hover:scale-102 transition-transform fade-in"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary">{project.projectName}</h3>
                      <p className="text-sm text-gray-600">by {project.clientName}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.complexity === 'Easy' ? 'bg-green-100 text-green-700' :
                      project.complexity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {project.complexity}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">📍 Location:</span>
                      <span className="font-medium">{project.location}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">💰 Budget:</span>
                      <span className="font-bold text-accent">₹{project.budget.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">📐 Site Area:</span>
                      <span className="font-medium">{project.siteArea} sq.ft</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">🎨 Style:</span>
                      <span className="font-medium">{project.style}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">💵 Your Fee:</span>
                      <span className="font-bold text-primary">₹{project.consultationFee.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>

                  <button
                    onClick={() => handleAcceptProject(project)}
                    className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
                  >
                    Accept Project
                  </button>
                </div>
              ))}
            </div>
          </div>
        )

      case 'ongoingProjects':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary text-architectural">
              Ongoing Projects
            </h2>
            <p className="text-gray-600">Manage and track your active projects</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ongoingProjects.map((project) => (
                <div
                  key={project.id}
                  className="glass-card p-6 rounded-2xl shadow-architectural fade-in"
                >
                  <h3 className="text-xl font-bold text-primary mb-2">{project.projectName}</h3>
                  <p className="text-sm text-gray-600 mb-4">Client: {project.clientName}</p>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-semibold text-accent">{project.status}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Started:</span>
                      <span className="font-medium">{new Date(project.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-bold text-primary">₹{project.budget.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Materials:</span>
                      <span className="font-medium text-xs">{project.materials}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Next Milestone:</span>
                      <span className="font-medium text-accent">{project.nextMilestone}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Overall Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => navigate(`/project/${project.id}`)}
                      className="bg-primary text-white py-2 rounded-lg font-medium hover:bg-accent transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => alert('Update feature coming soon!')}
                      className="border-2 border-primary text-primary py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
                    >
                      Update Progress
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="glass-card p-6 rounded-2xl shadow-architectural mb-8 fade-in">
          <h1 className="text-3xl font-bold text-primary text-architectural mb-2">
            Welcome, {userName}! 📐
          </h1>
          <p className="text-gray-600">Your architectural expertise dashboard</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">📋</div>
            <div className="text-2xl font-bold text-primary">{ongoingProjects.length}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-bold text-primary">23</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-primary">4.8</div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-primary">₹45L</div>
            <div className="text-sm text-gray-600">Earnings</div>
          </div>
        </div>

        {/* Content Area */}
        <div className="fade-in">{renderContent()}</div>
      </div>

      {/* ArcAI Chat */}
      <ChatComponent isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} userRole="architect" />
    </div>
  )
}

export default ArchitectDashboard
