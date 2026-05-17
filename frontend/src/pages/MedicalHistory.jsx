import { useCallback, useEffect, useState } from 'react'
import api from '../api/client'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import { formatApiErrors } from '../utils/formatErrors'

const BLOOD_TYPES = [
  { value: 'unknown', label: 'Non renseigné' },
  { value: 'A+', label: 'A+' },
  { value: 'A-', label: 'A-' },
  { value: 'B+', label: 'B+' },
  { value: 'B-', label: 'B-' },
  { value: 'AB+', label: 'AB+' },
  { value: 'AB-', label: 'AB-' },
  { value: 'O+', label: 'O+' },
  { value: 'O-', label: 'O-' },
]

export default function MedicalHistory() {
  const [profile, setProfile] = useState(null)
  const [consultations, setConsultations] = useState([])
  const [files, setFiles] = useState([])
  const [form, setForm] = useState({
    blood_type: 'unknown',
    allergies: '',
    medical_history: '',
    emergency_contact: '',
    emergency_phone: '',
  })
  const [fileForm, setFileForm] = useState({ title: '', description: '', file: null })
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const loadProfile = useCallback(() => {
    api.get('/patients/me/').then((res) => {
      setProfile(res.data)
      setForm({
        blood_type: res.data.blood_type || 'unknown',
        allergies: res.data.allergies || '',
        medical_history: res.data.medical_history || '',
        emergency_contact: res.data.emergency_contact || '',
        emergency_phone: res.data.emergency_phone || '',
      })
    }).catch(() => setError('Impossible de charger votre dossier.'))
  }, [])

  const loadFiles = useCallback(() => {
    api.get('/patients/files/').then((res) => setFiles(res.data.results || res.data))
  }, [])

  useEffect(() => {
    loadProfile()
    loadFiles()
    api.get('/consultations/').then((res) => setConsultations(res.data.results || res.data))
  }, [loadProfile, loadFiles])

  const saveProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      const { data } = await api.patch('/patients/me/', form)
      setProfile(data)
      setMessage('Dossier médical enregistré.')
    } catch (err) {
      setError(formatApiErrors(err.response?.data))
    } finally {
      setSaving(false)
    }
  }

  const uploadFile = async (e) => {
    e.preventDefault()
    if (!fileForm.file) {
      setError('Choisissez un fichier à téléverser.')
      return
    }
    setUploading(true)
    setError('')
    setMessage('')
    const body = new FormData()
    body.append('title', fileForm.title || fileForm.file.name)
    body.append('description', fileForm.description)
    body.append('file', fileForm.file)
    try {
      await api.post('/patients/files/', body)
      setFileForm({ title: '', description: '', file: null })
      loadFiles()
      setMessage('Document ajouté à votre carnet médical.')
    } catch (err) {
      setError(formatApiErrors(err.response?.data))
    } finally {
      setUploading(false)
    }
  }

  const deleteFile = async (id) => {
    if (!window.confirm('Supprimer ce document ?')) return
    try {
      await api.delete(`/patients/files/${id}/`)
      loadFiles()
      setMessage('Document supprimé.')
    } catch {
      setError('Suppression impossible.')
    }
  }

  const fileUrl = (path) => {
    if (!path) return null
    if (path.startsWith('http')) return path
    const base = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/api\/?$/, '')
    return `${base}${path.startsWith('/') ? '' : '/'}${path}`
  }

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader
        title="Mon dossier médical"
        subtitle="Complétez votre profil, téléversez vos documents et consultez votre historique"
      />

      {message && <p className="alert-info">{message}</p>}
      {error && <p className="alert-error">{error}</p>}

      <form onSubmit={saveProfile} className="card space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Informations personnelles</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Groupe sanguin</label>
            <select
              className="input-field"
              value={form.blood_type}
              onChange={(e) => setForm({ ...form, blood_type: e.target.value })}
            >
              {BLOOD_TYPES.map((bt) => (
                <option key={bt.value} value={bt.value}>{bt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Contact d&apos;urgence</label>
            <input
              className="input-field"
              placeholder="Nom du contact"
              value={form.emergency_contact}
              onChange={(e) => setForm({ ...form, emergency_contact: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Téléphone d&apos;urgence</label>
            <input
              className="input-field"
              placeholder="+212 6..."
              value={form.emergency_phone}
              onChange={(e) => setForm({ ...form, emergency_phone: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Allergies</label>
            <textarea
              className="input-field"
              rows={2}
              placeholder="Ex. pénicilline, arachides…"
              value={form.allergies}
              onChange={(e) => setForm({ ...form, allergies: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Antécédents médicaux (carnet)</label>
            <textarea
              className="input-field"
              rows={4}
              placeholder="Maladies passées, opérations, traitements chroniques…"
              value={form.medical_history}
              onChange={(e) => setForm({ ...form, medical_history: e.target.value })}
            />
          </div>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer mon dossier'}
        </Button>
      </form>

      <form onSubmit={uploadFile} className="card space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Documents médicaux</h3>
        <p className="text-sm text-slate-500">
          Carnet de santé, anciennes ordonnances, résultats d&apos;analyses (PDF, images…)
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Titre du document</label>
            <input
              className="input-field"
              placeholder="Ex. Analyse sang 2024"
              value={fileForm.title}
              onChange={(e) => setFileForm({ ...fileForm, title: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Fichier</label>
            <input
              type="file"
              className="input-field cursor-pointer file:mr-3 file:rounded-lg file:border-0 file:bg-sky-100 file:px-3 file:py-1 file:text-sm file:font-medium file:text-sky-700 dark:file:bg-sky-900/50 dark:file:text-sky-300"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
              onChange={(e) => setFileForm({ ...fileForm, file: e.target.files?.[0] || null })}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Description (optionnel)</label>
            <input
              className="input-field"
              value={fileForm.description}
              onChange={(e) => setFileForm({ ...fileForm, description: e.target.value })}
            />
          </div>
        </div>
        <Button type="submit" variant="secondary" disabled={uploading}>
          {uploading ? 'Téléversement…' : 'Ajouter un document'}
        </Button>
      </form>

      {files.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Mes documents</h3>
          <ul className="space-y-3">
            {files.map((f) => (
              <li key={f.id} className="card flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{f.title}</p>
                  {f.description && <p className="text-sm text-slate-500">{f.description}</p>}
                  <p className="text-xs text-slate-400">
                    {new Date(f.uploaded_at).toLocaleString('fr-FR')}
                  </p>
                </div>
                <div className="flex gap-2">
                  {f.file && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => window.open(fileUrl(f.file), '_blank', 'noopener,noreferrer')}
                    >
                      Ouvrir
                    </Button>
                  )}
                  <Button variant="danger" size="sm" onClick={() => deleteFile(f.id)}>
                    Supprimer
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {profile && (
        <article className="card-glass text-sm text-slate-500">
          Dernière mise à jour du profil :{' '}
          {profile.updated_at
            ? new Date(profile.updated_at).toLocaleString('fr-FR')
            : '—'}
        </article>
      )}

      <section>
        <h3 className="mb-4 text-lg font-semibold">Consultations (par votre médecin)</h3>
        <ul className="space-y-3">
          {consultations.map((c) => (
            <li key={c.id} className="card">
              <p className="font-medium">{c.diagnosis || 'Consultation'}</p>
              <p className="text-sm text-slate-500">
                {new Date(c.consultation_date).toLocaleDateString('fr-FR')}
              </p>
              {c.symptoms && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <strong>Symptômes :</strong> {c.symptoms}
                </p>
              )}
              {c.treatment_plan && (
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  <strong>Traitement :</strong> {c.treatment_plan}
                </p>
              )}
            </li>
          ))}
        </ul>
        {!consultations.length && (
          <EmptyState
            icon="📋"
            title="Aucune consultation"
            message="Après une visite chez le médecin, vos consultations apparaîtront ici."
          />
        )}
      </section>
    </div>
  )
}
