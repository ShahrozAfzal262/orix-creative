export default function AnnouncementBar({ onClose }) {
  return (
    <div className="announce">
      <p>FREE SHIPPING ON ALL ORDERS. T&amp;C APPLY</p>
      <button onClick={onClose} aria-label="Close announcement">CLOSE (X)</button>
    </div>
  )
}
