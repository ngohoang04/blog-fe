import React from 'react';

import { pick } from './profile';

export default function ProjectCard({ project, language }) {
  const vi = language === 'vi';
  return <article className="case-card">
    <div className="eyebrow">{pick(project.tag, language)}</div>
    <h3>{pick(project.title, language)}</h3>
    <div className="case-meta">{pick(project.meta, language)}</div>
    {project.challenge && <p><strong>{project.work ? (vi ? 'Bài toán. ' : 'Challenge. ') : ''}</strong>{pick(project.challenge, language)}</p>}
    {project.work && <p><strong>{vi ? 'Mình đã làm. ' : 'What I did. '}</strong>{pick(project.work, language)}</p>}
    {project.results?.length > 0 && <dl className="case-results">
      {project.results.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{pick(label, language)}</dd></div>)}
    </dl>}
  </article>;
}
