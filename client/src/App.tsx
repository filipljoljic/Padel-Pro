import { useEffect, useState } from 'react'
import './index.css'

function App() {
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setStatus(data.message))
      .catch(err => setStatus('Error connecting to backend'));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">🎾 Padel Pro</h1>
        <p className="text-gray-600">{status || 'Connecting...'}</p>
      </div>
    </div>
  )
}

export default App
