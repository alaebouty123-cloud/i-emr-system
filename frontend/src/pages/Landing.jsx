import Button from '../components/ui/Button'

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-cyan-950 text-white">
      <div
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
        aria-hidden
      />

      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-2xl backdrop-blur">⚕️</span>
          <span className="text-xl font-bold tracking-tight">I-EMR</span>
        </div>
        <div className="flex gap-3">
          <Button to="/login" variant="ghost" className="!text-white hover:!bg-white/10">
            Connexion
          </Button>
          <Button to="/register" variant="secondary" className="!border-white/30 !bg-white !text-sky-900 hover:!bg-sky-50">
            S&apos;inscrire
          </Button>
        </div>
      </nav>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-20 text-center lg:py-28">
        <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm backdrop-blur">
          Dossier médical électronique intelligent
        </p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight lg:text-6xl">
          Santé numérique
          <br />
          <span className="bg-gradient-to-r from-sky-300 to-cyan-300 bg-clip-text text-transparent">
            sécurisée et moderne
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Plateforme pour administrateurs, médecins et patients : dossiers, rendez-vous,
          ordonnances et assistant IA de symptômes.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/register" className="!px-8 !py-3 text-base shadow-xl">
            Inscrivez-vous
          </Button>
          <Button to="/login" variant="secondary" className="!border-white/40 !bg-transparent !text-white hover:!bg-white/10">
            Se connecter
          </Button>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {[
          { icon: '🔐', title: 'Authentification JWT', desc: 'Accès par rôle : admin, médecin, patient.' },
          { icon: '📋', title: 'DME complet', desc: 'Consultations, ordonnances PDF, analyses et historique.' },
          { icon: '🤖', title: 'Assistant IA', desc: 'Prédiction indicative à partir des symptômes (scikit-learn).' },
        ].map((f) => (
          <article
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-sky-400/40 hover:bg-white/10"
          >
            <span className="text-3xl">{f.icon}</span>
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{f.desc}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
