import { useState, useEffect } from 'react'
import JokeDisplay from './components/JokeDisplay'
import FetchButton from './components/FetchButton'

function App() {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true)

    try {
      const res = await fetch('https://v2.jokeapi.dev/joke/Programming?type=single')
      if (res.ok === false) throw new Error('Network response was not okay')
      const data = await res.json()
      setJoke(data.joke || 'No joke found.')
    } catch (err) {
      console.error('Failed to fetch joke:', err)
      setJoke('Failed to load joke.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleFetch()
  }, [])

  return (
    <div className="app">
      <h1>Programming Jokes</h1>
      <JokeDisplay joke={joke} loading={loading} />
      <FetchButton fetchJoke={handleFetch} />
    </div>
  )
}

export default App
