import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Projects = () => {
  const navigate = useNavigate()
  const userRole = localStorage.getItem('userRole') || 'user'

  // Mock projects data - would come from backend in real app
  const [projects, setProjects] = useState({
    user: [
      {
        id: 1,
        name: 'Dream Villa',
        type: 'Residential',
        status: 'In Progress',
        progress: 45,
        architect: 'Rajesh Kumar',
        architectId: 'arch_001',
        startDate: '2024-12-15',
        budget: '₹85,00,000',
        location: 'Mumbai, Maharashtra',
        description: 'Modern 3BHK villa with contemporary design',
        updates: [
          { date: '2025-01-15', message: 'Foundation work completed', by: 'Rajesh Kumar' },
          { date: '2025-02-01', message: 'First floor structure in progress', by: 'Rajesh Kumar' },
        ],
      },
      {
        id: 2,
        name: 'Office Renovation',
        type: 'Commercial',
        status: 'Waiting for Architect',
        progress: 0,
        architect: null,
        architectId: null,
        startDate: '2025-03-01',
        budget: '₹35,00,000',
        location: 'Bangalore, Karnataka',
        description: 'Complete office space renovation',
        updates: [],
      },
      {
        id: 3,
        name: 'Apartment Interior',
        type: 'Interior Design',
        status: 'Completed',
        progress: 100,
        architect: 'Priya Sharma',
        architectId: 'arch_002',
        startDate: '2024-08-10',
        budget: '₹15,00,000',
        location: 'Delhi, NCR',
        description: '2BHK apartment interior design',
        updates: [
          { date: '2024-09-20', message: 'Design approved', by: 'Priya Sharma' },
          { date: '2024-11-15', message: 'Project completed successfully', by: 'Priya Sharma' },
        ],
      },
    ],
    architect: [
      {
        id: 1,
        name: 'Dream Villa',
        type: 'Residential',
        status: 'Design Phase',
        progress: 45,
        client: 'Rajesh Mehta',
        clientId: 'client_001',
        startDate: '2024-12-15',
        budget: '₹85,00,000',
        location: 'Mumbai, Maharashtra',
        description: 'Modern 3BHK villa with contemporary design',
        team: ['Civil Engineer', 'Interior Designer'],
      },
      {
        id: 2,
        name: 'Corporate Office',
        type: 'Commercial',
        status: 'Construction',
        progress: 70,
        client: 'TechCorp Pvt Ltd',
        clientId: 'client_002',
        startDate: '2024-10-01',
        budget: '₹1,20,00,000',
        location: 'Bangalore, Karnataka',
        description: 'Modern tech office with open workspace',
        team: ['Civil Engineer', 'Structural Engineer', 'MEP Consultant'],
      },
      {
        id: 3,
        name: 'Luxury Penthouse',
        type: 'Residential',
        status: 'Planning',
        progress: 15,
        client: 'Anita Desai',
        clientId: 'client_003',
        startDate: '2025-02-01',
        budget: '₹2,50,00,000',
        location: 'Goa',
        description: 'Ultra-luxury beachside penthouse',
        team: ['Interior Designer', 'Landscape Architect'],
      },
    ],
    dealer: [
      {
        id: 1,
        name: 'Dream Villa Supply',
        type: 'Material Order',
        status: 'Processing',
        progress: 60,
        architect: 'Rajesh Kumar',
        project: 'Dream Villa',
        items: ['Steel TMT Bars - 10 tons', 'Cement ACC - 500 bags', 'Sand - 100 cubic ft'],
        orderValue: '₹4,50,000',
        deliveryDate: '2025-11-10',
      },
      {
        id: 2,
        name: 'Office Complex Materials',
        type: 'Material Order',
        status: 'Confirmed',
        progress: 100,
        architect: 'Priya Sharma',
        project: 'Office Complex',
        items: ['Marble Flooring - 2000 sq ft', 'Paint - 200 liters', 'Tiles - 1500 sq ft'],
        orderValue: '₹3,50,000',
        deliveryDate: '2025-11-05',
      },
      {
        id: 3,
        name: 'Villa Construction Materials',
        type: 'Material Order',
        status: 'Pending',
        progress: 0,
        architect: 'Amit Verma',
        project: 'Luxury Villa',
        items: ['Bricks - 50,000 units', 'Steel - 15 tons', 'Cement - 800 bags'],
        orderValue: '₹6,50,000',
        deliveryDate: '2025-11-20',
      },
    ],
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
      case 'Confirmed':
        return 'bg-green-100 text-green-700'
      case 'In Progress':
      case 'Design Phase':
      case 'Construction':
      case 'Processing':
        return 'bg-blue-100 text-blue-700'
      case 'Planning':
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'Waiting for Architect':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`)
  }

  // Client (User) Projects View
  const ClientProjectsView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary text-architectural">My Projects</h1>
        <button
          onClick={() => navigate('/user/dashboard')}
          style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
          className="px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg"
        >
          + New Project
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-primary">{projects.user.length}</div>
          <div className="text-gray-600 text-sm">Total Projects</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-blue-600">
            {projects.user.filter((p) => p.status === 'In Progress').length}
          </div>
          <div className="text-gray-600 text-sm">In Progress</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-green-600">
            {projects.user.filter((p) => p.status === 'Completed').length}
          </div>
          <div className="text-gray-600 text-sm">Completed</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-orange-600">
            {projects.user.filter((p) => p.status === 'Waiting for Architect').length}
          </div>
          <div className="text-gray-600 text-sm">Pending</div>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.user.map((project) => (
          <div
            key={project.id}
            className="glass-card p-6 rounded-2xl shadow-architectural hover:scale-102 transition-transform cursor-pointer"
            onClick={() => handleProjectClick(project.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-primary text-architectural">{project.name}</h2>
                <p className="text-gray-600">📍 {project.location}</p>
                <p className="text-gray-600">🏗️ {project.type}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>

            <p className="text-gray-700 mb-4">{project.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-xs text-gray-600">Budget</div>
                <div className="font-bold text-primary">{project.budget}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Start Date</div>
                <div className="font-bold text-primary">{project.startDate}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Architect</div>
                <div className="font-bold text-primary">{project.architect || 'Not Assigned'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Progress</div>
                <div className="font-bold text-primary">{project.progress}%</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all duration-500"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>

            {/* Latest Update */}
            {project.updates.length > 0 && (
              <div className="mt-4 bg-blueprint p-3 rounded-lg">
                <div className="text-xs text-gray-600">Latest Update</div>
                <div className="text-sm font-medium text-primary">
                  {project.updates[project.updates.length - 1].message}
                </div>
                <div className="text-xs text-gray-500">
                  {project.updates[project.updates.length - 1].date} • by{' '}
                  {project.updates[project.updates.length - 1].by}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  // Architect Projects View
  const ArchitectProjectsView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary text-architectural">Ongoing Projects</h1>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-primary">{projects.architect.length}</div>
          <div className="text-gray-600 text-sm">Total Projects</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-blue-600">
            {projects.architect.filter((p) => p.status === 'Construction').length}
          </div>
          <div className="text-gray-600 text-sm">In Construction</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-yellow-600">
            {projects.architect.filter((p) => p.status === 'Planning').length}
          </div>
          <div className="text-gray-600 text-sm">Planning Phase</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-green-600">
            {projects.architect.filter((p) => p.status === 'Design Phase').length}
          </div>
          <div className="text-gray-600 text-sm">In Design</div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.architect.map((project) => (
          <div
            key={project.id}
            className="glass-card p-6 rounded-2xl shadow-architectural hover:scale-102 transition-transform cursor-pointer"
            onClick={() => handleProjectClick(project.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-primary text-architectural">{project.name}</h2>
                <p className="text-gray-600">👤 Client: {project.client}</p>
                <p className="text-gray-600">📍 {project.location}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>

            <p className="text-gray-700 mb-4">{project.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-gray-600">Budget</div>
                <div className="font-bold text-primary">{project.budget}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Type</div>
                <div className="font-bold text-primary">{project.type}</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-accent to-primary h-3 rounded-full"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Team */}
            <div>
              <div className="text-xs text-gray-600 mb-2">Team Members</div>
              <div className="flex flex-wrap gap-2">
                {project.team.map((member, idx) => (
                  <span key={idx} className="bg-accent text-white px-3 py-1 rounded-full text-xs">
                    {member}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // Dealer Projects View (Orders)
  const DealerProjectsView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary text-architectural">Material Orders</h1>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-primary">{projects.dealer.length}</div>
          <div className="text-gray-600 text-sm">Total Orders</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-blue-600">
            {projects.dealer.filter((p) => p.status === 'Processing').length}
          </div>
          <div className="text-gray-600 text-sm">Processing</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-green-600">
            {projects.dealer.filter((p) => p.status === 'Confirmed').length}
          </div>
          <div className="text-gray-600 text-sm">Confirmed</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-yellow-600">
            {projects.dealer.filter((p) => p.status === 'Pending').length}
          </div>
          <div className="text-gray-600 text-sm">Pending</div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {projects.dealer.map((order) => (
          <div key={order.id} className="glass-card p-6 rounded-2xl shadow-architectural hover:scale-102 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-primary text-architectural">{order.name}</h2>
                <p className="text-gray-600">🏗️ Project: {order.project}</p>
                <p className="text-gray-600">👤 Architect: {order.architect}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="bg-blueprint p-4 rounded-lg mb-4">
              <div className="text-sm font-medium text-primary mb-2">Order Items:</div>
              <ul className="space-y-1">
                {order.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-700">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-gray-600">Order Value</div>
                <div className="font-bold text-2xl text-primary">{order.orderValue}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Delivery Date</div>
                <div className="font-bold text-primary">{order.deliveryDate}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600">Progress</div>
                <div className="font-bold text-primary">{order.progress}%</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className="bg-gradient-to-r from-accent to-primary h-3 rounded-full"
                style={{ width: `${order.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {userRole === 'user' && <ClientProjectsView />}
        {userRole === 'architect' && <ArchitectProjectsView />}
        {userRole === 'interior' && <ArchitectProjectsView />}
        {userRole === 'dealer' && <DealerProjectsView />}
      </div>
    </div>
  )
}

export default Projects
