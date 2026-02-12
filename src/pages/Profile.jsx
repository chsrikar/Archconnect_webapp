import React, { useState } from 'react'
import Navbar from '../components/Navbar'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const userRole = localStorage.getItem('userRole') || 'user'
  const userName = localStorage.getItem('userName') || 'User'
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com'

  // Mock profile data - would come from backend in real app
  const [profileData, setProfileData] = useState({
    name: userName,
    email: userEmail,
    phone: '+91 98765 43210',
    profilePicture: null,
    // Architect specific
    experience: '12 years',
    specialization: ['Residential', 'Commercial', 'Interior Design'],
    portfolio: [
      { id: 1, name: 'Luxury Villa Mumbai', image: '🏠', status: 'Completed' },
      { id: 2, name: 'Tech Office Bangalore', image: '🏢', status: 'Completed' },
      { id: 3, name: 'Eco Resort Goa', image: '🌴', status: 'Completed' },
    ],
    ongoingProjects: [
      { id: 1, name: 'Dream Villa', client: 'Rajesh Mehta', status: 'Design Phase', progress: 45 },
      { id: 2, name: 'Corporate Office', client: 'TechCorp Pvt Ltd', status: 'Construction', progress: 70 },
    ],
    rating: 4.8,
    reviews: [
      { id: 1, client: 'Anita Kumar', rating: 5, comment: 'Excellent work! Very professional and creative.' },
      { id: 2, client: 'Vikram Singh', rating: 4.5, comment: 'Great architect, delivered on time.' },
    ],
    totalEarnings: '₹45,00,000',
    // Client specific
    registeredProjects: [
      { id: 1, name: 'Dream Villa', status: 'In Progress', architect: 'Rajesh Kumar', progress: 45 },
      { id: 2, name: 'Office Renovation', status: 'Waiting for Architect', architect: null, progress: 0 },
    ],
    totalPaid: '₹6,50,000',
    pendingPayment: '₹3,50,000',
    // Dealer specific
    companyName: 'Premier Construction Supplies',
    materialsSupplied: ['Steel TMT Bars', 'Cement (ACC)', 'Marble Flooring', 'Paint', 'Sand', 'Bricks'],
    activeOrders: [
      { id: 1, architect: 'Rajesh Kumar', project: 'Dream Villa', items: 'Steel, Cement', amount: '₹4,50,000', status: 'Processing' },
      { id: 2, architect: 'Priya Sharma', project: 'Office Complex', items: 'Marble, Paint', amount: '₹3,50,000', status: 'Confirmed' },
    ],
    totalRevenue: '₹82,00,000',
    completedOrders: 156,
  })

  const [editForm, setEditForm] = useState({ ...profileData })

  const handleEditToggle = () => {
    if (isEditing) {
      setProfileData({ ...editForm })
    }
    setIsEditing(!isEditing)
  }

  const handleInputChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    })
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }

  // Profile Header Component
  const ProfileHeader = () => (
    <div className="glass-card p-8 rounded-2xl shadow-architectural mb-8 fade-in">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Profile Picture */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-4xl font-bold shadow-lg">
            {profileData.profilePicture ? (
              <img src={profileData.profilePicture} alt="Profile" className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(profileData.name)
            )}
          </div>
          {isEditing && (
            <button className="absolute bottom-0 right-0 bg-accent text-white p-2 rounded-full hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          )}
        </div>

        {/* Basic Info */}
        <div className="flex-1 text-center md:text-left">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleInputChange}
                className="text-3xl font-bold text-primary border-2 border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:border-accent"
              />
              <input
                type="email"
                name="email"
                value={editForm.email}
                onChange={handleInputChange}
                className="text-gray-600 border-2 border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:border-accent"
              />
              <input
                type="tel"
                name="phone"
                value={editForm.phone}
                onChange={handleInputChange}
                className="text-gray-600 border-2 border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:border-accent"
              />
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-primary text-architectural mb-2">
                {profileData.name}
              </h1>
              <p className="text-gray-600 mb-1">📧 {profileData.email}</p>
              <p className="text-gray-600 mb-1">📱 {profileData.phone}</p>
              <span className="inline-block bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold mt-2">
                {userRole === 'user' ? 'Client' : userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </span>
            </>
          )}
        </div>

        {/* Edit Button */}
        <button
          onClick={handleEditToggle}
          style={{
            backgroundColor: isEditing ? '#10B981' : '#000000',
            color: '#FFFFFF'
          }}
          className="px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg"
        >
          {isEditing ? '✓ Save Profile' : '✏️ Edit Profile'}
        </button>
      </div>
    </div>
  )

  // Architect Profile Component
  const ArchitectProfile = () => (
    <div className="space-y-6">
      {/* Professional Details */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Professional Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-600 font-medium">Experience</label>
            {isEditing ? (
              <input
                type="text"
                name="experience"
                value={editForm.experience}
                onChange={handleInputChange}
                className="w-full mt-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-accent"
              />
            ) : (
              <p className="text-lg font-semibold text-primary">{profileData.experience}</p>
            )}
          </div>
          <div>
            <label className="text-sm text-gray-600 font-medium">Specialization</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {profileData.specialization.map((spec, idx) => (
                <span key={idx} className="bg-accent text-white px-3 py-1 rounded-full text-sm">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-4 bg-blueprint rounded-xl">
            <div className="text-3xl font-bold text-primary">{profileData.rating}</div>
            <div className="text-sm text-gray-600">⭐ Rating</div>
          </div>
          <div className="text-center p-4 bg-blueprint rounded-xl">
            <div className="text-3xl font-bold text-primary">{profileData.portfolio.length}</div>
            <div className="text-sm text-gray-600">Completed Projects</div>
          </div>
          <div className="text-center p-4 bg-blueprint rounded-xl">
            <div className="text-3xl font-bold text-primary">{profileData.ongoingProjects.length}</div>
            <div className="text-sm text-gray-600">Ongoing Projects</div>
          </div>
          <div className="text-center p-4 bg-blueprint rounded-xl">
            <div className="text-3xl font-bold text-primary">{profileData.totalEarnings}</div>
            <div className="text-sm text-gray-600">Total Earnings</div>
          </div>
        </div>
      </div>

      {/* Portfolio */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {profileData.portfolio.map((project) => (
            <div key={project.id} className="bg-white p-4 rounded-xl shadow hover:scale-105 transition-transform">
              <div className="text-6xl mb-2">{project.image}</div>
              <h3 className="font-semibold text-primary">{project.name}</h3>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ongoing Projects */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Ongoing Projects</h2>
        <div className="space-y-4">
          {profileData.ongoingProjects.map((project) => (
            <div key={project.id} className="bg-white p-4 rounded-xl shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-primary">{project.name}</h3>
                  <p className="text-sm text-gray-600">Client: {project.client}</p>
                </div>
                <span className="text-xs bg-accent text-white px-3 py-1 rounded-full">
                  {project.status}
                </span>
              </div>
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Client Reviews</h2>
        <div className="space-y-4">
          {profileData.reviews.map((review) => (
            <div key={review.id} className="bg-white p-4 rounded-xl shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-primary">{review.client}</h3>
                <div className="flex items-center text-yellow-500">
                  <span className="mr-1">⭐</span>
                  <span className="font-bold">{review.rating}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Client Profile Component
  const ClientProfile = () => (
    <div className="space-y-6">
      {/* Project Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 fade-in">
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-primary mb-2">
            {profileData.registeredProjects.length}
          </div>
          <div className="text-gray-600">Total Projects</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-green-600 mb-2">{profileData.totalPaid}</div>
          <div className="text-gray-600">Total Paid</div>
        </div>
        <div className="glass-card p-6 rounded-2xl shadow-architectural text-center">
          <div className="text-4xl font-bold text-orange-600 mb-2">{profileData.pendingPayment}</div>
          <div className="text-gray-600">Pending Payment</div>
        </div>
      </div>

      {/* Registered Projects */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">My Projects</h2>
        <div className="space-y-4">
          {profileData.registeredProjects.map((project) => (
            <div key={project.id} className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-primary">{project.name}</h3>
                  <p className="text-sm text-gray-600">
                    Architect: {project.architect || 'Not Assigned'}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    project.status === 'In Progress'
                      ? 'bg-green-100 text-green-700'
                      : project.status === 'Completed'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {project.status}
                </span>
              </div>
              {project.progress > 0 && (
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
              {project.architect && (
                <button className="mt-4 text-accent hover:underline text-sm font-medium">
                  View Architect Profile →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Payment History */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Payment Summary</h2>
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Consultation Fees</span>
              <span className="font-semibold text-primary">₹1,50,000</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Advance Payments</span>
              <span className="font-semibold text-primary">₹5,00,000</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Pending Payments</span>
              <span className="font-semibold text-orange-600">{profileData.pendingPayment}</span>
            </div>
            <div className="flex justify-between py-3 border-t-2">
              <span className="font-bold text-gray-700">Total Paid</span>
              <span className="font-bold text-2xl text-primary">{profileData.totalPaid}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Dealer Profile Component
  const DealerProfile = () => (
    <div className="space-y-6">
      {/* Company Details */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Company Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-600 font-medium">Company Name</label>
            {isEditing ? (
              <input
                type="text"
                name="companyName"
                value={editForm.companyName}
                onChange={handleInputChange}
                className="w-full mt-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-accent"
              />
            ) : (
              <p className="text-lg font-semibold text-primary">{profileData.companyName}</p>
            )}
          </div>
          <div>
            <label className="text-sm text-gray-600 font-medium">Business Statistics</label>
            <div className="flex gap-4 mt-1">
              <div>
                <p className="text-2xl font-bold text-primary">{profileData.completedOrders}</p>
                <p className="text-xs text-gray-600">Completed Orders</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{profileData.totalRevenue}</p>
                <p className="text-xs text-gray-600">Total Revenue</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Materials Supplied */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Materials Supplied</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {profileData.materialsSupplied.map((material, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl shadow text-center hover:scale-105 transition-transform">
              <div className="text-3xl mb-2">🧱</div>
              <p className="text-sm font-semibold text-primary">{material}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Active Orders */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Active Orders</h2>
        <div className="space-y-4">
          {profileData.activeOrders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-primary">{order.project}</h3>
                  <p className="text-sm text-gray-600">Architect: {order.architect}</p>
                  <p className="text-sm text-gray-600">Items: {order.items}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.status === 'Confirmed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <span className="text-gray-600">Order Value</span>
                <span className="text-xl font-bold text-accent">{order.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="glass-card p-6 rounded-2xl shadow-architectural fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Revenue Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{profileData.totalRevenue}</div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="text-3xl font-bold text-primary mb-2">{profileData.activeOrders.length}</div>
            <div className="text-sm text-gray-600">Active Orders</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{profileData.completedOrders}</div>
            <div className="text-sm text-gray-600">Completed Orders</div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <ProfileHeader />

        {userRole === 'architect' && <ArchitectProfile />}
        {userRole === 'interior' && <ArchitectProfile />}
        {userRole === 'user' && <ClientProfile />}
        {userRole === 'dealer' && <DealerProfile />}
      </div>
    </div>
  )
}

export default Profile
