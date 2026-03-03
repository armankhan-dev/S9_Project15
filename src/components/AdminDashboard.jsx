import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import WeatherReport from './WeatherReport'
import './AdminDashboard.css'

function AdminDashboard() {
  const { user } = useContext(AuthContext)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])

  useEffect(() => {
    // Simulate API call to fetch dashboard data
    const fetchData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setStats({
        totalUsers: 156,
        activeUsers: 89,
        totalRevenue: '$45,230',
        systemHealth: '98%',
        newSignups: 23,
        activeNow: 34
      })

      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', joined: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active', joined: '2024-02-01' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive', joined: '2024-01-20' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'user', status: 'active', joined: '2024-02-10' },
        { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', role: 'user', status: 'active', joined: '2024-02-15' },
      ])

      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      <div className="container-fluid py-4">
        <div className="dashboard-header mb-4">
          <h1>👋 Welcome, {user?.name}!</h1>
          <p className="text-muted">Admin Dashboard - System Overview</p>
        </div>

        {/* Weather panel */}
        <div className="row mb-4">
          <div className="col-12 mb-3">
            <WeatherReport />
          </div>
        </div>
        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-6 col-lg-3 mb-3">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h6 className="stat-label">Total Users</h6>
                <h2 className="stat-value">{stats.totalUsers}</h2>
                <small className="text-success">↑ 12% from last month</small>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="stat-card">
              <div className="stat-icon">✨</div>
              <div className="stat-content">
                <h6 className="stat-label">Active Users</h6>
                <h2 className="stat-value">{stats.activeUsers}</h2>
                <small className="text-info">Currently online</small>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <h6 className="stat-label">Total Revenue</h6>
                <h2 className="stat-value">{stats.totalRevenue}</h2>
                <small className="text-success">↑ 25% from last month</small>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="stat-card">
              <div className="stat-icon">🏥</div>
              <div className="stat-content">
                <h6 className="stat-label">System Health</h6>
                <h2 className="stat-value">{stats.systemHealth}</h2>
                <small className="text-success">Excellent</small>
              </div>
            </div>
          </div>
        </div>

        {/* New Signups & Activity */}
        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <div className="card activity-card">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">📊 New Signups</h5>
              </div>
              <div className="card-body">
                <div className="large-stat">
                  <span className="number">{stats.newSignups}</span>
                  <span className="label">this week</span>
                </div>
                <div className="progress mt-3">
                  <div className="progress-bar" style={{ width: '65%' }}>65%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-3">
            <div className="card activity-card">
              <div className="card-header bg-success text-white">
                <h5 className="mb-0">🟢 Active Now</h5>
              </div>
              <div className="card-body">
                <div className="large-stat">
                  <span className="number">{stats.activeNow}</span>
                  <span className="label">users online</span>
                </div>
                <div className="progress mt-3">
                  <div className="progress-bar bg-success" style={{ width: '78%' }}>78%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Users Table */}
        <div className="card">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">📋 Recent Users</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td><span className="badge bg-primary">{u.role}</span></td>
                      <td>
                        <span className={`badge bg-${u.status === 'active' ? 'success' : 'secondary'}`}>
                          {u.status}
                        </span>
                      </td>
                      <td>{u.joined}</td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
