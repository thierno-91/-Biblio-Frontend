import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <section className="landing-page">
      <div className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Gestion de bibliothèque</span>
          <h1>Empruntez, gérez et suivez vos livres en un seul endroit</h1>
          <p>
            Une application moderne pour les étudiants qui centralise l’accès au
            catalogue, l’état des emprunts et l’historique de vos lectures.
          </p>
          <div className="hero-actions">
            <Link to="/auth" className="button primary">
              Se connecter
            </Link>
            <Link to="/dashboard" className="button secondary">
              Voir le dashboard
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <h2>Catalogue intelligent</h2>
          <p>
            Recherchez des livres, consultez les disponibilités et préparez vos
            prochains emprunts depuis un espace centralisé.
          </p>
          <ul>
            <li>Recherche rapide par titre ou auteur</li>
            <li>Suivi clair des retours et des renouvellements</li>
            <li>Recommandations pour vos prochaines lectures</li>
          </ul>
        </div>
      </div>

      <div className="landing-stats">
        <article>
          <strong>240+</strong>
          <p>Livres dans le catalogue</p>
        </article>
        <article>
          <strong>98%</strong>
          <p>Emprunts livrés à temps</p>
        </article>
        <article>
          <strong>15</strong>
          <p>Nouveautés ajoutées ce mois-ci</p>
        </article>
      </div>

      <div className="features-grid">
        <article>
          <h3>Emprunts en cours</h3>
          <p>Consultez rapidement les livres que vous avez actuellement empruntés.</p>
        </article>
        <article>
          <h3>Historique</h3>
          <p>Retrouvez vos prêts passés et les dates de retour antérieures.</p>
        </article>
        <article>
          <h3>Profil étudiant</h3>
          <p>Accédez à votre espace personnel et gérez vos informations.</p>
        </article>
      </div>
    </section>
  )
}

export default LandingPage
