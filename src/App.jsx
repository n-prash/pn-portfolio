import { about, awards, education, experience, profile, projects, publications, research, skills } from './data'

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

function SectionHeading({ eyebrow, title }) {
  return (
    <header className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </header>
  )
}

export default function App() {
  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Prashanthi Narala home">
          <span>PN</span>
          <strong>Prashanthi Narala</strong>
        </a>
        <div className="nav-links">
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="availability"><span /> Available for opportunities</div>
            <h1>Where biology meets <em>precision.</em></h1>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <a className="button primary" href="#experience">View my work <ArrowIcon /></a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
            <div className="hero-meta">
              <div><span>Based in</span><strong>{profile.location}</strong></div>
              <div><span>Focus</span><strong>Biotechnology | Research &amp; Development | Biomanufacturing</strong></div>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-ring" />
            <div className="portrait-frame">
              <img src={profile.photo} alt="Prashanthi Narala" />
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <SectionHeading eyebrow="01 / About" title="A scientific foundation, built for real-world impact." />
          <div className="about-grid">
            <p className="lead">{about}</p>
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionHeading eyebrow="02 / Experience" title="Experience across the laboratory and manufacturing floor." />
          <div className="timeline">
            {experience.map((role, index) => (
              <article className="timeline-item" key={`${role.organization}-${role.title}`}>
                <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
                <div className="role-card">
                  <div className="role-header">
                    <div>
                      <h3>{role.title}</h3>
                      {role.organizationLink ? (
                        <p><a href={role.organizationLink} target="_blank" rel="noreferrer">{role.organization}</a></p>
                      ) : (
                        <p>{role.organization}</p>
                      )}
                    </div>
                    <div className="role-meta">
                      <span>{role.dates}</span>
                      <span>{role.location}</span>
                    </div>
                  </div>
                  <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  {role.photos && (
                    <div className="role-photos">
                      {role.photos.map((photo) => (
                        <figure key={photo.src}>
                          <img src={photo.src} alt={photo.alt} loading="lazy" />
                          <figcaption>{photo.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section" id="education">
          <SectionHeading eyebrow="03 / Education" title="Academic foundation." />
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <div className="degree-mark">◆</div>
                <div>
                  <span className="dates">{item.dates}</span>
                  <h3>{item.degree}</h3>
                  {item.institutionLink ? (
                    <p><a href={item.institutionLink} target="_blank" rel="noreferrer">{item.institution}</a> · {item.location}</p>
                  ) : (
                    <p>{item.institution} · {item.location}</p>
                  )}
                  {item.detail && <strong>{item.detail}</strong>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionHeading eyebrow="04 / Skills" title="Technical toolkit." />
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="research section" id="research">
          <SectionHeading eyebrow="05 / Research" title="Investigating biology through evidence." />
          {research.map((item) => (
            <article className="research-feature" key={item.title}>
              <div className="research-title">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.topic}</p>
              </div>
              <div className="research-details">
                <div><span>Goal</span><p>{item.goal}</p></div>
                <div><span>Methods</span><p>{item.methods}</p></div>
                <div><span>Contribution</span><p>{item.contribution}</p></div>
                <div><span>Outcome</span><p>{item.outcome}</p></div>
              </div>
            </article>
          ))}
        </section>

        <section className="projects section" id="projects">
          <SectionHeading eyebrow="06 / Projects" title="Selected project work." />
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">0{index + 1}</div>
                <span>{project.year}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="project-method"><strong>Methods</strong><span>{project.methods}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="records section" id="records">
          <SectionHeading eyebrow="07 / Publications & Honors" title="Recognition and scholarship." />
          <div className="records-grid">
            <div>
              <h3>Publications</h3>
              {publications.map((pub) => (
                <article className="publication" key={pub.title}>
                  <span>{pub.type} · {pub.year}</span>
                  {pub.link ? (
                    <h4><a href={pub.link} target="_blank" rel="noreferrer">{pub.title}</a></h4>
                  ) : (
                    <h4>{pub.title}</h4>
                  )}
                  <p>{pub.venue} · {pub.publisher}</p>
                </article>
              ))}
            </div>
            <div>
              <h3>Awards & Honors</h3>
              {awards.map((award) => (
                <article className="award" key={award.title}>
                  <span>{award.year || 'Honor'}</span>
                  <div><h4>{award.title}</h4><p>{award.detail}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <span>Let’s connect</span>
            <h2>Interested in biotechnology, research, or biomanufacturing?</h2>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>Email <ArrowIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer>
        <strong>Prashanthi Narala</strong>
        <span>Biotechnology · Research · Manufacturing</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
