export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-extrabold text-primary-dark">Tableau de bord</h1>
      <p className="mt-2 text-sm text-gray-600">Vue globale de l'activité ANPE.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          ["Demandes d'emploi", "18 500", "green"],
          ["Chercheurs inscrits", "12 580", "blue"],
          ["Employeurs", "850", "orange"],
          ["Offres actives", "3 240", "green"],
          ["Candidatures", "25 000", "orange"],
        ].map(([label, value, status]) => (
          <article key={label} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">{label}</p>
            <p className="mt-3 text-2xl font-extrabold text-primary-dark">{value}</p>
            <span className={`mt-3 block h-1.5 w-12 rounded-full ${
              status === "orange" ? "bg-accent" : status === "blue" ? "bg-status-info" : "bg-primary"
            }`} />
          </article>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <article className="rounded-xl border border-gray-100 bg-white p-6">
          <h2 className="font-bold text-primary-dark">Activité récente</h2>
          <div className="mt-5 grid h-56 place-items-center rounded-lg border border-dashed border-gray-200 text-sm text-gray-400">
            Zone graphique des inscriptions et activités
          </div>
        </article>
        <article className="rounded-xl border border-gray-100 bg-white p-6">
          <h2 className="font-bold text-primary-dark">Actions rapides</h2>
          <div className="mt-5 space-y-3">
            {["Valider une offre", "Ajouter un chercheur", "Examiner les candidatures"].map((action) => (
              <button key={action} type="button" className="h-11 w-full rounded-lg border border-gray-200 text-left px-4 text-sm font-semibold text-primary">
                {action}
              </button>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
