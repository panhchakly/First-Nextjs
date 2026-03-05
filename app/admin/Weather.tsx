export async function Weather() {
  const response = await fetch('http://localhost:3000/api/admin/dashboard/weather', {
    cache: 'no-store'
  })
  const weather = await response.json()

  return <div><p>{weather.condition} - {weather.temperature}°F</p></div>
}