// src/components/Navbar.jsx
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
    { to: '#home', label: 'Home' },
    { to: '#about', label: 'About' },
    { to: '#skills', label: 'Skills' },
    { to: '#projects', label: 'Projects' },
    { to: '#why-me', label: 'Why Me' },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);

    const close = () => setOpen(false);

    return (
        <nav className="nav">
            <a className="logo" href="#home" onClick={close}>
                Luminous Creation
            </a>

            {/* desktop links */}
            <div className="links">
                {navLinks.map((l) => (
                    <a key={l.to} href={l.to}>
                        {l.label}
                    </a>
                ))}
            </div>

            <div className="nav-actions">
                <button
                    id="theme-toggle"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
                <a className="btn" href="#contact" onClick={close}>
                    Let’s Collaborate ↗
                </a>

                {/* hamburger — visible only on mobile */}
                <button
                    className="menu-toggle"
                    aria-label="Open menu"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? '✕' : '☰'}
                </button>
            </div>

            {/* mobile drawer */}
            <div className={`mobile-drawer ${open ? 'open' : ''}`}>
                {navLinks.map((l) => (
                    <a key={l.to} href={l.to} onClick={close}>
                        {l.label}
                    </a>
                ))}
                <a className="btn" href="#contact" onClick={close}>
                    Let’s Collaborate ↗
                </a>
            </div>
        </nav>
    );
}