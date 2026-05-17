import { useEffect, useState } from 'react'
import api from '../api/client'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import { useAuth } from '../context/AuthContext'

const STATUS_LABELS = {
  scheduled: 'Planifié',
  confirmed: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
  no_show: 'Absent',
}

export default function Appointments() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ doctor: '', appointment_date: '', reason: '' })

  const load = () => api.get('/appointments/').then((res) => setItems(res.data.results || res.data))

  useEffect(() => {
    load()
    if (user?.role === 'patient') {
      api.get('/doctors/').then((res) => setDoctors(res.data.results || res.data))
    }
  }, [user])

  const book = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/appointments/', form)
      setForm({ doctor: '', appointment_date: '', reason: '' })
      await load()
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    await api.patch(`/appointments/${id}/`, { status })
    load()
  }

  const canManage = user?.role === 'admin' || user?.role === 'doctor'

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader
        title="Rendez-vous"
        subtitle={user?.role === 'patient' ? 'Réservez une consultation avec un médecin' : 'Gérez le planning des consultations'}
      />

      {user?.role === 'patient' && (
        <form onSubmit={book} className="card grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2">
            <label className="label">Médecin</label>
            <select
              className="input-field"
              value={form.doctor}
              onChange={(e) => setForm({ ...form, doctor: e.target.value })}
              required
            >
              <option value="">Choisir un médecin</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.full_name} — {d.specialization}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Date et heure</label>
            <input
              type="datetime-local"
              className="input-field"
              value={form.appointment_date}
              onChange={(e) => setForm({ ...form, appointment_date: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label">Motif</label>
            <input
              className="input-field"
              placeholder="Ex. contrôle annuel"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
            />
          </div>
          <Button type="submit" className="md:col-span-2 lg:col-span-4" disabled={loading}>
            {loading ? 'Réservation…' : 'Réserver un rendez-vous'}
          </Button>
        </form>
      )}

      <div className="space-y-4">
        {items.map((a) => (
          <article key={a.id} className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {new Date(a.appointment_date).toLocaleString('fr-FR')}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {a.patient_detail?.full_name} → Dr. {a.doctor_detail?.full_name}
              </p>
              {a.reason && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{a.reason}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge status={a.status}>{STATUS_LABELS[a.status] || a.status}</Badge>
              {canManage && a.status === 'scheduled' && (
                <>
                  <Button type="button" variant="success" size="sm" onClick={() => updateStatus(a.id, 'confirmed')}>
                    Confirmer
                  </Button>
                  <Button type="button" variant="danger" size="sm" onClick={() => updateStatus(a.id, 'cancelled')}>
                    Annuler
                  </Button>
                </>
              )}
              {canManage && a.status === 'confirmed' && (
                <>
                  <Button type="button" variant="success" size="sm" onClick={() => updateStatus(a.id, 'completed')}>
                    Terminer
                  </Button>
                  <Button type="button" variant="danger" size="sm" onClick={() => updateStatus(a.id, 'cancelled')}>
                    Annuler
                  </Button>
                </>
              )}
              {user?.role === 'patient' && a.status === 'scheduled' && (
                <Button type="button" variant="danger" size="sm" onClick={() => updateStatus(a.id, 'cancelled')}>
                  Annuler
                </Button>
              )}
            </div>
          </article>
        ))}
        {!items.length && (
          <EmptyState
            icon="📅"
            title="Aucun rendez-vous"
            message={user?.role === 'patient' ? 'Réservez votre premier rendez-vous ci-dessus.' : 'Les rendez-vous apparaîtront ici.'}
          />
        )}
      </div>
    </div>
  )
}
