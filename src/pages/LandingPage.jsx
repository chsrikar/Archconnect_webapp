import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Blueprint Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h200v200H0z' fill='none'/%3E%3Cpath d='M0 50h200M0 100h200M0 150h200M50 0v200M100 0v200M150 0v200' stroke='%234A5568' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />

        <div className="container mx-auto px-4 text-center z-10 fade-in">
          <div className="mb-8">
            <div className="text-6xl md:text-8xl font-bold text-architectural text-primary mb-4 animate-fade-in">
              ArchConnect
            </div>
            <div className="text-xl md:text-3xl text-steel font-light mb-2">
              Design Dreams. Build Realities.
            </div>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"></div>
          </div>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Connect with top architects and dealers in one seamless platform. 
            From initial design to final construction, we streamline your entire building journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link
              to="/login"
              className="bg-gradient-to-r from-primary to-accent text-white px-12 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-architectural btn-hover"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-primary border-2 border-primary px-12 py-4 rounded-xl text-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300 shadow-architectural btn-hover"
            >
              Register
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20">
            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-xl font-bold text-primary mb-2">For Clients</h3>
              <p className="text-gray-600">Find expert architects and track your dream project from concept to completion</p>
            </div>
            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">📐</div>
              <h3 className="text-xl font-bold text-primary mb-2">For Architects</h3>
              <p className="text-gray-600">Connect with clients, manage projects, and bring visions to life</p>
            </div>
            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">🧱</div>
              <h3 className="text-xl font-bold text-primary mb-2">For Dealers</h3>
              <p className="text-gray-600">Supply materials efficiently and grow your construction business</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-architectural text-primary text-center mb-16">
            How It Works
          </h2>

          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row items-center gap-8 fade-in">
              <div className="flex-shrink-0 w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">Choose Your Role</h3>
                <p className="text-gray-600">Register as a Client, Architect, or Dealer to access your personalized dashboard</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 fade-in">
              <div className="flex-shrink-0 w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">Connect & Collaborate</h3>
                <p className="text-gray-600">Find the perfect match, discuss projects, and align on design vision</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 fade-in">
              <div className="flex-shrink-0 w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">Build Together</h3>
                <p className="text-gray-600">Track progress, manage payments, and bring your construction dreams to life</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="fade-in">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-lg opacity-90">Architects</div>
            </div>
            <div className="fade-in">
              <div className="text-5xl font-bold mb-2">1200+</div>
              <div className="text-lg opacity-90">Projects</div>
            </div>
            <div className="fade-in">
              <div className="text-5xl font-bold mb-2">300+</div>
              <div className="text-lg opacity-90">Dealers</div>
            </div>
            <div className="fade-in">
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-lg opacity-90">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-architectural mb-4">ArchConnect</h3>
              <p className="text-sm opacity-80">Connecting the construction ecosystem</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link to="/about" className="hover:opacity-100">About Us</Link></li>
                <li><Link to="/contact" className="hover:opacity-100">Contact</Link></li>
                <li><Link to="/careers" className="hover:opacity-100">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link to="/privacy" className="hover:opacity-100">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:opacity-100">Terms of Service</Link></li>
                <li><Link to="/cookies" className="hover:opacity-100">Cookie Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <p className="text-sm opacity-80 mb-2">info@archconnect.com</p>
              <p className="text-sm opacity-80">+91 98765 43210</p>
            </div>
          </div>
          <div className="border-t border-white border-opacity-20 pt-8 text-center text-sm opacity-80">
            © 2025 ArchConnect. All rights reserved. Built with passion for construction excellence.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
