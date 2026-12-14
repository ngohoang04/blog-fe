import React from 'react';
import { pick, smallProjects } from './profile';

export default function SmallProjects({ language }) {
  const vi = language === 'vi';
  const labels = vi ? ['Câu hỏi', 'Cách làm', 'Kết quả'] : ['Question', 'Approach', 'Outcome'];
  return <section className="small-projects">
    <div className="small-head">
      <div>
        <div className="eyebrow">{vi ? 'Dự án nhỏ' : 'Smaller projects'}</div>
        <h2>{vi ? <>Dự án trên lớp, <em>một thói quen dẫn dắt.</em></> : <>Class projects, <em>a pattern of leadership.</em></>}</h2>
      </div>
      <p>{vi
        ? 'Ở hầu hết các dự án học thuật, mình nhận vai trò trưởng nhóm: định hướng, điều phối, gom nghiên cứu lại và trình bày kết quả cuối cùng. Đây là sáu dự án tiêu biểu trong hơn 16 dự án.'
        : 'Across most academic projects I took on the team-leader role: setting the direction, coordinating the team, pulling the research together and presenting the final work. Six highlights from 16+ projects.'}</p>
    </div>
    <div className="small-grid">
      {smallProjects.map((p, i) => <article className="small-card" key={p.title.en}>
        <div className="small-cover">
          <img src={p.image} alt={pick(p.title, language)} loading="lazy" />
          <span className="small-index">{String(i + 1).padStart(2, '0')}</span>
        </div>
        <div className="small-body">
          <div className="small-course">{pick(p.course, language)}{p.lead && <span className="small-lead">{vi ? 'Trưởng nhóm' : 'Team leader'}</span>}</div>
          <h3>{pick(p.title, language)}</h3>
          <dl>
            {[p.question, p.approach, p.finding].map((text, k) => <div key={k}><dt>{labels[k]}</dt><dd>{pick(text, language)}</dd></div>)}
          </dl>
        </div>
      </article>)}
    </div>
  </section>;
}
