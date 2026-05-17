import { useEffect, useState } from 'react'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Legend, LinearScale, Title, Tooltip } from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import { Link } from 'react-router-dom'
import api from '../api/client'
import StatCard from '../components/StatCard'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { useAuth } from '../context/AuthContext'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/dashboard/stats/').then((res) => setStats(res.data)).catch(console.error)
  }, [])

  if (!stats) {
    return (
      <div className="flex justify-center p-16">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
      </div>
    )
  }

  const welcome = user?.first_name || user?.username

  if (stats.role === 'admin') {
    const statusData = {
      labels: Object.keys(stats.appointments_by_status || {}),
      datasets: [{ data: Object.values(stats.appointments_by_status || {}), backgroundColor: ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'] }],
    }
    const diseaseData = {
      labels: (stats.common_diseases || []).map((d) => d.name),
      datasets: [{ label: 'Cas', data: (stats.common_diseases || []).map((d) => d.count), backgroundColor: '#0284c7', borderRadius: 8 }],
    }
    return (
      <div className="animate-fade-in space-y-8">
        <PageHeader title="Tableau de bord admin" subtitle={`Bienvenue, ${welcome}`}>
          <Button to="/help" variant="secondary">Guide d&apos;utilisation</Button>
        </PageHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Patients" value={stats.patients_count} icon="👥" />
          <StatCard title="Médecins" value={stats.doctors_count} icon="🩺" color="green" />
          <StatCard title="Rendez-vous" value={stats.appointments_count} icon="📅" color="amber" />
          <StatCard title="Consultations" value={stats.consultations_count} icon="📋" color="purple" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h3 className="mb-4 font-semibold">Rendez-vous par statut</h3>
            <Doughnut data={statusData} />
          </div>
          <div className="card">
            <h3 className="mb-4 font-semibold">Diagnostics fréquents</h3>
            <Bar data={diseaseData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/patients">Gérer les patients</Button>
          <Button to="/appointments" variant="secondary">Voir les rendez-vous</Button>
        </div>
      </div>
    )
  }

  if (stats.role === 'doctor') {
    return (
      <div className="animate-fade-in space-y-8">
        <PageHeader title="Tableau de bord médecin" subtitle={`Dr. ${welcome}`}>
          <Button to="/ai-assistant">Assistant IA</Button>
        </PageHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="RDV aujourd'hui" value={stats.today_appointments} icon="📅" />
          <StatCard title="À venir" value={stats.upcoming_appointments} icon="🗓️" color="green" />
          <StatCard title="Consultations" value={stats.recent_consultations} icon="📋" color="amber" />
          <StatCard title="Patients vus" value={stats.patients_seen} icon="👥" color="purple" />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/consultations">Nouvelle consultation</Button>
          <Button to="/appointments" variant="secondary">Rendez-vous</Button>
          <Button to="/help" variant="ghost">Aide</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader title="Mon espace patient" subtitle={`Bienvenue, ${welcome}`}>
        <Button to="/appointments">Prendre rendez-vous</Button>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="RDV à venir" value={stats.upcoming_appointments} icon="📅" />
        <StatCard title="Consultations" value={stats.consultations_count} icon="📋" color="green" />
        <StatCard title="Ordonnances" value={stats.prescriptions_count} icon="💊" color="amber" />
        <StatCard title="Analyses" value={stats.analyses_count} icon="🔬" color="purple" />
      </div>
      <div className="card alert-info">
        <p className="font-medium">Besoin d&apos;aide ?</p>
        <p className="mt-1 text-sm">Consultez le <Link to="/help" className="font-semibold text-sky-600 hover:underline">guide d&apos;utilisation</Link> pour réserver un rendez-vous ou consulter votre dossier.</p>
      </div>
    </div>
  )
}
