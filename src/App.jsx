import { useEffect, useState } from 'react'
import CoachList from './components/CoachList.jsx'
import CoachDetailsModal from './components/CoachDetailsModal.jsx'
import './App.css'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function App() {
  const [coaches, setCoaches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOption, setSortOption] = useState('default')
  // null means no modal is open; an object means that coach's modal is open.
  const [selectedCoach, setSelectedCoach] = useState(null)

  useEffect(() => {
    async function fetchCoaches() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(API_URL)

        // fetch() does not reject on HTTP errors (like 404 or 500),
        // so we check response.ok ourselves.
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setCoaches(data)
      } catch (err) {
        setError(err.message || 'Something went wrong while loading coaches.')
      } finally {
        setLoading(false)
      }
    }

    fetchCoaches()
  }, [])

  // Filter the coaches that are already loaded. Typing only updates
  // searchTerm state, so this never makes another API request.
  const filteredCoaches = coaches.filter((coach) =>
    coach.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  )

  // Sort a copy of the filtered list so the original array stays unchanged.
  // Sorting happens after filtering, so search and sort work together.
  const sortedCoaches = [...filteredCoaches].sort((coachA, coachB) => {
    if (sortOption === 'name-asc') {
      return coachA.name.localeCompare(coachB.name)
    }
    if (sortOption === 'name-desc') {
      return coachB.name.localeCompare(coachA.name)
    }
    if (sortOption === 'city-asc') {
      return coachA.address.city.localeCompare(coachB.address.city)
    }
    if (sortOption === 'city-desc') {
      return coachB.address.city.localeCompare(coachA.address.city)
    }
    // Default order keeps the filtered list in its original order.
    return 0
  })

  return (
    <main className="app">
      <h1>Coach Directory</h1>

      {loading && <p>Loading coaches...</p>}

      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Search coaches by name..."
              aria-label="Search coaches by name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button
              type="button"
              className="clear-search-button"
              onClick={() => setSearchTerm('')}
              disabled={searchTerm === ''}
            >
              Clear
            </button>
          </div>

          <div className="sort-bar">
            <label className="sort-label" htmlFor="coach-sort">
              Sort by:
            </label>
            <select
              id="coach-sort"
              className="sort-select"
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value)}
            >
              <option value="default">Default order</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="city-asc">City: A to Z</option>
              <option value="city-desc">City: Z to A</option>
            </select>
          </div>

          <CoachList
            coaches={sortedCoaches}
            onSelectCoach={setSelectedCoach}
          />
        </>
      )}

      {selectedCoach && (
        <CoachDetailsModal
          coach={selectedCoach}
          onClose={() => setSelectedCoach(null)}
        />
      )}
    </main>
  )
}

export default App
