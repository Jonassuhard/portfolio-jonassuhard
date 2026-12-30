import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects, site, pageAlternates } from "@/lib/projects";
import AnimatedTitle from "./animated-title";
import ProjectCardImage from "./project-card-image";

export const metadata: Metadata = {
  alternates: pageAlternates("/")
};

export default function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero hero-readable">
        <div className="hero-copy">
          <div>
            <p className="eyebrow">CDI · Paris ou hybride · disponible {site.availability}</p>
            <p className="hero-name">{site.name}</p>
            <AnimatedTitle glitch>{site.title}</AnimatedTitle>
            <p className="lead">
              Je viens du marketing et j'ai appris à coder. Je construis
              moi-même les sites, les automatisations et les outils IA que je
              recommande.
            </p>
            <p className="hero-now">
              Décembre 2026. Je cherche un CDI, et je termine la V5 de Cool
              Bank, un jeu en 3D pour une classe de CM1-CM2.
            </p>
          </div>
          <div className="button-row">
            <a className="button primary" href={site.cvClassic}>Voir mon CV (PDF)</a>
            <a className="button" href={`mailto:${site.email}`}>Me contacter</a>
            <Link className="button" href="/projets" prefetch={false}>Voir les projets</Link>
          </div>
        </div>
      </section>

      <section className="section" id="preuves">
        <div className="section-head">
          <div>
            <h2>Trois projets pour commencer</h2>
          </div>
        </div>
        <div className="proof-grid">
          {featuredProjects.map((project, index) => {
            const externalLink = project.links.find((link) => link.external);
            return (
              <article className="proof-card" key={project.slug}>
                <ProjectCardImage
                  src={project.image}
                  alt={`Aperçu du projet ${project.shortTitle}`}
                  fullColor={project.fullColorMedia}
                  preload={index === 0}
                />
                <div className="proof-body">
                  <p className="case-meta product-status">{project.cardStatus ?? project.status}</p>
                  <h3 className="card-title-accessible">{project.shortTitle}</h3>
                  <p className="card-description">{project.cardLine ?? project.summary}</p>
                  <div className="card-actions">
                    <Link className="button" href={`/projets/${project.slug}`}
                      aria-label={`Voir le projet ${project.shortTitle}`}>
                      Voir le projet
                    </Link>
                    {externalLink ? (
                      <a className="button secondary-link" href={externalLink.href}
                        target="_blank" rel="noreferrer">{externalLink.label}</a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>Ce que je sais faire dans une équipe</h2>
        <div className="prose">
          <p>
            Je pars d'un besoin, je construis une première version et je vérifie
            qu'elle marche avant de la passer à quelqu'un. Ça donne surtout des
            sites que leur propriétaire met à jour sans moi, comme celui de ma
            sœur.
          </p>
          <p>
            Je fais aussi des outils qui trient ou préparent un travail
            répétitif, en laissant la décision à un humain quand elle compte.
            Job Radar trie mes offres d'emploi chaque matin et me laisse les cas
            où il a un doute. Côté
            SEO, j'ai fait deux alternances, dont la dernière sur le site Drupal
            d'une école.
          </p>
        </div>
        <p className="section-links">
          <Link className="lk" href="/competences">Mes compétences</Link>
          <Link className="lk" href="/methode">Ma méthode de travail</Link>
        </p>
      </section>

      <section className="section closing-section">
        <div className="closing-who">
          <Image
            className="closing-portrait"
            src="/brand/jonas-avatar.jpg"
            alt="Portrait de Jonas Suhard"
            width={640}
            height={640}
            sizes="96px"
            quality={70}
            loading="lazy"
          />
          <h2>Je cherche une équipe où progresser.</h2>
          <p>{site.careerGoalShort} Construire au contact des utilisateurs, tester avec eux et améliorer ce qui leur sert vraiment.</p>
        </div>
        <div className="button-row">
          <Link className="button primary" href="/recruteurs">Mon profil pour un CDI</Link>
          <a className="button" href={`mailto:${site.email}`}>Me contacter</a>
        </div>
      </section>
    </div>
  );
}
