import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    setUserRole(role)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('userName')
    navigate('/login')
  }

  const getNavItems = () => {
    switch (userRole) {
      case 'user':
        return [
          { label: 'Find Architects', path: '/user/dashboard' },
          { label: 'My Projects', path: '/projects' },
          { label: 'My Profile', path: '/profile' },
          { label: 'ArcAI Chat', path: '/arcai' },
        ]
      case 'architect':
        return [
          { label: 'Find Clients', path: '/architect/dashboard' },
          { label: 'Ongoing Projects', path: '/projects' },
          { label: 'My Profile', path: '/profile' },
          { label: 'ArcAI Chat', path: '/arcai' },
        ]
      case 'interior':
        return [
          { label: 'Find Clients', path: '/interior/dashboard' },
          { label: 'My Projects', path: '/projects' },
          { label: 'My Profile', path: '/profile' },
          { label: 'ArcAI Chat', path: '/arcai' },
        ]
      case 'dealer':
        return [
          { label: 'Supply Requests', path: '/dealer/dashboard' },
          { label: 'Material Orders', path: '/projects' },
          { label: 'My Profile', path: '/profile' },
          { label: 'ArcAI Chat', path: '/arcai' },
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()

  return (
    <nav className="bg-white shadow-architectural sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary text-architectural">
                ArchConnect
              </div>
              <div className="text-xs text-steel hidden sm:block">
                Design • Build • Connect
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="text-primary hover:text-accent transition-colors duration-300 font-medium text-sm"
              >
                {item.label}
              </Link>
            ))}
            {userRole && (
              <button
                onClick={handleLogout}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-accent transition-all duration-300 btn-hover font-medium text-sm"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary hover:text-accent p-2"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 slide-in">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="block px-3 py-2 rounded-md text-primary hover:bg-blueprint hover:text-accent transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {userRole && (
              <button
                onClick={() => {
                  handleLogout()
                  setIsOpen(false)
                }}
                className="w-full text-left px-3 py-2 rounded-md text-primary hover:bg-blueprint hover:text-accent transition-colors duration-300"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
