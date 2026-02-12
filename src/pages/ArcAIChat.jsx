import React, { useState, useRef, useEffect } from 'react'
import Navbar from '../components/Navbar'

const ArcAIChat = () => {
  const userRole = localStorage.getItem('userRole') || 'user'
  const userName = localStorage.getItem('userName') || 'User'
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: `Hello ${userName}! 👋 I'm ArcAI, your intelligent architecture assistant. I can help you with:`,
      timestamp: new Date().toLocaleTimeString(),
    },
    {
      id: 2,
      type: 'ai',
      text: userRole === 'user'
        ? '• Design ideas and inspiration\n• Material selection advice\n• Budget estimation\n• Construction process guidance\n• Finding the right architect\n• Building regulations and permits'
        : userRole === 'architect'
        ? '• Design recommendations\n• Material specifications\n• Structural calculations\n• Building codes and compliance\n• Project management tips\n• Client communication strategies'
        : userRole === 'interior'
        ? '• Interior design trends\n• Color schemes and palettes\n• Furniture and decor selection\n• Space planning and layout\n• Lighting design\n• Material finishes and textures'
        : '• Material pricing trends\n• Supply chain optimization\n• Quality standards\n• Inventory management\n• Order processing tips\n• Market insights',
      timestamp: new Date().toLocaleTimeString(),
    },
    {
      id: 3,
      type: 'ai',
      text: 'How can I assist you today? 🏗️',
      timestamp: new Date().toLocaleTimeString(),
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Predefined AI responses based on keywords
  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase()

    // Budget related
    if (message.includes('budget') || message.includes('cost') || message.includes('price')) {
      return userRole === 'user'
        ? 'For residential projects in India, typical construction costs range from ₹1,500-₹2,500 per sq.ft for standard construction, and ₹2,500-₹4,000 per sq.ft for premium construction. This includes:\n\n• Civil work: 40-50%\n• Finishing: 25-30%\n• Services (Plumbing, Electrical): 15-20%\n• Architect fees: 5-10%\n\nWould you like a detailed breakdown for a specific project type?'
        : userRole === 'architect'
        ? 'Standard architect fees in India:\n\n• Residential: 5-10% of construction cost\n• Commercial: 7-12% of construction cost\n• Interior Design: ₹100-500 per sq.ft\n\nConsultation charges: ₹5,000-₹50,000 depending on project scope.\n\nWould you like tips on pricing your services?'
        : 'Material pricing trends (2025):\n\n• Cement: ₹350-450 per bag (50kg)\n• Steel TMT: ₹55,000-65,000 per ton\n• Bricks: ₹6-12 per piece\n• Sand: ₹40-60 per cubic ft\n• Marble: ₹150-800 per sq.ft\n\nPrices vary by location and quality. Need specific material quotes?'
    }

    // Material related
    if (message.includes('material') || message.includes('cement') || message.includes('steel') || message.includes('brick')) {
      return 'Common construction materials and their uses:\n\n🧱 **Cement**: OPC-53 for general construction, PPC for coastal areas\n🏗️ **Steel TMT Bars**: Fe-500, Fe-550 for RCC work\n🔨 **Bricks**: Red bricks (traditional), AAC blocks (modern, lightweight)\n🪨 **Aggregates**: 20mm for RCC, 10mm for slabs\n🎨 **Paint**: Emulsion for interiors, Weather-proof for exteriors\n\nWhich material would you like to know more about?'
    }

    // Design related
    if (message.includes('design') || message.includes('style') || message.includes('modern') || message.includes('vastu')) {
      return userRole === 'architect'
        ? 'Popular architectural styles in 2025:\n\n🏛️ **Contemporary**: Clean lines, large windows, minimal ornamentation\n🌿 **Sustainable**: Green roofs, solar panels, rainwater harvesting\n🏡 **Minimalist**: Simple forms, neutral colors, functional spaces\n🕌 **Indian Contemporary**: Fusion of traditional and modern elements\n🧘 **Vastu-compliant**: Energy-optimized layouts\n\nWould you like design tips for a specific project type?'
        : 'Popular home design trends:\n\n✨ Open floor plans\n🌞 Natural lighting with large windows\n🌱 Indoor plants and green spaces\n🎨 Neutral color palettes\n💡 Smart home integration\n🏮 Vastu-compliant layouts\n\nWhat style are you interested in?'
    }

    // Architect finding
    if (message.includes('architect') || message.includes('find') || message.includes('hire')) {
      return userRole === 'user'
        ? 'Tips for choosing the right architect:\n\n✅ Check their portfolio and past projects\n✅ Verify credentials and licenses\n✅ Read client reviews and testimonials\n✅ Discuss your budget and timeline upfront\n✅ Ensure good communication and understanding\n✅ Check if they understand local building codes\n\nYou can browse architects in the "Find Architects" section. Would you like help with anything specific?'
        : 'Tips to attract clients:\n\n💼 Build a strong portfolio with high-quality photos\n🌐 Maintain an active online presence\n⭐ Collect and showcase client testimonials\n📱 Use social media to share your work\n🤝 Network with builders and developers\n💡 Offer free initial consultations\n\nWould you like marketing tips?'
    }

    // Project timeline
    if (message.includes('time') || message.includes('duration') || message.includes('how long')) {
      return 'Typical construction timelines in India:\n\n🏠 **Residential Villa (2000 sq.ft)**:\n• Design & Approval: 2-3 months\n• Foundation: 1-2 months\n• Structure: 4-6 months\n• Finishing: 3-4 months\n• **Total: 10-15 months**\n\n🏢 **Commercial Building**:\n• Typically 15-24 months depending on floors\n\nTimelines vary based on weather, approvals, and complexity.'
    }

    // Legal/Permits
    if (message.includes('permit') || message.includes('approval') || message.includes('legal') || message.includes('noc')) {
      return 'Required approvals for construction in India:\n\n📋 **Building Plan Approval**: From local municipal corporation\n🏛️ **NOC**: From Fire, Environment dept (for large projects)\n🚰 **Water & Sewage**: Connection approvals\n⚡ **Electrical**: Load sanction from electricity board\n🌳 **Tree Cutting**: Permission if applicable\n\n⏱️ Approval timeline: 2-6 months typically\n💰 Fees: Based on built-up area and location\n\nNeed help with the approval process?'
    }

    // Vastu
    if (message.includes('vastu')) {
      return 'Basic Vastu principles for homes:\n\n🧭 **Main Entrance**: East, North, or Northeast\n🛏️ **Master Bedroom**: Southwest corner\n🍳 **Kitchen**: Southeast corner\n🚽 **Toilets**: Northwest or Southeast\n🙏 **Pooja Room**: Northeast corner\n📚 **Study Room**: West or Southwest\n\nRemember: Vastu is a guideline, not a rigid rule. Modern architecture can balance Vastu with functionality!\n\nWant specific room placement advice?'
    }

    // Default response
    return 'I understand you\'re asking about ' + userMessage + '. Let me help you with that!\n\nCould you provide more details? For example:\n• Are you planning a new project?\n• What\'s your budget range?\n• What type of property (residential/commercial)?\n• Any specific requirements?\n\nI\'m here to assist with design, budgets, materials, timelines, and more! 🏗️'
  }

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      type: 'user',
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString(),
    }
    setMessages([...messages, userMsg])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI typing delay
    setTimeout(() => {
      const aiResponse = getAIResponse(inputMessage)
      const aiMsg = {
        id: messages.length + 2,
        type: 'ai',
        text: aiResponse,
        timestamp: new Date().toLocaleTimeString(),
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickQuestions = userRole === 'user'
    ? [
        'What is the average construction cost per sq.ft?',
        'How do I choose a good architect?',
        'What materials are best for my home?',
        'How long does construction take?',
        'What is Vastu and should I follow it?',
      ]
    : userRole === 'architect'
    ? [
        'What are the latest design trends?',
        'How should I price my services?',
        'Tips for client communication',
        'Material specifications guide',
        'Building code requirements',
      ]
    : userRole === 'interior'
    ? [
        'What are trending interior design styles?',
        'Color scheme suggestions for living room',
        'How to choose furniture and decor?',
        'Lighting design tips',
        'Budget-friendly interior ideas',
      ]
    : [
        'Current material price trends',
        'How to optimize supply chain?',
        'Quality standards for materials',
        'Best practices for inventory',
        'Market demand forecast',
      ]

  const handleQuickQuestion = (question) => {
    setInputMessage(question)
    inputRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-6 flex-1 flex flex-col">
        {/* Header */}
        <div className="glass-card p-6 rounded-2xl shadow-architectural mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-3xl">
              🤖
            </div>
            <div>
              <h1 className="text-3xl font-bold text-primary text-architectural">ArcAI Assistant</h1>
              <p className="text-gray-600">Your intelligent architecture & construction advisor</p>
            </div>
            <div className="ml-auto">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Online
              </span>
            </div>
          </div>
        </div>

        {/* Quick Questions */}
        {messages.length <= 3 && (
          <div className="glass-card p-6 rounded-2xl shadow-architectural mb-4">
            <h2 className="text-lg font-bold text-primary mb-3">Quick Questions:</h2>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(question)}
                  className="bg-blueprint hover:bg-accent hover:text-white px-4 py-2 rounded-full text-sm text-primary transition-all duration-300"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="glass-card rounded-2xl shadow-architectural flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] md:max-w-[60%] rounded-2xl p-4 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-primary to-accent text-white'
                      : 'bg-white shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.type === 'ai' && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-sm flex-shrink-0">
                        🤖
                      </div>
                    )}
                    <div className="flex-1">
                      <p
                        className={`whitespace-pre-line ${
                          message.type === 'user' ? 'text-white' : 'text-gray-800'
                        }`}
                      >
                        {message.text}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message.type === 'user' ? 'text-white/70' : 'text-gray-500'
                        }`}
                      >
                        {message.timestamp}
                      </p>
                    </div>
                    {message.type === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm flex-shrink-0">
                        👤
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white shadow-md rounded-2xl p-4 max-w-[80px]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-sm">
                      🤖
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white/50">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about architecture, design, materials, budgets..."
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-accent transition-colors"
              />
              <button
                onClick={handleSendMessage}
                disabled={inputMessage.trim() === ''}
                style={{
                  backgroundColor: inputMessage.trim() === '' ? '#9CA3AF' : '#000000',
                  color: '#FFFFFF'
                }}
                className="px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                Send 📤
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Press Enter to send • Shift + Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArcAIChat
