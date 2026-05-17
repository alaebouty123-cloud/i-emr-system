export default function StatCard({ title, value, icon, color = 'medical' }) {
  const colors = {
    medical: 'from-sky-500/20 to-cyan-500/20 text-sky-700 dark:text-sky-300',
    green: 'from-emerald-500/20 to-teal-500/20 text-emerald-700 dark:text-emerald-300',
    amber: 'from-amber-500/20 to-orange-500/20 text-amber-700 dark:text-amber-300',
    purple: 'from-violet-500/20 to-purple-500/20 text-violet-700 dark:text-violet-300',
  }
  return (
    <div className="card flex items-center gap-4">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl ${colors[color] || colors.medical}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{value ?? 0}</p>
      </div>
    </div>
  )
}
