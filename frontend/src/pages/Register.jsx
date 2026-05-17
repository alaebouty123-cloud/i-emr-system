import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { formatApiErrors } from '../utils/formatErrors'

export default function Register() {
  const { register, login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    first_name: '',
    last_name: '',
    role: 'patient',
    phone: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await register(form)
      await login(form.username, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(formatApiErrors(err.response?.data))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-cyan-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950">
      <div className="card-glass w-full max-w-lg animate-fade-in">
        <h1 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">Créer un compte</h1>
        <p className="mb-6 text-sm text-slate-500">Patient ou médecin — accès personnalisé après inscription</p>
        {error && <p className="alert-error mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Identifiant</label>
            <input className="input-field" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Email</label>
            <input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label">Prénom</label>
            <input className="input-field" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
          </div>
          <div>
            <label className="label">Nom</label>
            <input className="input-field" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
          </div>
          <div>
            <label className="label">Mot de passe</label>
            <input className="input-field" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div>
            <label className="label">Confirmation</label>
            <input className="input-field" type="password" value={form.password_confirm} onChange={(e) => setForm({ ...form, password_confirm: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Rôle</label>
            <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="patient">Patient</option>
              <option value="doctor">Médecin</option>
            </select>
          </div>
          <Button type="submit" className="sm:col-span-2" disabled={loading}>
            {loading ? 'Création…' : 'S\'inscrire et se connecter'}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-medium text-sky-600 hover:underline dark:text-sky-400">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  )
}
