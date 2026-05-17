const STATUS_CLASS = {
  scheduled: 'badge-scheduled',
  confirmed: 'badge-confirmed',
  completed: 'badge-completed',
  cancelled: 'badge-cancelled',
  no_show: 'badge-cancelled',
  pending: 'badge-pending',
}

export default function Badge({ status, children }) {
  const label = children || status
  const cls = STATUS_CLASS[status] || 'badge-pending'
  return <span className={`badge ${cls}`}>{label}</span>
}
