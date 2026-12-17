// Shows one coach's full details in a modal on top of the list.
// coach is the selected coach object and onClose closes the modal.
function CoachDetailsModal({ coach, onClose }) {
  return (
    // Clicking the dark background (overlay) closes the modal.
    <div className="modal-overlay" onClick={onClose}>
      {/* Clicking inside the modal box must not reach the overlay,
          so we stop the click event from bubbling up. */}
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="coach-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="coach-modal-title" className="modal-title">
            {coach.name}
          </h2>
          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <p className="modal-detail">
          <span className="modal-label">Email:</span> {coach.email}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Phone:</span> {coach.phone}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Website:</span> {coach.website}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Company:</span> {coach.company.name}
        </p>
        <p className="modal-detail">
          <span className="modal-label">City:</span> {coach.address.city}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Street:</span> {coach.address.street}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Suite:</span> {coach.address.suite}
        </p>
        <p className="modal-detail">
          <span className="modal-label">Zipcode:</span> {coach.address.zipcode}
        </p>
      </div>
    </div>
  )
}

export default CoachDetailsModal
