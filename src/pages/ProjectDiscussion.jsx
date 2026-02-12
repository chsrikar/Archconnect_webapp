import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const ProjectDiscussion = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'architect',
      senderName: 'Rajesh Kumar',
      text: 'Hello! I\'ve reviewed your project requirements. The site looks great for a modern villa design.',
      timestamp: new Date('2025-10-25T10:30:00'),
    },
    {
      id: 2,
      sender: 'user',
      senderName: 'You',
      text: 'Thank you! I\'m excited to get started. What are the next steps?',
      timestamp: new Date('2025-10-25T10:45:00'),
    },
    {
      id: 3,
      sender: 'architect',
      senderName: 'Rajesh Kumar',
      text: 'I\'ll prepare initial design concepts based on your preferences. Also, I\'ve uploaded the preliminary site plan.',
      timestamp: new Date('2025-10-25T11:00:00'),
    },
  ])
  
  const [newMessage, setNewMessage] = useState('')
  const [files, setFiles] = useState([
    { id: 1, name: 'Site_Plan_Draft_v1.pdf', uploadedBy: 'Rajesh Kumar', date: '2025-10-25', size: '2.4 MB' },
    { id: 2, name: 'Design_Concept_Modern.jpg', uploadedBy: 'Rajesh Kumar', date: '2025-10-26', size: '1.8 MB' },
  ])

  const projectData = {
    name: 'Dream Villa',
    client: 'John Doe',
    architect: 'Rajesh Kumar',
    status: 'Design Phase',
    progress: 35,
  }

  const paymentSummary = {
    consultationFee: 150000,
    consultationPaid: true,
    advancePayment: 500000,
    advancePaid: false,
    finalPayment: 4350000,
    finalPaid: false,
    totalBudget: 5000000,
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: messages.length + 1,
      sender: 'user',
      senderName: 'You',
      text: newMessage,
      timestamp: new Date(),
    }

    setMessages([...messages, message])
    setNewMessage('')
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const newFile = {
        id: files.length + 1,
        name: file.name,
        uploadedBy: 'You',
        date: new Date().toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      }
      setFiles([...files, newFile])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Project Header */}
        <div className="glass-card p-6 rounded-2xl shadow-architectural mb-6 fade-in">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-primary text-architectural mb-2">
                {projectData.name}
              </h1>
              <p className="text-gray-600">
                Client: {projectData.client} • Architect: {projectData.architect}
              </p>
            </div>
            <span className="px-4 py-2 bg-accent text-white rounded-full text-sm font-semibold">
              {projectData.status}
            </span>
          </div>

          <div className="mb-2">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Project Progress</span>
              <span>{projectData.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all"
                style={{ width: `${projectData.progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Main Content: Chat + Files/Payments */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Chat Interface (2/3) */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl shadow-architectural overflow-hidden h-[calc(100vh-300px)] flex flex-col">
              <div className="bg-gradient-to-r from-primary to-accent text-white p-4">
                <h2 className="text-xl font-bold">Project Discussion</h2>
                <p className="text-sm opacity-90">Chat with your architect</p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-blueprint to-white">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} fade-in`}
                  >
                    <div
                      className={`max-w-[70%] p-4 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-br from-accent to-primary text-white rounded-tr-none'
                          : 'bg-white text-gray-800 shadow-lg rounded-tl-none'
                      }`}
                    >
                      <p className="font-semibold text-xs mb-1 opacity-80">{message.senderName}</p>
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-2">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Files & Payments (1/3) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upload Files */}
            <div className="glass-card p-6 rounded-2xl shadow-architectural">
              <h3 className="text-xl font-bold text-primary mb-4">Project Files</h3>
              
              <div className="mb-4">
                <label className="block w-full bg-blueprint border-2 border-dashed border-accent p-4 rounded-xl text-center cursor-pointer hover:bg-accent hover:bg-opacity-10 transition-colors">
                  <div className="text-accent text-3xl mb-2">📁</div>
                  <div className="text-sm text-gray-600">Click to upload files</div>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.dwg"
                  />
                </label>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 hover:border-accent transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-primary truncate">{file.name}</p>
                        <p className="text-xs text-gray-500">by {file.uploadedBy}</p>
                        <p className="text-xs text-gray-400">{file.date} • {file.size}</p>
                      </div>
                      <button className="text-accent hover:text-primary">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Summary */}
            <div className="glass-card p-6 rounded-2xl shadow-architectural">
              <h3 className="text-xl font-bold text-primary mb-4">Payment Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Consultation Fee</p>
                    <p className="text-xs text-gray-500">₹{paymentSummary.consultationFee.toLocaleString('en-IN')}</p>
                  </div>
                  {paymentSummary.consultationPaid ? (
                    <span className="text-green-600 font-semibold text-sm">✓ Paid</span>
                  ) : (
                    <button
                      onClick={() => navigate('/payment', { state: { amount: paymentSummary.consultationFee, type: 'Consultation Fee' } })}
                      className="text-accent font-semibold text-sm hover:underline"
                    >
                      Pay Now
                    </button>
                  )}
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Advance Payment</p>
                    <p className="text-xs text-gray-500">₹{paymentSummary.advancePayment.toLocaleString('en-IN')}</p>
                  </div>
                  {paymentSummary.advancePaid ? (
                    <span className="text-green-600 font-semibold text-sm">✓ Paid</span>
                  ) : (
                    <button
                      onClick={() => navigate('/payment', { state: { amount: paymentSummary.advancePayment, type: 'Advance Payment' } })}
                      className="text-accent font-semibold text-sm hover:underline"
                    >
                      Pay Now
                    </button>
                  )}
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Final Payment</p>
                    <p className="text-xs text-gray-500">₹{paymentSummary.finalPayment.toLocaleString('en-IN')}</p>
                  </div>
                  {paymentSummary.finalPaid ? (
                    <span className="text-green-600 font-semibold text-sm">✓ Paid</span>
                  ) : (
                    <button
                      disabled
                      className="text-gray-400 font-semibold text-sm cursor-not-allowed"
                    >
                      Pending
                    </button>
                  )}
                </div>

                <div className="border-t-2 border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-700">Total Budget:</span>
                    <span className="font-bold text-2xl text-primary">
                      ₹{paymentSummary.totalBudget.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDiscussion
