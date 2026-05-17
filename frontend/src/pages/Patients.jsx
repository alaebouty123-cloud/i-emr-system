import { useEffect, useState } from 'react'
import api from '../api/client'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'

export default function Patients() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.get('/patients/', { params: { search } }).then((res) => {
      setPatients(res.data.results || res.data)
    })
  }, [search])

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader title="Patients" subtitle="Recherchez et consultez les dossiers patients">
        <input
          className="input-field max-w-xs"
          placeholder="Rechercher…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </PageHeader>
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-800/50">
              <th className="p-4 font-semibold">Nom</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Groupe sanguin</th>
              <th className="p-4 font-semibold">Allergies</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="table-row">
                <td className="p-4 font-medium">{p.full_name || p.user?.username}</td>
                <td className="p-4 text-slate-600 dark:text-slate-400">{p.user?.email}</td>
                <td className="p-4">{p.blood_type}</td>
                <td className="p-4">{p.allergies || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!patients.length && (
          <EmptyState icon="👥" title="Aucun patient" message="Aucun résultat pour cette recherche." />
        )}
      </div>
    </div>
  )
}
