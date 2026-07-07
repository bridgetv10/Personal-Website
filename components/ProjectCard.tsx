import type { Project } from "@/lib/data";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card">
      {p.status === "in-progress" && (
        <span className="badge-wip">under construction</span>
      )}
      <div className="meta">
        <span>{p.year}</span>
        <span>&middot;</span>
        <span>{p.meta}</span>
      </div>
      <h3>{p.name}</h3>
      <p className="tagline">{p.tagline}</p>
      <p className="desc">{p.description}</p>
      <div className="tags">
        {p.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      <div className="card-links">
        {p.links.map((l) => (
          <a key={l.label} href={l.url}>
            {l.label} &rarr;
          </a>
        ))}
      </div>
    </article>
  );
}
