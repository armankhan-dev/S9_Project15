import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function MyProfile() {
  const { user } = useContext(AuthContext)

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">👤 My Profile</h5>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                <div style={{ fontSize: '64px', lineHeight: '1' }}>{user?.avatar}</div>
                <h3 className="mt-3">{user?.name}</h3>
                <p className="text-muted">{user?.email}</p>
              </div>

              <div className="list-group">
                <div className="list-group-item">
                  <h6 className="mb-1">Role</h6>
                  <span className={`badge bg-${user?.role === 'admin' ? 'danger' : 'success'}`}>
                    {user?.role.toUpperCase()}
                  </span>
                </div>
                <div className="list-group-item">
                  <h6 className="mb-1">Permissions</h6>
                  <div>
                    {user?.permissions.map((perm, idx) => (
                      <span key={idx} className="badge bg-info me-2 mb-2">
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="list-group-item">
                  <h6 className="mb-1">Account Status</h6>
                  <span className="badge bg-success">Active</span>
                </div>
              </div>

              <button className="btn btn-primary w-100 mt-4">✏️ Edit Profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile
