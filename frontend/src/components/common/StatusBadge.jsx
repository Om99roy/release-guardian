const variants = {
  success: 'badge-success',
  danger: 'badge-danger',
  warning: 'badge-warning',
  info: 'badge-info',
  neutral: 'badge-neutral',
}

export default function StatusBadge({ children, tone = 'neutral', dot = false }) {
  return (
    <span className={`status-badge ${variants[tone] || variants.neutral}`}>
      {dot && <span className="status-dot" />}
      {children}
    </span>
  )
}
