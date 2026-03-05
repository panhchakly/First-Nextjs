import { Suspense } from 'react'
import { Weather } from '../Weather'

export default function WeatherPage() {
  return (
    <div>
      <h1>Weather</h1>
      <Suspense fallback={<p>Loading weather...</p>}>
        <Weather />
      </Suspense>
    </div>
  )
}