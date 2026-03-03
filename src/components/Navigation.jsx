import React, { useContext, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import './Navigation.css'

function Navigation() {
  const { user, logout, isAdmin } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        <a className="navbar-brand brand-logo" onClick={() => navigate(isAdmin ? '/admin-dashboard' : '/user-dashboard')}>
          🎯 Dashboard
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {isAdmin && (
              <>
                <li className="nav-item">
                  <a
                    className={`nav-link ${isActive('/admin-dashboard') ? 'active' : ''}`}
                    onClick={() => navigate('/admin-dashboard')}
                  >
                    📊 Admin Dashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className={`nav-link ${isActive('/users-management') ? 'active' : ''}`}
                    onClick={() => navigate('/users-management')}
                  >
                    👥 User Management
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className={`nav-link ${isActive('/reports') ? 'active' : ''}`}
                    onClick={() => navigate('/reports')}
                  >
                    📈 Reports
                  </a>
                </li>
              </>
            )}
            {/* common forecast link for all users */}
            <li className="nav-item">
              <a
                className={`nav-link ${isActive('/forecast') ? 'active' : ''}`}
                onClick={() => navigate('/forecast')}
              >
                🌦️ Forecast
              </a>
            </li>

            {!isAdmin && (
              <>
                <li className="nav-item">
                  <a
                    className={`nav-link ${isActive('/user-dashboard') ? 'active' : ''}`}
                    onClick={() => navigate('/user-dashboard')}
                  >
                    📱 My Dashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className={`nav-link ${isActive('/my-profile') ? 'active' : ''}`}
                    onClick={() => navigate('/my-profile')}
                  >
                    👤 Profile
                  </a>
                </li>
              </>
            )}

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle user-menu"
                href="#"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {user?.avatar} {user?.name}
              </a>
              <ul className={`dropdown-menu dropdown-menu-end ${showDropdown ? 'show' : ''}`}>
                <li>
                  <a
                    className="dropdown-item"
                    onClick={() => navigate('/profile')}
                  >
                    👤 My Profile
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    onClick={() => navigate('/settings')}
                  >
                    ⚙️ Settings
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="navbar-text ms-3">
          <small>{user?.role.toUpperCase()}</small>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
