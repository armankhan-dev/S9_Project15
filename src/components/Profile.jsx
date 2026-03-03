import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'

function Profile() {
  const { user, updateProfile } = useContext(AuthContext)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(formData)
    alert('Profile updated successfully!')
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <h1>{user?.avatar} My Profile</h1>
          <p className="text-muted mb-4">Update your personal information</p>

          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Role</label>
                  <input
                    type="text"
                    className="form-control"
                    value={user?.role.toUpperCase()}
                    disabled
                  />
                </div>

                <button type="submit" className="btn btn-primary">💾 Save Changes</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
