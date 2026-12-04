import "./StackBanner.css";

const skills = [
  ["Front-end", "HTML, CSS, SCSS, JavaScript"],
  ["Frameworks et outils", "React, Next.js, Astro, React Router, Vite, jQuery"],
  ["CMS et e-commerce", "Shopify (Liquid, Hydrogen), WordPress, Directus"],
  ["Back-end et données", "Ruby, Ruby on Rails, SQL, Supabase"],
  ["Design", "Figma, design system"],
  ["Qualité", "Lighthouse, WAVE, SEO, accessibilité"],
  ["Organisation et versioning", "Git, GitHub, GitLab, Trello, Notion"],
  ["Intelligence artificielle", "Anthropic"],
];

export default function StackBanner() {
  return (
    <section className="stack-banner edito-section" aria-labelledby="skills-title">
      <div className="edito-bar">
        <span>Compétences</span>
        <span>Outils</span>
        <span>Formation &amp; agence</span>
        <span>{skills.length} domaines</span>
      </div>

      <div className="skills-crop edito-crop">
        <h2 id="skills-title" className="skills-title edito-title">Compétences</h2>
      </div>

      <div className="skills-top edito-grid">
        <div className="skills-intro">
          <p className="edito-motto">Mes outils<br />au quotidien.</p>
          <p>Les outils que j’utilise au quotidien, en formation et en agence.</p>
        </div>
        <div className="skills-list">
          {skills.map(([label, items], index) => (
            <div className="skill-row" key={label}>
              <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{label}</h3>
              <p>{items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
