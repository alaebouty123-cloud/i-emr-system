import { useState } from 'react'
import api from '../api/client'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'

const SYMPTOMS = [
  { key: 'fever', label: 'Fièvre', icon: '🌡️' },
  { key: 'cough', label: 'Toux', icon: '😷' },
  { key: 'fatigue', label: 'Fatigue', icon: '😴' },
  { key: 'headache', label: 'Mal de tête', icon: '🤕' },
]

export default function AIAssistant() {
  const [symptoms, setSymptoms] = useState({ fever: false, cough: false, fatigue: false, headache: false })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const toggle = (key) => setSymptoms((s) => ({ ...s, [key]: !s[key] }))

  const predict = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    try {
      const { data } = await api.post('/ai/predict/', symptoms)
      setResult(data)
    } catch (err) {
      setResult({ error: err.response?.data?.detail || 'Analyse impossible' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-8">
      <PageHeader
        title="Assistant IA"
        subtitle="Sélectionnez les symptômes — prédiction indicative (Decision Tree)"
      />

      <form onSubmit={predict} className="card space-y-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {SYMPTOMS.map(({ key, label, icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => toggle(key)}
              className={`symptom-chip text-left ${symptoms[key] ? 'symptom-chip-active' : ''}`}
            >
              <span className="text-2xl">{icon}</span>
              <span className="font-medium capitalize">{label}</span>
              <span className="ml-auto text-xs text-slate-400">{symptoms[key] ? '✓' : ''}</span>
            </button>
          ))}
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Analyse en cours…' : 'Lancer l\'analyse'}
        </Button>
      </form>

      {result && !result.error && (
        <article className="card border-l-4 border-sky-500 animate-fade-in">
          <p className="text-sm text-slate-500">Pathologie suggérée</p>
          <p className="text-2xl font-bold capitalize text-sky-700 dark:text-sky-300">
            {result.predicted_disease}
          </p>
          {result.confidence_scores && (
            <ul className="mt-4 space-y-2">
              {Object.entries(result.confidence_scores).map(([disease, pct]) => (
                <li key={disease} className="flex items-center gap-3 text-sm">
                  <span className="w-28 capitalize text-slate-600 dark:text-slate-400">{disease}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-medium">{pct}%</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-xs text-amber-600 dark:text-amber-400">{result.disclaimer}</p>
        </article>
      )}
      {result?.error && <p className="alert-error">{result.error}</p>}
    </div>
  )
}
