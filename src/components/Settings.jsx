import React from 'react'

function Settings() {
  return (
    <div className="container py-5">
      <h1>⚙️ Settings</h1>
      <p className="text-muted mb-4">Manage your account settings</p>

      <div className="row">
        <div className="col-md-8">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">🔒 Security Settings</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Change Password</label>
                <button className="btn btn-outline-primary">Change Password</button>
              </div>
              <div>
                <label className="form-label">Two-Factor Authentication</label>
                <button className="btn btn-outline-success">Enable 2FA</button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">🔔 Notification Settings</h5>
            </div>
            <div className="card-body">
              <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" id="emailNotif" defaultChecked />
                <label className="form-check-label" htmlFor="emailNotif">
                  Email Notifications
                </label>
              </div>
              <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" id="pushNotif" defaultChecked />
                <label className="form-check-label" htmlFor="pushNotif">
                  Push Notifications
                </label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="smsNotif" />
                <label className="form-check-label" htmlFor="smsNotif">
                  SMS Notifications
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
