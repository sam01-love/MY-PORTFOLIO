// src/pages/About.jsx
import { roles } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function About() {
    useReveal();

    return (
        <section id="about" className="reveal">
            <span className="tag">About</span>
            <h2>
                <span className="gradient-text">Design that looks great,</span> code that works beautifully.
            </h2>
            <p className="section-desc">
                Hi, I'm Salami Akinola, also known as <strong>Luminous Creation</strong>.
                I’m a creative who lives where design meets code — crafting brands in CorelDRAW,
                interfaces in Figma, and shipping them live with React, Vite and Supabase.
                Every project is built for clarity, speed and a little bit of wow.
            </p>

            <div className="grid" style={{ marginTop: 40 }}>
                {roles.map((r) => (
                    <div className="card" key={r.title}>
                        <h3>{r.title}</h3>
                        <p>Specialized in creating impactful digital experiences.</p>
                    </div>
                ))}
            </div>
        </section>
    );
}