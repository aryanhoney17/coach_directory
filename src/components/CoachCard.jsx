// Shows one coach's basic information.
// The coach object and onSelect function are passed in from CoachList through props.
function CoachCard({ coach, onSelect }) {
  return (
    <li
      className="coach-card"
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        // Let keyboard users open the modal with Enter or Space too.
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <h2 className="coach-card__name">{coach.name}</h2>

      <p className="coach-card__detail">
        <span className="coach-card__label">City:</span> {coach.address.city}
      </p>

      <p className="coach-card__detail">
        <span className="coach-card__label">Company:</span>{' '}
        {coach.company.name}
      </p>
    </li>
  )
}

export default CoachCard
