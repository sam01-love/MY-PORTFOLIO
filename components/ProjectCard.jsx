// src/components/ProjectCard.jsx
// One project card. Works for every category:
// - image is optional (falls back to a gradient with the first letter)
// - repo / demo buttons only show when the link exists
//   (graphics designs usually have neither, so a "View" link can be used instead)
//
// Project shape (src/data/portfolio.js):
// { id, title, category, desc, image, repo, demo, view, tags: ['React', 'Supabase'] }

export default function ProjectCard({ project }) {
    const { title, category, desc, image, repo, demo, view, tags = [] } = project;
    const hasActions = repo || demo || view;

    return (
        <article className="card project-card">
            <div className="project-thumb">
                {image ? (
                    <img
                        src={image}
                        alt={`${title} preview`}
                        className="project-image"
                        loading="lazy"
                    />
                ) : (
                    <div className="project-fallback" aria-hidden="true">
                        {title.charAt(0)}
                    </div>
                )}
                <span className="project-badge">{category}</span>
            </div>

            <h3>{title}</h3>
            <p className="meta">{desc}</p>

            {tags.length > 0 && (
                <ul className="project-tags">
                    {tags.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ul>
            )}

            {hasActions && (
                <div className="project-actions">
                    {repo && (
                        <a className="btn-sm" href={repo} target="_blank" rel="noreferrer">
                            Repository
                        </a>
                    )}
                    {demo && (
                        <a className="btn-sm primary" href={demo} target="_blank" rel="noreferrer">
                            Demo ↗
                        </a>
                    )}
                    {view && (
                        <a className="btn-sm primary" href={view} target="_blank" rel="noreferrer">
                            View design ↗
                        </a>
                    )}
                </div>
            )}
        </article>
    );
}