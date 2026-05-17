import { useEffect, useState } from 'react'
import api from '../api/client'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'

export default function Analyses() {
  const [items, setItems] = useState([])

  useEffect(() => {
    api.get('/analyses/').then((res) => setItems(res.data.results || res.data))
  }, [])

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader title="Analyses de laboratoire" subtitle="Résultats et rapports" />
      <ul className="space-y-4">
        {items.map((a) => (
          <li key={a.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-slate-900 dark:text-white">{a.title}</p>
              <Badge status={a.status === 'completed' ? 'completed' : 'pending'}>{a.status}</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{a.result || 'Résultats en attente'}</p>
            {a.file && (
              <Button
                variant="secondary"
                size="sm"
                className="mt-3"
                onClick={() => window.open(a.file, '_blank', 'noopener,noreferrer')}
              >
                Télécharger le rapport
              </Button>
            )}
          </li>
        ))}
      </ul>
      {!items.length && <EmptyState icon="🔬" title="Aucune analyse" />}
    </div>
  )
}
