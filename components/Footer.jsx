// src/components/Footer.jsx
import { socials } from '../data/portfolio';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <a href="#home" className="footer-logo">Luminous Creation</a>
                <p className="footer-tagline">…Creativity in every pixel</p>

                <div className="footer-links">
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-links">
                    {socials.map((s) => (
                        <a key={s.name} href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
                    ))}
                </div>

                <small className="footer-copy">
                    © {new Date().getFullYear()} Salami Akinola (Luminous Creation). All rights reserved.
                </small>
            </div>
        </footer>
    );
}