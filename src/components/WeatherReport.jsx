import React, { useState } from 'react'
import './WeatherReport.css'

const WeatherReport = React.forwardRef((props, ref) => {
  const [location, setLocation] = useState('New York, NY')
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // log key to help debug env loading issues
  React.useEffect(() => {
    console.log('import.meta.env', import.meta.env)
  }, [])

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)

    try {
      const key = import.meta.env.VITE_WEATHER_API_KEY || ''
      if (!key) {
        throw new Error('API key missing – add VITE_WEATHER_API_KEY to .env')
      }

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${key}&units=imperial`
      )
      if (!res.ok) {
        if (res.status === 401) {
          throw new Error('Invalid API key')
        }
        throw new Error('Location not found')
      }
      const json = await res.json()
      setLocation(`${json.name}, ${json.sys.country}`)
      setWeather({
        temp: `${Math.round(json.main.temp)}°F`,
        condition: json.weather[0].main,
        feels: `${Math.round(json.main.feels_like)}°F`,
        humidity: `${json.main.humidity}%`,
        wind: `${Math.round(json.wind.speed)} mph ${json.wind.deg}°`,
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      setQuery('')
    }
  }

  const handleRandom = () => {
    const locations = ['Springfield', 'Tokyo', 'Paris', 'Nairobi', 'Rio de Janeiro']
    const conditions = ['Sunny', 'Cloudy', 'Rain', 'Snow', 'Windy', 'Stormy']
    const rand = (arr) => arr[Math.floor(Math.random() * arr.length)]
    const temp = `${Math.floor(Math.random() * 80) + 20}°F`
    setLocation(rand(locations))
    setWeather({
      temp,
      condition: rand(conditions),
      feels: `${Math.floor(Math.random() * 80) + 20}°F`,
      humidity: `${Math.floor(Math.random() * 100)}%`,
      wind: `${Math.floor(Math.random() * 20)} mph`,
    })
  }

  // expose handleRandom via ref
  React.useImperativeHandle(ref, () => ({
    handleRandom,
  }))

  const animationClass = weather ? (
    weather.condition.toLowerCase().includes('rain') ? 'rain' :
    weather.condition.toLowerCase().includes('snow') ? 'snow' :
    weather.condition.toLowerCase().includes('cloud') ? 'clouds' :
    (weather.condition.toLowerCase().includes('sun') || weather.condition.toLowerCase().includes('clear')) ? 'sunny' :
    ''
  ) : ''

  // notify parent of weather changes
  React.useEffect(() => {
    if (props.onWeatherChange) {
      props.onWeatherChange(weather)
    }
  }, [weather])

  return (
    <div className="weather-service">
      {animationClass && <div className={`weather-animation ${animationClass}`}></div>}
      <form className="weather-search" onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control"
          placeholder="Search for weather by city, zip code, or coordinates"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
        />
        <button className="btn btn-primary me-2" disabled={loading || !query.trim()}>
          {loading ? '...' : 'Search'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleRandom} disabled={loading}>
          Random Weather
        </button>
      </form>

      {error && <div className="text-danger mb-2">{error}</div>}

      {weather && (
        <>
          <div className="weather-display">
            <div className="weather-header">
              <h3>{location}</h3>
              <p className="weather-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>
            <div className="weather-main">
              <div className="weather-icon">☀️</div>
              <div className="weather-temp">{weather.temp}</div>
            </div>
            <div className="weather-condition">{weather.condition}</div>
            <div className="weather-details">
              <div>Feels like {weather.feels}</div>
              <div>Humidity {weather.humidity}</div>
              <div>Wind {weather.wind}</div>
            </div>
          </div>

          {/* example dashboard image below search results */}
          <div className="mt-4">
            <img
              src="/weather-dashboard.png"
              alt="Forecast example"
              className="img-fluid"
              style={{ maxHeight: '300px', objectFit: 'contain' }}
            />
            <p className="text-muted small">Example forecast dashboard layout</p>
          </div>
        </>
      )}
    </div>
  )
})

export default WeatherReport
