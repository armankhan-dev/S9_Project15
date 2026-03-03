import React, { useEffect, useRef } from 'react'
import WeatherReport from '../components/WeatherReport'
import '../components/WeatherReport.css' // reuse styling

function WeatherForecast() {
  const reportRef = useRef()
  const [cond, setCond] = React.useState('')

  // if the report supports random function, trigger it on mount so page isn't empty
  useEffect(() => {
    if (reportRef.current && typeof reportRef.current.handleRandom === 'function') {
      reportRef.current.handleRandom()
    }
  }, [])

  // compute page animation class
  const pageClass = cond ? (
    cond.toLowerCase().includes('rain') ? 'rain' :
    cond.toLowerCase().includes('snow') ? 'snow' :
    cond.toLowerCase().includes('cloud') ? 'clouds' :
    (cond.toLowerCase().includes('sun') || cond.toLowerCase().includes('clear')) ? 'sunny' :
    ''
  ) : ''

  return (
    <div className="container mt-4" style={{ position: 'relative' }}>
      {pageClass && <div className={`page-animation ${pageClass}`}></div>}
      <h2>Weather Forecast</h2>
      <p>You can either search here or click "Random Weather" to see sample data.</p>
      <div className="card p-3">
        <WeatherReport ref={reportRef} onWeatherChange={(w) => setCond(w?.condition || '')} />
      </div>
    </div>
  )
}

export default WeatherForecast
