import Button from './Button'

export default function EmptyState({ icon = '📭', title, message, actionLabel, actionTo, onAction }) {
  return (
    <div className="card flex flex-col items-center py-12 text-center animate-fade-in">
      <span className="text-4xl">{icon}</span>
      <p className="mt-4 font-semibold text-slate-800 dark:text-slate-100">{title}</p>
      {message && <p className="mt-2 max-w-sm text-sm text-slate-500">{message}</p>}
      {actionLabel && (actionTo ? (
        <Button to={actionTo} className="mt-6">{actionLabel}</Button>
      ) : onAction ? (
        <Button type="button" onClick={onAction} className="mt-6">{actionLabel}</Button>
      ) : null)}
    </div>
  )
}
