// src/pages/Skills.jsx
import { skills } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Skills() {
    useReveal();

    return (
        <section id="skills" className="reveal">
            <span className="tag">Technologies</span>
            <h2>
                My <span className="gradient-text">Skills</span>
            </h2>

            {/* New grid container */}
            <div className="skills-matrix">
                {skills.map((s) => (
                    <div className="skill-row" key={s.name}>
                        <b className="skill-name">{s.name}</b>
                        <div className="skill-dots">
                            {Array.from({ length: 10 }, (_, i) => (
                                <span
                                    key={i}
                                    className="skill-dot"
                                    data-on={i < s.level ? 'true' : 'false'}
                                />
                            ))}
                        </div>
                        <em>{s.level * 10}%</em>
                    </div>
                ))}
            </div>
        </section>
    );
}