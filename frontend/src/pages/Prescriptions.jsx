import { useEffect, useState } from 'react'
import api from '../api/client'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import { useAuth } from '../context/AuthContext'

const COPY = {
  patient: {
    subtitle: 'Consultez et exportez les ordonnances délivrées par votre médecin',
    empty: 'Les ordonnances délivrées par votre médecin apparaîtront ici après une consultation.',
  },
  doctor: {
    subtitle: 'Ordonnances émises pour vos patients (liées aux consultations)',
    empty: 'Créez d\'abord une consultation, puis une ordonnance associée. Elles apparaîtront ici.',
  },
  admin: {
    subtitle: 'Vue globale des ordonnances du système',
    empty: 'Aucune ordonnance enregistrée pour le moment.',
  },
}

const emptyRxForm = { consultation: '', medications: '', dosage_instructions: '', duration: '', notes: '' }

export default function Prescriptions() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [consultations, setConsultations] = useState([])
  const [rxForm, setRxForm] = useState(emptyRxForm)
  const [creating, setCreating] = useState(false)
  const [downloading, setDownloading] = useState(null)
  const copy = COPY[user?.role] || COPY.patient
  const canCreate = user?.role === 'doctor' || user?.role === 'admin'

  const load = () => api.get('/prescriptions/').then((res) => setItems(res.data.results || res.data))

  useEffect(() => {
    load()
    if (canCreate) {
      api.get('/consultations/').then((res) => setConsultations(res.data.results || res.data))
    }
  }, [canCreate])

  const createPrescription = async (e) => {
    e.preventDefault()
    setCreating(true)
    try {
      await api.post('/prescriptions/', rxForm)
      setRxForm(emptyRxForm)
      await load()
    } finally {
      setCreating(false)
    }
  }

  const downloadPdf = async (id) => {
    setDownloading(id)
    try {
      const { data } = await api.get(`/prescriptions/${id}/export_pdf/`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([data], { type: 'application/pdf' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `ordonnance_${id}.pdf`
      link.click()
      window.URL.revokeObjectURL(url)
    } finally {
      setDownloading(null)
    }
  }

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader title="Ordonnances" subtitle={copy.subtitle} />

      {canCreate && (
        <form onSubmit={createPrescription} className="card grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="label">Consultation</label>
            <select
              className="input-field"
              value={rxForm.consultation}
              onChange={(e) => setRxForm({ ...rxForm, consultation: e.target.value })}
              required
            >
              <option value="">Choisir une consultation</option>
              {consultations.map((c) => (
                <option key={c.id} value={c.id}>
                  #{c.id} — {c.patient_detail?.full_name || 'Patient'} — {c.diagnosis || 'Sans diagnostic'}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Médicaments</label>
            <textarea
              className="input-field"
              rows={3}
              placeholder="Un médicament par ligne"
              value={rxForm.medications}
              onChange={(e) => setRxForm({ ...rxForm, medications: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label">Posologie</label>
            <input
              className="input-field"
              value={rxForm.dosage_instructions}
              onChange={(e) => setRxForm({ ...rxForm, dosage_instructions: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Durée</label>
            <input
              className="input-field"
              placeholder="Ex. 7 jours"
              value={rxForm.duration}
              onChange={(e) => setRxForm({ ...rxForm, duration: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Notes</label>
            <input
              className="input-field"
              value={rxForm.notes}
              onChange={(e) => setRxForm({ ...rxForm, notes: e.target.value })}
            />
          </div>
          <Button type="submit" className="md:col-span-2" disabled={creating}>
            {creating ? 'Création…' : 'Créer une ordonnance'}
          </Button>
        </form>
      )}

      <ul className="space-y-4">
        {items.map((p) => (
          <li key={p.id} className="card flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900 dark:text-white">Ordonnance #{p.id}</p>
              {user?.role !== 'patient' && p.consultation_detail?.patient_detail?.full_name && (
                <p className="text-sm text-slate-500">
                  Patient : {p.consultation_detail.patient_detail.full_name}
                </p>
              )}
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{p.medications}</p>
              <p className="mt-2 text-xs text-slate-400">{new Date(p.issued_at).toLocaleString('fr-FR')}</p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={downloading === p.id}
              onClick={() => downloadPdf(p.id)}
            >
              {downloading === p.id ? 'Téléchargement…' : '📄 Exporter PDF'}
            </Button>
          </li>
        ))}
      </ul>
      {!items.length && (
        <EmptyState icon="💊" title="Aucune ordonnance" message={copy.empty} />
      )}
    </div>
  )
}
