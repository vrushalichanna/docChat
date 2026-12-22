import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  status: string
}

const healthUrl = 'http://localhost:3001/api/health'

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(healthUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`)
        }
        return response.json() as Promise<HealthResponse>
      })
      .then((data) => {
        setHealth(data)
      })
      .catch((caught: unknown) => {
        const message = caught instanceof Error ? caught.message : 'Unknown error'
        setError(message)
      })
  }, [])

  return (
    <main>
      <h1>docChat</h1>
      <p>Result of GET /api/health</p>
      {error && <p className="error">Could not reach the server: {error}</p>}
      {!error && !health && <p>Loading...</p>}
      {health && <pre>{JSON.stringify(health, null, 2)}</pre>}
    </main>
  )
}

export default App
