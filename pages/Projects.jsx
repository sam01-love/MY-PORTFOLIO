// src/pages/Projects.jsx
import { useState } from 'react';
import { projects, categories } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
    const [active, setActive] = useState('All');
    useReveal();

    const filtered =
        active === 'All' ? projects : projects.filter((p) => p.category === active);

    return (
        <section id="projects" className="reveal">
            <SectionTitle tag="Portfolio">
                Selected <span className="gradient-text">Projects</span>
            </SectionTitle>

            <div className="tabs" role="group" aria-label="Filter projects by category">
                {categories.map((c) => (
                    <button
                        key={c}
                        className={c === active ? 'active' : ''}
                        aria-pressed={c === active}
                        onClick={() => setActive(c)}
                    >
                        {c}
                    </button>
                ))}
            </div>

            <div className="grid">
                {filtered.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                ))}

                {(active === 'All' || filtered.length === 0) && (
                    <div className="card add-card">
                        <p>＋ More projects coming soon</p>
                    </div>
                )}
            </div>
        </section>
    );
}