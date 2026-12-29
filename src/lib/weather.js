export async function geocode(city) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`
  )
  if (!res.ok) throw new Error('Failed to find the city')
  const data = await res.json()
  if (!data.results?.length) throw new Error('City not found')
  const { latitude, longitude, name, country } = data.results[0]
  return { lat: latitude, lon: longitude, name, country }
}

export async function getWeather(lat, lon) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto`
  )
  if (!res.ok) throw new Error('Failed collect the data')
  const data = await res.json()
  return {
    temp: Math.round(data.current.temperature_2m),
    code: data.current.weather_code,
    wind: Math.round(data.current.wind_speed_10m),
    humidity: data.current.relative_humidity_2m,
  }
}