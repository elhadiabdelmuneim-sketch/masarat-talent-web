import './Chip.css'

// Status chip used on shortlists: every status is shown as an icon and a word.
const icons = {
  verified: (
    <path
      d="M4.5 10.5l3.5 3.5 7.5-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  pending: (
    <>
      <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M10 6v4.4l2.8 1.7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  flagged: (
    <path
      d="M5 17.5V3.5h9.5l-2.2 3.4 2.2 3.4H5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
}

const labels = { verified: 'Verified', pending: 'Pending', flagged: 'Flagged' }

export default function Chip({ status }) {
  return (
    <span className={`chip chip--${status}`}>
      <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        {icons[status]}
      </svg>
      {labels[status]}
    </span>
  )
}
