import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import './login.css'



function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState('')
  const navigate = useNavigate()
  const { login, loading, error } = useContext(AuthContext)

  const userTypes = [
    { id: 'admin', label: '👨‍💼 Admin', emailValue: 'admin@example.com', passwordValue: 'admin123' },
    { id: 'user', label: '👤 User', emailValue: 'user@example.com', passwordValue: 'user123' },
    { id: 'user2', label: '👩‍💼 User 2', emailValue: 'user2@example.com', passwordValue: 'user123' }
  ]

  const handleUserTypeChange = (e) => {
    const selectedType = e.target.value
    setUserType(selectedType)
    
    if (selectedType) {
      const user = userTypes.find(u => u.id === selectedType)
      setEmail(user.emailValue)
      setPassword(user.passwordValue)
    } else {
      setEmail('')
      setPassword('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const user = await login(email, password)
      setTimeout(() => {
        navigate(user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard')
      }, 500)
    } catch (err) {
      // Error is handled by context
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🔐 Secure Login</h1>
          <p>Access your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <strong>⚠️ Error:</strong> {error}
              <button type="button" className="btn-close" onClick={() => setError(null)}></button>
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="userType" className="form-label">
              👤 Select Account Type
            </label>
            <select
              className="form-select form-select-lg"
              id="userType"
              value={userType}
              onChange={handleUserTypeChange}
              required
              disabled={loading}
            >
              <option value="">-- Choose an account --</option>
              {userTypes.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              📧 Email Address
            </label>
            <input
              type="email"
              className="form-control form-control-lg"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              🔒 Password
            </label>
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control form-control-lg"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                readOnly={!!userType}
                disabled={loading}
              />
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 mb-3"
            disabled={loading || (!userType && !email)}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Logging in...
              </>
            ) : (
              '🚀 Login'
            )}
          </button>
        </form>

        <div className="login-info mt-4">
          <h6>📋 Available Accounts:</h6>
          <ul className="small">
            <li><strong>👨‍💼 Admin</strong> - System administrator account</li>
            <li><strong>👤 User</strong> - Standard user account</li>
            <li><strong>👩‍💼 User 2</strong> - Standard user account</li>
          </ul>
        </div>


      </div>
    </div>
  )
}

export default Login
