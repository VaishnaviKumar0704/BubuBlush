import type { CSSProperties } from "react";

type PortfolioData = typeof import("../data/portfolio").portfolio;

export function PortfolioTemplate({ data }: { data: PortfolioData }) {
  const themeStyle = {
    ["--accent" as string]: data.theme.accentColor,
  } as CSSProperties;
  const labels = {
    quickFactsLabel: data.templateLabels?.quickFactsLabel ?? "Soft profile",
    socialLinksLabel: data.templateLabels?.socialLinksLabel ?? "Find me online",
    locationLabel: data.templateLabels?.locationLabel ?? "Based in",
    availabilityLabel: data.templateLabels?.availabilityLabel ?? "Currently",
    projectsLabel: data.templateLabels?.projectsLabel ?? "Featured work",
    projectsTitle: data.templateLabels?.projectsTitle ?? "Selected work",
    skillsLabel: data.templateLabels?.skillsLabel ?? "Toolkit",
    experienceLabel: data.templateLabels?.experienceLabel ?? "Experience",
    educationLabel: data.templateLabels?.educationLabel ?? "Education",
  };
  const heroAside = {
    statusLabel: data.heroAside?.statusLabel ?? "Soft launch ready",
    profileLabel: data.heroAside?.profileLabel ?? "Profile card",
    profileModeLabel: data.heroAside?.profileModeLabel ?? "Pretty mode",
    detailLabel: data.heroAside?.detailLabel ?? "Charmed details",
    highlightItems: data.heroAside?.highlightItems ?? [
      "Thoughtful product visuals with frontend precision",
      "Soft brand expression without losing structure",
      "Built for creators, founders, and modern lifestyle products",
    ],
    spotlightLabel: data.heroAside?.spotlightLabel ?? "Sweet spot",
    spotlightTitle: data.heroAside?.spotlightTitle ?? "Soft visuals, sharp product thinking",
    spotlightBody:
      data.heroAside?.spotlightBody ??
      "Balancing warm storytelling, clean UX structure, and polished frontend implementation for brands that want personality without clutter.",
    toolkitLabel: data.heroAside?.toolkitLabel ?? "Signature blend",
    toolkitBody:
      data.heroAside?.toolkitBody ??
      "A mix of design systems, playful brand direction, and build-ready UI craft that keeps every page feeling intentional.",
  };

  return (
    <main className="portfolio-shell" style={themeStyle}>
      <div className="portfolio-frame">
        <span className="floating-accent accent-a" />
        <span className="floating-accent accent-b" />
        <span className="floating-accent accent-c" />
        <span className="floating-accent accent-e" />
        <span className="floating-accent accent-f" />
        <span className="floating-accent accent-d" />
        <span className="glow-a" />
        <span className="glow-b" />
        <span className="sparkle one">*</span>
        <span className="sparkle two">*</span>
        <span className="sparkle three">*</span>
        <span className="heart one">o</span>
        <span className="heart two">o</span>

        <div className="portfolio-stack">
          <section className="card hero-card">
            <div>
              <div className="eyebrow-row">
                <span className="eyebrow">{data.hero.eyebrow}</span>
                <span className="status-pill">{heroAside.statusLabel}</span>
              </div>

              <h1 className="name">{data.hero.name}</h1>
              <p className="title">{data.hero.title}</p>
              <p className="copy">{data.hero.intro}</p>

              <div className="actions">
                <a className="button-primary" href={data.hero.socialsUrl} target="_blank" rel="noreferrer">
                  {data.hero.socialsLabel}
                </a>
                <a className="button-secondary" href={data.hero.resumeUrl} target="_blank" rel="noreferrer">
                  {data.hero.resumeLabel}
                </a>
              </div>

              <div className="hero-facts">
                <div className="fact-card">
                  <p className="section-label">{labels.locationLabel}</p>
                  <p className="fact-copy">{data.about.location}</p>
                </div>
                <div className="fact-card warm">
                  <p className="section-label">{labels.availabilityLabel}</p>
                  <p className="fact-copy">{data.about.availability}</p>
                </div>
              </div>

              <div className="spotlight-grid">
                <div className="spotlight-card">
                  <p className="section-label">{heroAside.spotlightLabel}</p>
                  <h3 className="spotlight-title">{heroAside.spotlightTitle}</h3>
                  <p className="spotlight-copy">{heroAside.spotlightBody}</p>
                </div>
                <div className="detail-card">
                  <p className="detail-label">{heroAside.detailLabel}</p>
                  <div className="detail-pill-list">
                    {heroAside.highlightItems.slice(0, 2).map((item) => (
                      <span key={item} className="detail-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="profile-card">
                <span className="profile-pill">{heroAside.profileLabel}</span>
                <span className="profile-mode">{heroAside.profileModeLabel}</span>
                <div className="profile-image">
                  <img src={data.hero.profileImage} alt={data.hero.name} />
                </div>
              </div>

              <div className="card profile-note">
                <p className="section-label">{labels.quickFactsLabel}</p>
                <div className="profile-note-stack">
                  {heroAside.highlightItems.map((item, index) => (
                    <div
                      key={item}
                      className="profile-note-chip"
                      style={{
                        background: index % 3 === 0 ? "#fff6f8" : index % 3 === 1 ? "#fff8f3" : "#fff7fa",
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="about-grid">
            <div className="card about-card">
              <h2 className="about-heading">{data.about.heading}</h2>
              <p className="copy">{data.about.body}</p>
            </div>

            <div className="social-panel">
              <p className="section-label">{labels.socialLinksLabel}</p>
              <div className="social-grid">
                {data.socialLinks.map((link) => (
                  <div key={link.id} className="social-card">
                    <p className="social-link">{link.label}</p>
                    <p className="social-url">{link.url}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="card feature-card">
            <p className="section-label">{labels.projectsLabel}</p>
            <h2 className="section-title">{labels.projectsTitle}</h2>
            <div className="project-grid">
              {data.projects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-media">
                    <div className="project-image">
                      <img src={project.image} alt={project.name} />
                    </div>
                  </div>
                  <div className="project-body">
                    <h3 className="project-name">{project.name}</h3>
                    <p className="copy">{project.summary}</p>
                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-link-card">
                      <p className="project-link-label">{project.linkLabel}</p>
                      <p className="project-url">{project.url}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="split-grid">
            <div className="card skills-panel">
              <p className="section-label">{labels.skillsLabel}</p>
              <div className="skill-grid" style={{ marginTop: 20 }}>
                {data.skills.map((group) => (
                  <div key={group.id} className="skill-card">
                    <h3 className="item-title">{group.title}</h3>
                    <div className="pill-list">
                      {group.items.map((item) => (
                        <span key={item} className="pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="toolkit-note">
                <p className="section-label">{heroAside.toolkitLabel}</p>
                <p className="toolkit-note-copy">{heroAside.toolkitBody}</p>
              </div>
            </div>

            <div style={{ display: "grid", gap: 24 }}>
              <div className="card experience-panel">
                <p className="section-label">{labels.experienceLabel}</p>
                <div className="timeline" style={{ marginTop: 20 }}>
                  {data.experience.map((item) => (
                    <article key={item.id} className="timeline-item">
                      <span className="timeline-dot" />
                      <div className="timeline-body">
                        <div className="timeline-head">
                          <div>
                            <h3 className="timeline-role">{item.role}</h3>
                            <p className="timeline-company">{item.company}</p>
                          </div>
                          <p className="timeline-meta">{item.period}</p>
                        </div>
                        <p className="item-copy">{item.summary}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="card education-panel">
                <p className="section-label">{labels.educationLabel}</p>
                <div className="education-grid">
                  {data.education.map((item) => (
                    <article key={item.id} className="education-card">
                      <h3 className="education-school">{item.school}</h3>
                      <p className="education-degree">{item.degree}</p>
                      <p className="education-meta" style={{ marginTop: 12 }}>
                        {item.period}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="contact-panel">
            <div className="contact-layout">
              <div>
                <h2 className="contact-title">{data.contact.heading}</h2>
                <p className="contact-copy">{data.contact.message}</p>
              </div>
              <div className="contact-row">
                <span className="contact-chip">{data.contact.ctaLabel}</span>
                <span className="email-chip">{data.contact.email}</span>
              </div>
            </div>
          </section>

          <footer className="card footer-panel">
            <div className="footer-row">
              <p className="footer-copy" style={{ margin: 0, maxWidth: 820 }}>
                {data.footer.note}
              </p>
              <p className="watermark">{data.footer.watermark}</p>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
