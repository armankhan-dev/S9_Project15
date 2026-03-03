import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import WeatherReport from './WeatherReport'
import './UserDashboard.css'

function UserDashboard() {
  const { user } = useContext(AuthContext)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setUserData({
        profile: {
          name: user?.name,
          email: user?.email,
          phone: '+1 (555) 123-4567',
          joinDate: '2024-01-15',
          location: 'New York, USA'
        },
        stats: {
          totalActivities: 45,
          completedTasks: 32,
          pendingTasks: 8,
          lastActive: '2 hours ago'
        },
        recentActivities: [
          { id: 1, title: 'Viewed Project Dashboard', date: '2024-03-02 15:30', icon: '👁️' },
          { id: 2, title: 'Completed Task #1025', date: '2024-03-02 14:15', icon: '✅' },
          { id: 3, title: 'Updated Profile', date: '2024-03-01 11:45', icon: '🔧' },
          { id: 4, title: 'Downloaded Report', date: '2024-03-01 09:20', icon: '📥' },
          { id: 5, title: 'Shared Document', date: '2024-02-28 16:00', icon: '📤' },
        ]
      })

      setLoading(false)
    }

    fetchData()
  }, [user])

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
    <div className="user-dashboard">
      <div className="container-fluid py-4">
        <div className="dashboard-header mb-4">
          <h1>{user?.avatar} Welcome, {userData?.profile.name}!</h1>
          <p className="text-muted">Your personal dashboard</p>
        </div>

        {/* Weather Panel */}
        <div className="row mb-4">
          <div className="col-12">
            <WeatherReport />
          </div>
        </div>
        <div className="row">
          {/* Profile Card */}
          <div className="col-lg-4 mb-4">
            <div className="profile-card">
              <div className="profile-header">
                <div className="avatar">{user?.avatar}</div>
                <h3>{userData?.profile.name}</h3>
                <p className="text-muted">{user?.email}</p>
              </div>
              <div className="profile-details">
                <div className="detail-item">
                  <span className="label">📱 Phone</span>
                  <span className="value">{userData?.profile.phone}</span>
                </div>
                <div className="detail-item">
                  <span className="label">📍 Location</span>
                  <span className="value">{userData?.profile.location}</span>
                </div>
                <div className="detail-item">
                  <span className="label">📅 Member Since</span>
                  <span className="value">{userData?.profile.joinDate}</span>
                </div>
                <div className="detail-item">
                  <span className="label">⏱️ Last Active</span>
                  <span className="value">{userData?.stats.lastActive}</span>
                </div>
              </div>
              <button className="btn btn-primary w-100 mt-3">✏️ Edit Profile</button>
            </div>
          </div>

          {/* Stats & Activities */}
          <div className="col-lg-8">
            {/* Quick Stats */}
            <div className="row mb-4">
              <div className="col-md-6 mb-3">
                <div className="quick-stat">
                  <div className="icon">📊</div>
                  <div className="content">
                    <h6>Total Activities</h6>
                    <h2>{userData?.stats.totalActivities}</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="quick-stat">
                  <div className="icon">✅</div>
                  <div className="content">
                    <h6>Completed Tasks</h6>
                    <h2>{userData?.stats.completedTasks}</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="quick-stat">
                  <div className="icon">⏳</div>
                  <div className="content">
                    <h6>Pending Tasks</h6>
                    <h2>{userData?.stats.pendingTasks}</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="quick-stat">
                  <div className="icon">🎯</div>
                  <div className="content">
                    <h6>Completion Rate</h6>
                    <h2>{Math.round((userData?.stats.completedTasks / userData?.stats.totalActivities) * 100)}%</h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="card">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">📜 Recent Activities</h5>
              </div>
              <div className="card-body p-0">
                <div className="activity-list">
                  {userData?.recentActivities.map((activity, index) => (
                    <div key={activity.id} className={`activity-item ${index !== userData.recentActivities.length - 1 ? 'border-bottom' : ''}`}>
                      <div className="activity-icon">{activity.icon}</div>
                      <div className="activity-content">
                        <p className="activity-title">{activity.title}</p>
                        <small className="text-muted">{activity.date}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="row mt-4">
          <div className="col-md-4 mb-3">
            <div className="action-card">
              <div className="action-icon">📋</div>
              <h6>View Tasks</h6>
              <p>Check your pending tasks</p>
              <button className="btn btn-outline-primary btn-sm">Open</button>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="action-card">
              <div className="action-icon">📊</div>
              <h6>View Reports</h6>
              <p>Check your performance</p>
              <button className="btn btn-outline-primary btn-sm">Open</button>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="action-card">
              <div className="action-icon">⚙️</div>
              <h6>Settings</h6>
              <p>Manage your account</p>
              <button className="btn btn-outline-primary btn-sm">Open</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
