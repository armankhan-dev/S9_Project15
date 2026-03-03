import React from 'react'

function Reports() {
  return (
    <div className="container py-5">
      <h1>📈 Reports</h1>
      <p className="text-muted">System and user analytics reports</p>
      <div className="alert alert-info mt-4">
        <strong>ℹ️ Feature:</strong> Comprehensive analytics and reporting dashboard
      </div>
      <div className="mt-4">
        <p className="text-muted">This area is currently a placeholder. Below is a sample table of user counts by role and a link to the forecast page.</p>
        <table className="table table-sm">
          <thead>
            <tr><th>Role</th><th>Count</th></tr>
          </thead>
          <tbody>
            <tr><td>Admin</td><td>1</td></tr>
            <tr><td>User</td><td>2</td></tr>
          </tbody>
        </table>
        <p>Go to the <a onClick={() => (window.location.href = '/forecast')}>Forecast page</a> to see the weather widget.</p>
      </div>
    </div>
  )
}

export default Reports
