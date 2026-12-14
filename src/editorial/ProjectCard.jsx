import React from 'react';
import { pick } from './profile';

export default function ProjectCard({ project, language, featured = false, reverse = false, compact = false }) {
  const vi = language === 'vi';
  const title = pick(project.title, language);
  return <article className={`case-card${featured ? ' case-featured' : ''}${reverse ? ' case-reverse' : ''}${project.image ? '' : ' case-noimage'}`}>
    <div className="case-media">
      {project.image
        ? <img src={project.image} alt={title} loading="lazy" />
        : <div className="case-placeholder"><span>{pick(project.tag, language)}</span></div>}
    </div>
    <div className="case-body">
      <div className="eyebrow">{pick(project.tag, language)}</div>
      <h3>{title}</h3>
      <div className="case-meta">{pick(project.meta, language)}</div>
      {project.challenge && <p className={project.work ? 'case-label' : ''}>{project.work && <strong>{vi ? 'Bài toán' : 'The challenge'}</strong>}{pick(project.challenge, language)}</p>}
      {project.work && !compact && <p className="case-label"><strong>{vi ? 'Mình đã làm' : 'What I did'}</strong>{pick(project.work, language)}</p>}
      {project.results?.length > 0 && <dl className="case-results">
        {project.results.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{pick(label, language)}</dd></div>)}
      </dl>}
    </div>
  </article>;
}
