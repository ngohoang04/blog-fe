import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { pick, projects } from '../editorial/profile';
import { projectDetails } from '../editorial/projectDetails';
import Arrow from '../editorial/Arrow';
import '../editorial/profile.css';

const pad = n => String(n).padStart(2, '0');

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const vi = language === 'vi';
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  const detail = projectDetails[slug];

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  useEffect(() => {
    if (project) document.title = `${pick(project.title, language)} · Vietnam Decoded`;
  }, [project, language]);

  if (!project || !detail) return <Navigate to="/projects" replace />;

  const t = value => pick(value, language);
  const results = detail.impact || project.results || [];
  const next = projects[(index + 1) % projects.length];

  return <article className="shell project-detail">
    <Link className="detail-back" to="/projects"><Arrow direction="left" /> {vi ? 'Tất cả dự án' : 'All projects'}</Link>

    <header className="detail-head">
      <div className="eyebrow">{t(project.tag)}</div>
      <h1>{t(project.title)}</h1>
      <p className="detail-meta">{t(project.meta)}</p>
    </header>

    {project.image && <figure className="detail-hero"><img src={project.image} alt={t(project.title)} style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined} /></figure>}

    <div className="detail-intro">
      <div className="eyebrow">{vi ? 'Bối cảnh' : 'Context'}</div>
      <p>{t(detail.intro)}</p>
    </div>

    {results.length > 0 && <dl className="detail-results">
      {results.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{t(label)}</dd></div>)}
    </dl>}

    {detail.steps && <section className="detail-section">
      <h2>{t(detail.stepsTitle)}</h2>
      <ol className="detail-steps">
        {detail.steps.map((step, i) => <li key={i}>
          <span className="detail-num">{pad(i + 1)}</span>
          <h3>{t(step.label)}</h3>
          <p>{t(step.text)}</p>
          {step.note && <p className="detail-note">{t(step.note)}</p>}
        </li>)}
      </ol>
    </section>}

    {detail.pillars && <section className="detail-section">
      <h2>{t(detail.pillarsTitle)}</h2>
      <div className={`detail-pillars cols-${detail.pillars.length === 4 ? 4 : 3}`}>
        {detail.pillars.map((pillar, i) => <div key={i} className="detail-pillar">
          <h3>{t(pillar.title)}</h3>
          <p className="detail-motto">{t(pillar.motto)}</p>
          {pillar.points && <ul>{t(pillar.points).map(point => <li key={point}>{point}</li>)}</ul>}
        </div>)}
      </div>
    </section>}

    {detail.cases && <section className="detail-section">
      <h2>{detail.casesTitle ? t(detail.casesTitle) : (vi ? 'Các tình huống tiêu biểu' : 'Representative cases')}</h2>
      {detail.cases.map((c, i) => <div key={i} className="detail-case">
        <div className="detail-case-head">
          <span className="detail-num">{detail.caseLabel ? t(detail.caseLabel) : (vi ? 'Tình huống' : 'Case')} {pad(i + 1)}</span>
          <h3>{t(c.title)}</h3>
          <p className="detail-meta">{t(c.focus)}</p>
        </div>
        <div className="detail-case-body">
          <p><strong>{vi ? 'Bài toán' : 'The challenge'}</strong>{t(c.challenge)}</p>
          <p><strong>{detail.analysisLabel ? t(detail.analysisLabel) : (vi ? 'Phân tích' : 'My analysis')}</strong>{t(c.analysis)}</p>
          {c.question && <p className="detail-question"><strong>{vi ? 'Câu hỏi gốc' : 'The core question'}</strong>{t(c.question)}</p>}
          {c.findings && <><strong>{t(c.findingsTitle)}</strong>
          <ul className="detail-findings">{t(c.findings).map(r => <li key={r}>{r}</li>)}</ul></>}
          {c.recommendations && <><strong>{vi ? 'Đề xuất' : 'Recommendations'}</strong>
          <ol>{t(c.recommendations).map(r => <li key={r}>{r}</li>)}</ol></>}
        </div>
      </div>)}
    </section>}

    {detail.gallery?.length > 0 && <section className="detail-section">
      <h2>{vi ? 'Hình ảnh' : 'In pictures'}</h2>
      <div className="detail-gallery">
        {detail.gallery.map(img => <figure key={img.src} className={`${img.wide ? 'wide' : ''}${img.contain ? ' contain' : ''}`}>
          <img src={img.src} alt={t(img.caption)} loading="lazy" />
          <figcaption>{t(img.caption)}</figcaption>
        </figure>)}
      </div>
    </section>}

    {detail.takeaway && <blockquote className="detail-takeaway">
      <div className="eyebrow">{detail.takeawayLabel ? t(detail.takeawayLabel) : (vi ? 'Điều mình rút ra' : 'What I learned')}</div>
      <p>{t(detail.takeaway)}</p>
    </blockquote>}

    {next && next.slug !== slug && <div className="detail-next" role="navigation">
      <span className="eyebrow">{vi ? 'Dự án tiếp theo' : 'Next project'}</span>
      <Link to={`/projects/${next.slug}`}>{t(next.title)} <Arrow direction="right" /></Link>
    </div>}
  </article>;
}
