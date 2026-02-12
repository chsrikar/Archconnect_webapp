import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import ChatComponent from '../components/ChatComponent'

const DealerDashboard = () => {
  const [activeSection, setActiveSection] = useState('supplyRequests')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [showAddMaterial, setShowAddMaterial] = useState(false)
  
  const [supplyRequests, setSupplyRequests] = useState([
    {
      id: 1,
      architectName: 'Rajesh Kumar',
      projectName: 'Dream Villa',
      materials: [
        { name: 'Steel TMT Bars', quantity: '5 tons', unit: 'kg' },
        { name: 'Cement (ACC)', quantity: '200 bags', unit: 'bags' },
        { name: 'Sand', quantity: '50 tons', unit: 'cubic ft' },
      ],
      deliveryDate: '2025-11-15',
      location: 'Mumbai',
      totalCost: 450000,
      status: 'Pending',
    },
    {
      id: 2,
      architectName: 'Priya Sharma',
      projectName: 'Office Complex',
      materials: [
        { name: 'Marble Flooring', quantity: '500 sq.ft', unit: 'sq.ft' },
        { name: 'Paint (Asian)', quantity: '100 liters', unit: 'liters' },
        { name: 'Aluminum Windows', quantity: '20 units', unit: 'units' },
      ],
      deliveryDate: '2025-11-20',
      location: 'Pune',
      totalCost: 350000,
      status: 'Confirmed',
    },
  ])

  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: 'Steel TMT Bars',
      category: 'Structural',
      price: 65,
      unit: 'kg',
      stock: 50000,
      minStock: 10000,
    },
    {
      id: 2,
      name: 'Cement (ACC)',
      category: 'Binding',
      price: 450,
      unit: 'bag',
      stock: 5000,
      minStock: 1000,
    },
    {
      id: 3,
      name: 'Marble Flooring',
      category: 'Finishing',
      price: 850,
      unit: 'sq.ft',
      stock: 2000,
      minStock: 500,
    },
    {
      id: 4,
      name: 'Paint (Asian)',
      category: 'Finishing',
      price: 650,
      unit: 'liter',
      stock: 1500,
      minStock: 300,
    },
  ])

  const [newMaterial, setNewMaterial] = useState({
    name: '',
    category: 'Structural',
    price: '',
    unit: 'kg',
    stock: '',
    minStock: '',
  })

  const userName = localStorage.getItem('userName') || 'Dealer'

  const handleUpdateStatus = (id, newStatus) => {
    setSupplyRequests(
      supplyRequests.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    )
  }

  const handleAddMaterial = (e) => {
    e.preventDefault()
    const material = {
      id: inventory.length + 1,
      ...newMaterial,
      price: parseFloat(newMaterial.price),
      stock: parseInt(newMaterial.stock),
      minStock: parseInt(newMaterial.minStock),
    }
    setInventory([...inventory, material])
    setNewMaterial({
      name: '',
      category: 'Structural',
      price: '',
      unit: 'kg',
      stock: '',
      minStock: '',
    })
    setShowAddMaterial(false)
  }

  const handleDeleteMaterial = (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      setInventory(inventory.filter(item => item.id !== id))
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'supplyRequests':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary text-architectural">
              Material Supply Requests
            </h2>
            <p className="text-gray-600">Manage orders from architects and projects</p>

            <div className="grid grid-cols-1 gap-6">
              {supplyRequests.map((request) => (
                <div
                  key={request.id}
                  className="glass-card p-6 rounded-2xl shadow-architectural fade-in"
                >
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary">{request.projectName}</h3>
                      <p className="text-sm text-gray-600">Architect: {request.architectName}</p>
                    </div>
                    <span className={`mt-2 lg:mt-0 px-4 py-2 rounded-full text-sm font-semibold ${
                      request.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      request.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {request.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Materials Required:</h4>
                      <ul className="space-y-1">
                        {request.materials.map((material, idx) => (
                          <li key={idx} className="text-sm text-gray-700">
                            • {material.name}: <span className="font-medium">{material.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">📍 Delivery Location:</span>
                        <span className="font-medium">{request.location}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">📅 Delivery Date:</span>
                        <span className="font-medium">{new Date(request.deliveryDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">💰 Total Cost:</span>
                        <span className="font-bold text-2xl text-accent">₹{request.totalCost.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  {request.status === 'Pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleUpdateStatus(request.id, 'Confirmed')}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                      >
                        Confirm Order
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(request.id, 'Rejected')}
                        className="flex-1 border-2 border-red-500 text-red-500 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {request.status === 'Confirmed' && (
                    <button
                      onClick={() => alert('Dispatch tracking feature coming soon!')}
                      className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                    >
                      Mark as Dispatched
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )

      case 'inventory':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-primary text-architectural">
                  Inventory Management
                </h2>
                <p className="text-gray-600">Manage your material stock and pricing</p>
              </div>
              <button
                onClick={() => setShowAddMaterial(true)}
                className="bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
              >
                + Add Material
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventory.map((item) => (
                <div
                  key={item.id}
                  className={`glass-card p-6 rounded-2xl shadow-architectural fade-in ${
                    item.stock < item.minStock ? 'border-2 border-red-300' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-primary">{item.name}</h3>
                      <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteMaterial(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-bold text-primary">₹{item.price}/{item.unit}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">In Stock:</span>
                      <span className={`font-bold ${item.stock < item.minStock ? 'text-red-600' : 'text-green-600'}`}>
                        {item.stock.toLocaleString()} {item.unit}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Min Stock:</span>
                      <span className="font-medium text-gray-700">{item.minStock.toLocaleString()}</span>
                    </div>
                  </div>

                  {item.stock < item.minStock && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                      <p className="text-xs text-red-700 font-medium">⚠️ Low Stock Alert!</p>
                    </div>
                  )}

                  <button
                    onClick={() => alert('Edit feature coming soon!')}
                    className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-accent transition-colors"
                  >
                    Edit Details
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
            Welcome, {userName}! 🚚
          </h1>
          <p className="text-gray-600">Your material supply management hub</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">📦</div>
            <div className="text-2xl font-bold text-primary">{supplyRequests.length}</div>
            <div className="text-sm text-gray-600">Active Orders</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">🧱</div>
            <div className="text-2xl font-bold text-primary">{inventory.length}</div>
            <div className="text-sm text-gray-600">Materials</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">⚠️</div>
            <div className="text-2xl font-bold text-red-600">
              {inventory.filter(item => item.stock < item.minStock).length}
            </div>
            <div className="text-sm text-gray-600">Low Stock Items</div>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-architectural">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-primary">₹8L</div>
            <div className="text-sm text-gray-600">Monthly Revenue</div>
          </div>
        </div>

        {/* Content Area */}
        <div className="fade-in">{renderContent()}</div>
      </div>

      {/* Add Material Modal */}
      {showAddMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Add New Material</h2>
            
            <form onSubmit={handleAddMaterial} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Material Name</label>
                <input
                  type="text"
                  value={newMaterial.name}
                  onChange={(e) => setNewMaterial({ ...newMaterial, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  placeholder="e.g., Steel TMT Bars"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newMaterial.category}
                    onChange={(e) => setNewMaterial({ ...newMaterial, category: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  >
                    <option value="Structural">Structural</option>
                    <option value="Binding">Binding</option>
                    <option value="Finishing">Finishing</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Plumbing">Plumbing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
                  <select
                    value={newMaterial.unit}
                    onChange={(e) => setNewMaterial({ ...newMaterial, unit: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="bag">Bag</option>
                    <option value="sq.ft">Square Feet (sq.ft)</option>
                    <option value="liter">Liter</option>
                    <option value="unit">Unit</option>
                    <option value="ton">Ton</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
                  <input
                    type="number"
                    value={newMaterial.price}
                    onChange={(e) => setNewMaterial({ ...newMaterial, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                    placeholder="650"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                  <input
                    type="number"
                    value={newMaterial.stock}
                    onChange={(e) => setNewMaterial({ ...newMaterial, stock: e.target.value })}
                    required
                    min="0"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                    placeholder="5000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Stock</label>
                  <input
                    type="number"
                    value={newMaterial.minStock}
                    onChange={(e) => setNewMaterial({ ...newMaterial, minStock: e.target.value })}
                    required
                    min="0"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                    placeholder="1000"
                  />
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                >
                  Add Material
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddMaterial(false)}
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
      <ChatComponent isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} userRole="dealer" />
    </div>
  )
}

export default DealerDashboard
