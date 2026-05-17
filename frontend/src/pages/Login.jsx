import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.username, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Identifiants incorrects')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-cyan-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950">
      <div className="card-glass w-full max-w-md animate-fade-in">
        <div className="mb-8 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-600 text-3xl text-white shadow-lg">
            ⚕️
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Connexion</h1>
          <p className="text-sm text-slate-500">I-EMR — Dossier médical intelligent</p>
        </div>
        {error && <p className="alert-error mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Identifiant</label>
            <input
              className="input-field"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              autoComplete="username"
            />
          </div>
          <div>
            <label className="label">Mot de passe</label>
            <input
              type="password"
              className="input-field"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              autoComplete="current-password"
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Pas de compte ?{' '}
          <Link to="/register" className="font-medium text-sky-600 hover:underline dark:text-sky-400">
            Créer un compte
          </Link>
        </p>
        <p className="mt-3 text-center text-xs text-slate-400">
          Démo admin : <strong>admin</strong> / <strong>admin123</strong>
        </p>
      </div>
    </div>
  )
}
