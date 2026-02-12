import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'

const InteriorDashboard = () => {
  const navigate = useNavigate()
  const userName = localStorage.getItem('userName') || 'Designer'

  // Mock data for interior designer
  const [projects] = useState([
    {
      id: 1,
      name: 'Luxury Apartment Design',
      client: 'Anjali Verma',
      type: 'Residential Interior',
      status: 'In Progress',
      progress: 60,
      budget: '₹12,00,000',
      location: 'Mumbai',
      rooms: ['Living Room', 'Master Bedroom', 'Kitchen', 'Dining'],
      style: 'Contemporary',
      deadline: '2025-12-15',
    },
    {
      id: 2,
      name: 'Boutique Store Interior',
      client: 'Fashion Hub Pvt Ltd',
      type: 'Commercial Interior',
      status: 'Design Phase',
      progress: 30,
      budget: '₹18,00,000',
      location: 'Delhi',
      rooms: ['Display Area', 'Trial Rooms', 'Billing Counter'],
      style: 'Modern Minimalist',
      deadline: '2025-11-30',
    },
    {
      id: 3,
      name: 'Villa Complete Interiors',
      client: 'Rajesh Khanna',
      type: 'Residential Interior',
      status: 'Materials Selection',
      progress: 45,
      budget: '₹25,00,000',
      location: 'Bangalore',
      rooms: ['4 Bedrooms', 'Living', 'Dining', 'Kitchen', 'Study'],
      style: 'Luxury Classic',
      deadline: '2026-01-20',
    },
  ])

  const [leads] = useState([
    {
      id: 1,
      name: 'Priya Sharma',
      project: 'Office Interior',
      budget: '₹15,00,000',
      location: 'Pune',
      status: 'New',
      date: '2025-11-02',
    },
    {
      id: 2,
      name: 'Amit Desai',
      project: '3BHK Apartment',
      budget: '₹8,00,000',
      location: 'Ahmedabad',
      status: 'Contacted',
      date: '2025-11-01',
    },
  ])

  const [portfolio] = useState([
    {
      id: 1,
      name: 'Modern Living Room',
      category: 'Residential',
      image: '🛋️',
      description: 'Contemporary living space with minimalist furniture',
    },
    {
      id: 2,
      name: 'Luxury Bedroom Suite',
      category: 'Residential',
      image: '🛏️',
      description: 'Elegant master bedroom with walk-in wardrobe',
    },
    {
      id: 3,
      name: 'Restaurant Interior',
      category: 'Commercial',
      image: '🍽️',
      description: 'Fine dining restaurant with ambient lighting',
    },
    {
      id: 4,
      name: 'Modern Kitchen',
      category: 'Residential',
      image: '🍳',
      description: 'Modular kitchen with smart storage solutions',
    },
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-100 text-blue-700'
      case 'Design Phase':
        return 'bg-purple-100 text-purple-700'
      case 'Materials Selection':
        return 'bg-yellow-100 text-yellow-700'
      case 'Completed':
        return 'bg-green-100 text-green-700'
      case 'New':
        return 'bg-green-100 text-green-700'
      case 'Contacted':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="glass-card p-8 rounded-3xl shadow-architectural mb-8 fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-architectural text-primary mb-2">
                Welcome back, {userName}! 🎨
              </h1>
              <p className="text-gray-600">Transform spaces, create experiences</p>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-5xl">
                🎨
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
            <div className="text-3xl mb-2">🏠</div>
            <div className="text-2xl font-bold text-primary">{projects.length}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
            <div className="text-3xl mb-2">👥</div>
            <div className="text-2xl font-bold text-primary">{leads.length}</div>
            <div className="text-sm text-gray-600">New Leads</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-primary">4.9</div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-primary">₹55L</div>
            <div className="text-sm text-gray-600">Total Earnings</div>
          </div>
        </div>

        {/* Current Projects */}
        <div className="glass-card p-8 rounded-3xl shadow-architectural mb-8 fade-in">
          <h2 className="text-2xl font-bold text-primary mb-6">Current Projects</h2>
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all cursor-pointer"
                onClick={() => navigate(`/project/${project.id}`)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{project.name}</h3>
                    <p className="text-gray-600">
                      👤 Client: {project.client} • 📍 {project.location}
                    </p>
                    <p className="text-gray-600">🎨 Style: {project.style}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-600">Budget</div>
                    <div className="font-bold text-primary">{project.budget}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Deadline</div>
                    <div className="font-bold text-primary">{project.deadline}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Rooms/Spaces</div>
                    <div className="font-bold text-primary">{project.rooms.length}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Progress</div>
                    <div className="font-bold text-primary">{project.progress}%</div>
                  </div>
                </div>

                {/* Rooms */}
                <div className="mb-4">
                  <div className="text-xs text-gray-600 mb-2">Spaces:</div>
                  <div className="flex flex-wrap gap-2">
                    {project.rooms.map((room, idx) => (
                      <span key={idx} className="bg-blueprint px-3 py-1 rounded-full text-xs font-medium text-primary">
                        {room}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Project Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* New Leads */}
          <div className="glass-card p-8 rounded-3xl shadow-architectural fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">New Leads</h2>
              <button className="text-accent hover:underline text-sm font-medium">View All →</button>
            </div>
            <div className="space-y-4">
              {leads.map((lead) => (
                <div key={lead.id} className="bg-white p-4 rounded-xl shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-primary">{lead.name}</h3>
                      <p className="text-sm text-gray-600">{lead.project}</p>
                      <p className="text-sm text-gray-600">📍 {lead.location}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t">
                    <span className="text-sm text-gray-600">Budget: {lead.budget}</span>
                    <button
                      onClick={() => navigate('/projects')}
                      style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
                      className="px-4 py-2 rounded-lg text-xs font-semibold hover:scale-105 transition-transform"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Showcase */}
          <div className="glass-card p-8 rounded-3xl shadow-architectural fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">Portfolio</h2>
              <button
                onClick={() => navigate('/profile')}
                className="text-accent hover:underline text-sm font-medium"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {portfolio.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow hover:scale-105 transition-transform cursor-pointer">
                  <div className="text-6xl mb-2 text-center">{item.image}</div>
                  <h3 className="font-bold text-primary text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-600">{item.description}</p>
                  <span className="inline-block mt-2 px-2 py-1 bg-accent text-white rounded-full text-xs">
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InteriorDashboard
