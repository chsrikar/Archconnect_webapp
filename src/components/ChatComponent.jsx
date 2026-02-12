import React, { useState, useEffect, useRef } from 'react'

const ChatComponent = ({ isOpen, onClose, userRole }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting based on role
      const greeting = getGreeting(userRole)
      setMessages([{ text: greeting, sender: 'ai', timestamp: new Date() }])
    }
  }, [isOpen, userRole])

  const getGreeting = (role) => {
    switch (role) {
      case 'user':
        return "Hello! I'm ArcAI, your construction assistant. I can help you choose design styles, understand project progress, estimate costs, and answer any questions about your building journey. How can I assist you today?"
      case 'architect':
        return "Welcome, Architect! I'm ArcAI. I can help you generate room layouts, create client summaries, suggest design trends, and optimize project workflows. What would you like to explore?"
      case 'dealer':
        return "Hi there! I'm ArcAI for suppliers. I can help predict material demands, suggest optimal pricing, manage inventory, and analyze market trends. How can I help your business today?"
      default:
        return "Hello! I'm ArcAI, your construction ecosystem assistant. How can I help you today?"
    }
  }

  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Role-specific responses
    if (userRole === 'user') {
      if (lowerMessage.includes('design') || lowerMessage.includes('style')) {
        return "Great question! For design styles, I'd recommend:\n\n🏡 Modern Minimalist - Clean lines, open spaces\n🏛️ Contemporary Classical - Timeless elegance\n🌿 Sustainable Design - Eco-friendly materials\n🏙️ Industrial Chic - Exposed structures\n\nWhich style resonates with you?"
      }
      if (lowerMessage.includes('budget') || lowerMessage.includes('cost')) {
        return "Let me break down typical construction costs:\n\n💰 Consultation: ₹50,000 - ₹2,00,000\n🏗️ Design Phase: 10-15% of total budget\n🧱 Construction: Varies by location and materials\n📐 Per sq.ft: ₹1,500 - ₹3,500 (mid-range)\n\nWould you like a detailed estimate?"
      }
      if (lowerMessage.includes('architect') || lowerMessage.includes('find')) {
        return "I can help you find the perfect architect! Look for:\n\n⭐ High ratings (4.5+)\n🏆 Relevant portfolio\n📍 Local experience\n💬 Good communication\n⏱️ Availability\n\nCheck the 'Find Architects' section in your dashboard!"
      }
    }

    if (userRole === 'architect') {
      if (lowerMessage.includes('layout') || lowerMessage.includes('design')) {
        return "Here are some layout suggestions:\n\n📐 Open Floor Plan - Great for modern homes\n🌅 Vastu-Compliant - Traditional orientation\n🪟 Natural Lighting - Maximize windows\n🌬️ Cross Ventilation - Energy efficient\n🏊 Outdoor Integration - Indoor-outdoor flow\n\nWant me to generate a specific layout?"
      }
      if (lowerMessage.includes('client') || lowerMessage.includes('communication')) {
        return "Here's a client communication template:\n\n'Dear [Client Name],\n\nProject Update:\n✅ Current Phase: [Phase]\n📅 Timeline: On track\n💰 Budget Status: [Status]\n📋 Next Steps: [Steps]\n\nLet me know if you have questions!'\n\nPersonalize it for your needs!"
      }
    }

    if (userRole === 'dealer') {
      if (lowerMessage.includes('inventory') || lowerMessage.includes('stock')) {
        return "Inventory optimization tips:\n\n📊 Track fast-moving items\n📦 Maintain 30-day buffer stock\n🔄 Seasonal adjustments\n📈 Monitor market trends\n💡 Bundle complementary materials\n\nWould you like a stock analysis?"
      }
      if (lowerMessage.includes('price') || lowerMessage.includes('pricing')) {
        return "Pricing strategy recommendations:\n\n💰 Competitive Analysis: Check regional rates\n📊 Volume Discounts: 5-15% for bulk orders\n🚚 Include delivery costs\n⚡ Quick payment discounts: 2-3%\n📈 Adjust for market fluctuations\n\nNeed specific material pricing?"
      }
    }

    // General responses
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
      return getGreeting(userRole)
    }

    if (lowerMessage.includes('thank')) {
      return "You're welcome! I'm here whenever you need assistance. Feel free to ask anything about your project! 😊"
    }

    // Default response
    return "I understand your query. Could you provide more details? I'm here to help with design ideas, cost estimates, project planning, and any construction-related questions!"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = {
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking and response
    setTimeout(() => {
      const aiResponse = {
        text: getAIResponse(input),
        sender: 'ai',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 fade-in">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden neumorphic">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white p-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-bold">
              AI
            </div>
            <div>
              <h3 className="font-bold text-lg">ArcAI Assistant</h3>
              <p className="text-xs opacity-90">Always here to help</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-blueprint to-beige">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} fade-in`}
            >
              <div
                className={`max-w-[70%] p-4 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-br from-accent to-primary text-white rounded-tr-none'
                    : 'bg-white text-gray-800 shadow-lg rounded-tl-none'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <p className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start fade-in">
              <div className="bg-white text-gray-800 p-4 rounded-2xl rounded-tl-none shadow-lg">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatComponent
