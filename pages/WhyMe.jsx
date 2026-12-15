// src/pages/WhyMe.jsx
import { whyMe } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function WhyMe() {
    useReveal();

    return (
        <section id="why-me" className="reveal">
            <span className="tag">Why Me</span>
            <h2>Why work <span className="gradient-text">with me?</span></h2>

            <div className="grid">
                {whyMe.map((w) => (
                    <div className="card" key={w.title}>
                        <div className="icon">{w.icon}</div>
                        <h3>{w.title}</h3>
                        <p>{w.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}