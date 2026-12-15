// src/components/Hero.jsx
import { useEffect, useMemo, useRef, useState } from 'react';
import { roles, skills, contact } from '../data/portfolio';

function useTyping(words, speed = 80, deleteSpeed = 40, pause = 1500) {
    const [text, setText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const wordsRef = useRef(words);

    useEffect(() => { wordsRef.current = words; }, [words]);

    useEffect(() => {
        const current = wordsRef.current[wordIndex];
        let timeout;
        if (!isDeleting && text === current) {
            timeout = setTimeout(() => setIsDeleting(true), pause);
        } else if (isDeleting && text === '') {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setWordIndex((i) => (i + 1) % wordsRef.current.length);
            }, deleteSpeed);
        } else {
            timeout = setTimeout(() => {
                setText(isDeleting
                    ? current.slice(0, text.length - 1)
                    : current.slice(0, text.length + 1));
            }, isDeleting ? deleteSpeed : speed);
        }
        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex, speed, deleteSpeed, pause]);

    return text;
}

export default function Hero() {
    const roleTitles = useMemo(() => roles.map((r) => r.title), []);
    const typed = useTyping(roleTitles);

    return (
        <header className="hero-editorial" id="home">
            <div className="aurora-bg">
                <div className="aurora-blob blob-1"></div>
                <div className="aurora-blob blob-2"></div>
            </div>

            <div className="hero-content">
                <div className="hero-left">
                    <p className="hero-greeting">I Am Salami Akinola</p>
                    <h1 className="hero-title-main">
                        <span className="gradient-text">LUMINOUS</span> <br />
                        <span className="gradient-text-2">CREATION</span>
                    </h1>

                    <div className="hero-role-wrapper">
                        <div className="hero-role-line">
                            <span className="typed-role">{typed}</span>
                            <span className="cursor">|</span>
                        </div>
                        <p className="hero-subtitle">based in Lagos, Nigeria.</p>
                    </div>

                    <p className="hero-desc">
                        I help startups and creative brands build thoughtful identities
                        and digital experiences that connect.
                    </p>

                    <div className="hero-cta">
                        <a href="#projects" className="btn-primary">View my work &rarr;</a>
                        <a href="#about" className="btn-secondary">About me</a>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="portrait-circle">
                        <img
                            src="/profile.jpg"
                            alt="Salami Akinola — Luminous Creation"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    <div className="floating-card">
                        <div className="status-row">
                            <span className="status-dot" /> Available for work
                        </div>
                        <p>I'm currently accepting new projects.</p>
                        <a
                            className="btn-text"
                            href="/My resume.pdf"
                            download="Salami-Akinola-Resume.pdf"
                        >
                            Download Resume &darr;
                        </a>
                    </div>
                </div>
            </div>

            <div className="marquee-wrapper">
                <div className="marquee-track">
                    {skills.map((skill, index) => (
                        <div className="marquee-item" key={index}>
                            <img src={skill.icon} alt={skill.name} className="marquee-logo" />
                            <span className="marquee-text">{skill.name}</span>
                        </div>
                    ))}
                    {skills.map((skill, index) => (
                        <div className="marquee-item" key={`dup-${index}`}>
                            <img src={skill.icon} alt="" className="marquee-logo" />
                            <span className="marquee-text">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </header>
    );
}