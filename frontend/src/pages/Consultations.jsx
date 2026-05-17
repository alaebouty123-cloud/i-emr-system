import { useEffect, useState } from 'react'
import api from '../api/client'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import { useAuth } from '../context/AuthContext'

export default function Consultations() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ patient: '', symptoms: '', diagnosis: '', treatment_plan: '', notes: '' })

  const load = () => api.get('/consultations/').then((res) => setItems(res.data.results || res.data))

  useEffect(() => {
    load()
    if (user?.role !== 'patient') {
      api.get('/patients/').then((res) => setPatients(res.data.results || res.data))
    }
  }, [user])

  const create = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/consultations/', form)
      setForm({ patient: '', symptoms: '', diagnosis: '', treatment_plan: '', notes: '' })
      await load()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader
        title="Consultations"
        subtitle={user?.role === 'doctor' ? 'Enregistrez une nouvelle consultation' : 'Historique de vos consultations'}
      />

      {user?.role === 'doctor' && (
        <form onSubmit={create} className="card grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="label">Patient</label>
            <select className="input-field" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} required>
              <option value="">Sélectionner un patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>{p.full_name}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Symptômes</label>
            <textarea className="input-field" rows={2} value={form.symptoms} onChange={(e) => setForm({ ...form, symptoms: e.target.value })} />
          </div>
          <div>
            <label className="label">Diagnostic</label>
            <input className="input-field" value={form.diagnosis} onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} />
          </div>
          <div>
            <label className="label">Traitement</label>
            <input className="input-field" value={form.treatment_plan} onChange={(e) => setForm({ ...form, treatment_plan: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Notes</label>
            <textarea className="input-field" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <Button type="submit" className="md:col-span-2" disabled={loading}>
            {loading ? 'Enregistrement…' : 'Enregistrer la consultation'}
          </Button>
        </form>
      )}

      <ul className="space-y-4">
        {items.map((c) => (
          <li key={c.id} className="card">
            <p className="font-semibold text-slate-900 dark:text-white">{c.diagnosis || 'Consultation'}</p>
            <p className="text-sm text-slate-500">{new Date(c.consultation_date).toLocaleString('fr-FR')}</p>
            <p className="mt-2 text-sm"><strong>Symptômes :</strong> {c.symptoms || '—'}</p>
            {c.ai_prediction && <p className="mt-1 text-sm text-sky-600">IA : {c.ai_prediction}</p>}
          </li>
        ))}
      </ul>
      {!items.length && <EmptyState icon="📋" title="Aucune consultation" />}
    </div>
  )
}
