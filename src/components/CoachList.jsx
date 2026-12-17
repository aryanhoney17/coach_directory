import CoachCard from './CoachCard.jsx'

// Renders every coach as a card inside a responsive grid.
function CoachList({ coaches, onSelectCoach }) {
  if (coaches.length === 0) {
    return (
      <div className="empty-state">
        {/* Simple magnifying glass drawn with CSS; hidden from screen readers. */}
        <span className="empty-state__icon" aria-hidden="true"></span>
        <p>No coaches found. Try another name.</p>
      </div>
    )
  }

  return (
    <ul className="coach-grid">
      {coaches.map((coach) => (
        // key={coach.id} gives each card a stable identity for React.
        // coach={coach} passes this coach's data down to CoachCard as props.
        // onSelect tells App which coach was clicked when the card is selected.
        <CoachCard
          key={coach.id}
          coach={coach}
          onSelect={() => onSelectCoach(coach)}
        />
      ))}
    </ul>
  )
}

export default CoachList
