import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import ChatComponent from '../components/ChatComponent'
import { useNavigate } from 'react-router-dom'

// Mock data
const mockArchitects = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    specialization: 'Residential Architecture',
    experience: 12,
    rating: 4.8,
    projects: 45,
    bio: 'Award-winning architect specializing in sustainable residential designs with a focus on modern aesthetics and functionality.',
    location: 'Mumbai',
    fee: 150000,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    specialization: 'Commercial Architecture',
    experience: 8,
    rating: 4.9,
    projects: 32,
    bio: 'Expert in commercial spaces and office design. Known for creating innovative workspaces that boost productivity.',
    location: 'Bangalore',
    fee: 120000,
  },
  {
    id: 3,
    name: 'Amit Patel',
    specialization: 'Interior Design',
    experience: 15,
    rating: 4.7,
    projects: 68,
    bio: 'Renowned interior architect with expertise in luxury homes and contemporary design solutions.',
    location: 'Delhi',
    fee: 180000,
  },
]

const UserDashboard = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('findArchitects')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [selectedArchitect, setSelectedArchitect] = useState(null)
  const [showArchitectProfile, setShowArchitectProfile] = useState(false)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [showNewProjectForm, setShowNewProjectForm] = useState(false)
  const [feedbackReason, setFeedbackReason] = useState('')
  
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Dream Villa',
      status: 'In Progress',
      architect: 'Rajesh Kumar',
      progress: 45,
      budget: 5000000,
    },
    {
      id: 2,
      name: 'Office Renovation',
      status: 'Waiting for Architect',
      architect: null,
      progress: 0,
      budget: 2000000,
    },
  ])

  const [newProject, setNewProject] = useState({
    name: '',
    location: '',
    siteArea: '',
    budget: '',
    style: 'modern',
    description: '',
  })

  const userName = localStorage.getItem('userName') || 'User'

  const handleViewProfile = (architect) => {
    setSelectedArchitect(architect)
    setShowArchitectProfile(true)
  }

  const handleFindAnother = () => {
    setShowFeedbackModal(true)
    setShowArchitectProfile(false)
  }

  const handleSubmitFeedback = () => {
    console.log('Feedback:', feedbackReason)
    setShowFeedbackModal(false)
    setFeedbackReason('')
  }

  const handleCreateProject = (e) => {
    e.preventDefault()
    const project = {
      id: projects.length + 1,
      name: newProject.name,
      status: 'Pending Payment',
      architect: null,
      progress: 0,
      budget: parseInt(newProject.budget),
      details: newProject,
    }
    setProjects([...projects, project])
    setNewProject({
      name: '',
      location: '',
      siteArea: '',
      budget: '',
      style: 'modern',
      description: '',
    })
    setShowNewProjectForm(false)
    alert('Project created! Please pay consultation fee to proceed.')
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'findArchitects':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary text-architectural">
              Find Your Perfect Architect
            </h2>
            <p className="text-gray-600">
              Browse through our curated list of expert architects sorted by rating and experience
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockArchitects.map((architect) => (
                <div
                  key={architect.id}
                  className="glass-card p-6 rounded-2xl shadow-architectural hover:scale-105 transition-transform fade-in"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {architect.name.charAt(0)}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-yellow-500">
                        <span className="text-xl font-bold mr-1">★</span>
                        <span className="text-lg font-semibold">{architect.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500">{architect.projects} projects</p>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-primary mb-2">{architect.name}</h3>
                  <p className="text-sm text-accent font-medium mb-2">{architect.specialization}</p>
                  <p className="text-sm text-gray-600 mb-1">📍 {architect.location}</p>
                  <p className="text-sm text-gray-600 mb-3">🎓 {architect.experience} years experience</p>
                  <p className="text-lg font-bold text-primary mb-4">
                    ₹{architect.fee.toLocaleString('en-IN')} <span className="text-sm font-normal text-gray-500">consultation</span>
                  </p>

                  <button
                    onClick={() => handleViewProfile(architect)}
                    className="w-full bg-gradient-to-r from-primary to-accent text-white py-2 rounded-lg font-semibold hover:scale-105 transition-transform btn-hover"
                  >
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        )

      case 'myProjects':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-primary text-architectural">My Projects</h2>
              <button
                onClick={() => setShowNewProjectForm(true)}
                className="bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
              >
                + Create New Project
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="glass-card p-6 rounded-2xl shadow-architectural fade-in"
                >
                  <h3 className="text-xl font-bold text-primary mb-2">{project.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Status:</span>
                      <span className={`font-semibold ${
                        project.status === 'In Progress' ? 'text-green-600' :
                        project.status === 'Completed' ? 'text-blue-600' :
                        'text-yellow-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Architect:</span>
                      <span className="font-medium">{project.architect || 'Not Assigned'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-bold text-primary">
                        ₹{project.budget.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {project.progress > 0 && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => navigate(`/project/${project.id}`)}
                    className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-accent transition-colors"
                  >
                    View Details
                  </button>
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
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-gray-600">Let's continue building your dream project</p>
        </div>

        {/* Content Area */}
        <div className="fade-in">{renderContent()}</div>
      </div>

      {/* Architect Profile Modal */}
      {showArchitectProfile && selectedArchitect && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {selectedArchitect.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary">{selectedArchitect.name}</h2>
                  <p className="text-accent font-medium">{selectedArchitect.specialization}</p>
                </div>
              </div>
              <button
                onClick={() => setShowArchitectProfile(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between p-4 bg-blueprint rounded-xl">
                <div className="flex items-center text-yellow-500">
                  <span className="text-3xl font-bold mr-2">★</span>
                  <span className="text-2xl font-semibold">{selectedArchitect.rating}</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{selectedArchitect.projects}</p>
                  <p className="text-sm text-gray-600">Completed Projects</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{selectedArchitect.experience}</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-primary mb-2">About</h3>
                <p className="text-gray-600">{selectedArchitect.bio}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg text-primary mb-2">Location</h3>
                <p className="text-gray-600">📍 {selectedArchitect.location}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg text-primary mb-2">Consultation Fee</h3>
                <p className="text-2xl font-bold text-accent">
                  ₹{selectedArchitect.fee.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => alert('Message feature coming soon!')}
                className="flex-1 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
              >
                Message Architect
              </button>
              <button
                onClick={handleFindAnother}
                className="flex-1 border-2 border-primary text-primary py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-colors"
              >
                Find Another
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Help Us Improve</h2>
            <p className="text-gray-600 mb-4">Why are you looking for another architect?</p>
            
            <textarea
              value={feedbackReason}
              onChange={(e) => setFeedbackReason(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent resize-none"
              rows="4"
              placeholder="Your feedback helps us serve you better..."
            />

            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleSubmitFeedback}
                className="flex-1 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
              >
                Submit
              </button>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Project Form Modal */}
      {showNewProjectForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 my-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Create New Project</h2>
            
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  placeholder="e.g., My Dream Home"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={newProject.location}
                  onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  placeholder="City, State"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Site Area (sq.ft)</label>
                  <input
                    type="number"
                    value={newProject.siteArea}
                    onChange={(e) => setNewProject({ ...newProject, siteArea: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                    placeholder="2000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget (₹)</label>
                  <input
                    type="number"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                    placeholder="5000000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Design Style</label>
                <select
                  value={newProject.style}
                  onChange={(e) => setNewProject({ ...newProject, style: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                >
                  <option value="modern">Modern Minimalist</option>
                  <option value="contemporary">Contemporary Classical</option>
                  <option value="sustainable">Sustainable Design</option>
                  <option value="industrial">Industrial Chic</option>
                  <option value="traditional">Traditional</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent resize-none"
                  rows="4"
                  placeholder="Tell us about your vision..."
                />
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
                <p className="text-sm text-yellow-800">
                  💰 <strong>Note:</strong> You'll need to pay a consultation fee before sharing site details with architects.
                </p>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                >
                  Create Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewProjectForm(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ArcAI Chat */}
      <ChatComponent isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} userRole="user" />
    </div>
  )
}

export default UserDashboard
