import { useState } from 'react'
import InputBox from './components/InputBox.jsx'
import Results from './components/Results.jsx'

// Local FastAPI backend address.
const API_URL = 'http://localhost:8000/analyze'

export default function App() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleAnalyze() {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        // Try to surface the backend's error detail if present.
        let detail = `Request failed with status ${response.status}`
        try {
          const errBody = await response.json()
          if (errBody?.detail) detail = errBody.detail
        } catch {
          // response body wasn't JSON, keep the default message
        }
        throw new Error(detail)
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(
        err.message ||
          'Something went wrong while analyzing this document. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Read Before You Click</h1>
        <p className="app-subtitle">
          Paste any Terms & Conditions or Privacy Policy and get an instant,
          plain-English breakdown.
        </p>
      </header>

      <main className="app-main">
        <InputBox
          text={text}
          onTextChange={setText}
          onAnalyze={handleAnalyze}
          loading={loading}
        />

        {error && <div className="error-banner">⚠️ {error}</div>}

        {result && <Results data={result} />}
      </main>
    </div>
  )
}
