import { useState, useEffect } from 'react'
import { geocode, getWeather } from './lib/weather'
import { getTheme } from './lib/themes'
import SearchBar from './components/searchbar'
import WeatherCard from './components/weathercard'

export default function App() {
  const [city, setCity] = useState('')
  const [state, setState] = useState('idle') // idle | loading | error | success
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const DEFAULT_CITY = 'Kuala Lumpur'

  async function handleSearch(e) {
    e?.preventDefault()
    if (!city.trim()) return
    setState('loading')
    setError('')
    try {
      const loc = await geocode(city)
      const weather = await getWeather(loc.lat, loc.lon)
      setData({ ...weather, location: loc })
      setState('success')
    } catch (err) {
      setError(err.message)
      setState('error')
    }
  }

  useEffect(() => {
    setCity(DEFAULT_CITY)
  }, [])

  useEffect(() => {
    if (city === DEFAULT_CITY) handleSearch()
  }, [city])

  const theme = data ? getTheme(data.code) : getTheme(-1)

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${theme.bg} transition-all duration-700 p-6 flex flex-col items-center`}
    >
      <h1 className="text-3xl font-bold text-slate-800 mt-8 mb-2">
        Weather Vibe
      </h1>
      <p className="text-slate-600 mb-8 text-sm">
        Cuaca hari ini, tapi versi mood-nya.
      </p>

      <SearchBar value={city} onChange={setCity} onSubmit={handleSearch} />

      {state === 'loading' && (
        <div className="mt-12 text-slate-500 animate-pulse">Mengambil cuaca...</div>
      )}

      {state === 'error' && (
        <div className="mt-12 text-red-600 bg-red-50 px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {state === 'success' && data && (
        <WeatherCard data={data} theme={theme} />
      )}

      <footer className="mt-auto pt-8 text-xs text-slate-400">
        Project iseng • Open-Meteo API
      </footer>
    </div>
  )
}