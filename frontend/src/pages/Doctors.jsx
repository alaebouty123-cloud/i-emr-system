import { useEffect, useState } from 'react'
import api from '../api/client'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'

export default function Doctors() {
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    api.get('/doctors/').then((res) => setDoctors(res.data.results || res.data))
  }, [])

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader title="Médecins" subtitle="Équipe médicale et spécialisations" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((d) => (
          <article key={d.id} className="card transition hover:border-sky-300 dark:hover:border-sky-700">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-2xl dark:bg-sky-900/40">🩺</span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{d.full_name}</p>
                <p className="text-sm text-sky-600 dark:text-sky-400">{d.specialization}</p>
                <p className="mt-2 text-xs text-slate-500">{d.user?.email}</p>
                {d.availability && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{d.availability}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {!doctors.length && <EmptyState icon="🩺" title="Aucun médecin" />}
    </div>
  )
}
