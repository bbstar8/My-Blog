export default function DeleteModal({ open, onClose, onConfirm }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">Delete Post</h3>
        <p className="modal-text">Are you sure you want to delete this post?</p>
        <div className="modal-actions">
          <button className="btn btn-danger" onClick={onConfirm}>
            Yes, Delete
          </button>
          <button className="btn" onClick={onClose}>
            No, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}




