import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [keyword, setKeyword] = useState('')
  const [joke, setJoke] = useState('')
  const [emojis, setEmojis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [jokeCount, setJokeCount] = useState(0)
  const [wellnessMessage, setWellnessMessage] = useState(false)

  useEffect(() => {
    const count = sessionStorage.getItem('jokeCount')
    if (count) {
      setJokeCount(parseInt(count, 10))
      if (parseInt(count, 10) >= 3) {
        setWellnessMessage(true)
      }
    }
  }, [])

  const incrementJokeCount = () => {
    const newCount = jokeCount + 1;
    setJokeCount(newCount);
    sessionStorage.setItem('jokeCount', newCount);
    if (newCount >= 3) {
      setWellnessMessage(true);
    }
  };

  const generateJoke = async (isRandom = false) => {
    if (jokeCount >= 3) {
      setWellnessMessage(true);
      return;
    }

    if (!isRandom && !keyword.trim()) {
      setError('Please enter an idea for the joke!');
      return;
    }

    if (!isRandom && keyword.trim().split(/\s+/).length > 1) {
      setError('Please enter a single word only.');
      return;
    }

    setLoading(true);
    setError('');
    setJoke('');
    setEmojis('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const url = isRandom ? `${apiBase}/api/jokes/random` : `${apiBase}/api/jokes/generate`;
      const body = isRandom ? {} : { keyword: keyword.trim() };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (response.ok) {
        setJoke(data.joke);
        setEmojis(data.emojis);
        incrementJokeCount();
      } else {
        setError(data.error || 'Failed to generate joke');
      }
    } catch (err) {
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1 className="display-lg">Would you like to hear a knock knock joke?</h1>
      </header>

      <main className="glass-card">
        {wellnessMessage ? (
          <div className="wellness-container">
             <p className="headline-md">Time to take a break! Resume the fun tomorrow 😊</p>
          </div>
        ) : (
          <>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter an idea for the joke"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                disabled={loading}
                className="joke-input"
              />
              {error && <p className="error-message body-sm">{error}</p>}
            </div>

            <div className="button-group">
              <button
                onClick={() => generateJoke(false)}
                disabled={loading || !keyword.trim()}
                className="btn btn-primary"
              >
                {loading ? 'Generating...' : 'Generate'}
              </button>
              <button
                onClick={() => generateJoke(true)}
                disabled={loading}
                className="btn btn-secondary"
              >
                Surprise Me
              </button>
            </div>

             <div className="joke-display">
                {joke && (
                    <>
                        <p className="body-lg joke-text">{joke}</p>
                        <p className="emojis">{emojis}</p>
                    </>
                )}
             </div>
             <div className="progress-indicator body-sm">
                Jokes generated: {jokeCount} / 3
             </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
