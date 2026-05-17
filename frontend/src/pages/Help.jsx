import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { useAuth } from '../context/AuthContext'

const STEPS = {
  admin: [
    { title: 'Connexion', text: 'Utilisez admin / admin123 ou votre compte administrateur.' },
    { title: 'Tableau de bord', text: 'Consultez les statistiques globales : patients, médecins, rendez-vous et graphiques.' },
    { title: 'Gestion', text: 'Parcourez Patients, Médecins, Rendez-vous et Consultations depuis le menu latéral.' },
    { title: 'Rendez-vous', text: 'Cliquez sur Confirmer, Terminer ou Annuler pour mettre à jour le statut d\'un rendez-vous.' },
  ],
  doctor: [
    { title: 'Patients', text: 'Recherchez un patient et consultez son dossier (groupe sanguin, allergies).' },
    { title: 'Consultations', text: 'Créez une consultation : symptômes, diagnostic, plan de traitement.' },
    { title: 'Ordonnances', text: 'Consultez les prescriptions et cliquez sur « Exporter PDF » pour télécharger.' },
    { title: 'Assistant IA', text: 'Cochez les symptômes puis « Prédire » — résultat indicatif uniquement, pas un diagnostic médical.' },
    { title: 'Rendez-vous', text: 'Confirmez ou terminez les rendez-vous de vos patients via les boutons d\'action.' },
  ],
  patient: [
    { title: 'Inscription', text: 'Créez un compte « Patient », connectez-vous, accédez au tableau de bord.' },
    { title: 'Mon dossier médical', text: 'Renseignez groupe sanguin, allergies, antécédents et téléversez vos documents (carnet, analyses).' },
    { title: 'Rendez-vous', text: 'Choisissez un médecin, date/heure et motif, puis « Réserver ».' },
    { title: 'Annulation', text: 'Sur un rendez-vous planifié, cliquez « Annuler » si besoin.' },
    { title: 'Suivi médical', text: 'Consultez les consultations, ordonnances et analyses ajoutées par votre médecin.' },
  ],
}

export default function Help() {
  const { user } = useAuth()
  const steps = STEPS[user?.role] || STEPS.patient

  return (
    <div className="animate-fade-in space-y-8">
      <PageHeader
        title="Guide d'utilisation"
        subtitle="I-EMR — Dossier médical électronique intelligent"
      >
        <Button variant="secondary" to="/dashboard">Retour au tableau de bord</Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s, i) => (
          <article key={s.title} className="card">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sm font-bold text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              {i + 1}
            </span>
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{s.text}</p>
          </article>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold">Rôles et accès</h3>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="p-2">Fonctionnalité</th>
              <th className="p-2">Admin</th>
              <th className="p-2">Médecin</th>
              <th className="p-2">Patient</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Patients / Médecins', '✓', 'Patients', '—'],
              ['Rendez-vous', '✓', '✓', 'Réserver'],
              ['Consultations', '✓', 'Créer', 'Lire'],
              ['Ordonnances PDF', '—', '✓', '✓'],
              ['Assistant IA', '—', '✓', '—'],
            ].map(([feat, a, d, p]) => (
              <tr key={feat} className="table-row">
                <td className="p-2 font-medium">{feat}</td>
                <td className="p-2">{a}</td>
                <td className="p-2">{d}</td>
                <td className="p-2">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-xs text-slate-400">
        Guide complet : fichier <strong>GUIDE_UTILISATION.md</strong> à la racine du projet I-EMR.
      </p>
    </div>
  )
}
