import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiLinkedin, FiInstagram, FiFacebook, FiMapPin, FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useCustomPortrait } from '../editorial/SiteImages';
import { pick, profile, summary, highlights, experience, projects, education, research, certificates, expertise } from '../editorial/profile';
import ProjectCard from '../editorial/ProjectCard';
import '../editorial/profile.css';
import Arrow from '../editorial/Arrow';

function Portrait() {
  const saved = useCustomPortrait();
  const [failed, setFailed] = React.useState(false);
  const src = saved || profile.photo;
  if (!src || failed) {
    return <div className="profile-portrait profile-monogram" role="img" aria-label={profile.name}><span>{profile.initials}</span></div>;
  }
  return <div className="profile-portrait"><img src={src} alt={`${profile.name} (${profile.altName})`} onError={() => setFailed(true)} /></div>;
}

function ContactLinks({ language }) {
  const { email, phone, linkedin, instagram, facebook } = profile.links;
  return <div className="profile-actions">
    <Link className="profile-btn primary" to="/contact">{language === 'vi' ? 'Liên hệ hợp tác' : 'Get in touch'} <FiArrowUpRight aria-hidden /></Link>
    {linkedin && <a className="profile-btn" href={linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden /> LinkedIn</a>}
    {email && <a className="profile-btn profile-btn-email" href={`mailto:${email}`}><FiMail aria-hidden /> {email}</a>}
    {phone && <a className="profile-btn" href={`tel:${phone.replace(/\s/g, '')}`}><FiPhone aria-hidden /> {phone}</a>}
    {instagram && <a className="profile-icon" href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FiInstagram /></a>}
    {facebook && <a className="profile-icon" href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FiFacebook /></a>}
  </div>;
}

export default function AboutPage() {
  const { language } = useLanguage();
  const vi = language === 'vi';
  return <div className="profile-page">
    <section className="shell profile-hero">
      <Portrait />
      <div className="profile-intro">
        <div className="eyebrow">{pick(profile.disciplines, language)}</div>
        <h1>{profile.name}<span>{profile.altName}</span></h1>
        <p className="profile-role">{pick(profile.role, language)}</p>
        <p className="profile-location"><FiMapPin aria-hidden /> {pick(profile.location, language)}</p>
        <p className="profile-summary">{pick(summary, language)}</p>
        <ContactLinks language={language} />
      </div>
    </section>

    <section className="shell"><dl className="profile-facts">
      {highlights.map(h => <div key={h.value}><dt>{h.value}</dt><dd>{pick(h.label, language)}</dd></div>)}
    </dl></section>

    <section className="shell profile-section">
      <div className="profile-section-head"><div className="eyebrow">{vi ? 'Kinh nghiệm' : 'Experience'}</div><h2>{vi ? 'Những việc mình đã làm.' : 'Where the perspective comes from.'}</h2></div>
      <ol className="profile-timeline">
        {experience.map(item => <li key={pick(item.org, 'en') + pick(item.role, 'en')}>
          <div className="profile-period">{pick(item.period, language) || ''}</div>
          <div><h3>{pick(item.role, language)}</h3><div className="profile-org">{pick(item.org, language)}</div><p>{pick(item.detail, language)}</p>{item.points && <ul className="profile-points">{pick(item.points, language).map(x => <li key={x}>{x}</li>)}</ul>}</div>
        </li>)}
      </ol>
    </section>

    <section className="shell profile-section">
      <div className="profile-section-head profile-section-row"><div><div className="eyebrow">{vi ? 'Dự án tiêu biểu' : 'Selected work'}</div><h2>{vi ? 'Một vài việc mình tự hào.' : 'A few things I’m proud of.'}</h2></div><Link className="cta" to="/projects">{vi ? 'Xem tất cả dự án' : 'All projects'} <Arrow /></Link></div>
      <div className="case-grid">{projects.slice(0, 3).map(p => <ProjectCard key={p.title.en} project={p} language={language} compact />)}</div>
    </section>

    <section className="shell profile-section profile-split">
      <div>
        <div className="eyebrow">{vi ? 'Chuyên môn' : 'Expertise'}</div>
        <ul className="profile-tags">{pick(expertise, language).map(x => <li key={x}>{x}</li>)}</ul>
        {profile.sidePhoto && <figure className="profile-side-photo">
          <img src={profile.sidePhoto.src} alt={pick(profile.sidePhoto.caption, language)} loading="lazy" />
          <figcaption>{pick(profile.sidePhoto.caption, language)}</figcaption>
        </figure>}
      </div>
      <div>
        <div className="eyebrow">{vi ? 'Học vấn' : 'Education'}</div>
        <h3 className="profile-degree">{pick(education.degree, language)}</h3>
        <p className="profile-school">{pick(education.school, language)}</p>
        <ul className="profile-points">{pick(education.honours, language).map(x => <li key={x}>{x}</li>)}</ul>
        <div className="eyebrow profile-subhead">{vi ? 'Bài nghiên cứu đã đăng (2026)' : 'Published research (2026)'}</div>
        <ul className="profile-points">{pick(research, language).map(x => <li key={x}>{x}</li>)}</ul>
        <div className="eyebrow profile-subhead">{vi ? 'Chứng chỉ & giải thưởng' : 'Certificates & recognition'}</div>
        <ul className="profile-points">{pick(certificates, language).map(x => <li key={x}>{x}</li>)}</ul>
        {profile.certificatesImage && <figure className="profile-side-photo profile-cert-photo">
          <img src={profile.certificatesImage.src} alt={pick(profile.certificatesImage.caption, language)} loading="lazy" />
          <figcaption>{pick(profile.certificatesImage.caption, language)}</figcaption>
        </figure>}
      </div>
    </section>

    <section className="shell profile-section profile-why">
      <div className="eyebrow">{vi ? 'Về Vietnam Decoded' : 'Why Vietnam Decoded'}</div>
      <blockquote>{vi
        ? 'Công việc gợi ra câu hỏi. Viết giúp mình tìm hiểu chúng: những quyết định, động lực và bối cảnh địa phương phía sau một kết quả mà chúng ta nhìn thấy.'
        : 'Business gives me questions. Writing gives me room to explore them: the decisions, incentives and local circumstances behind a visible result.'}</blockquote>
      <Link className="cta" to="/stories">{vi ? 'Đọc bài viết' : 'Read the journal'} <Arrow /></Link>
    </section>
  </div>;
}
