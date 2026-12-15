// src/App.jsx
import { useState, useEffect, useCallback } from 'react';

/* ---------- DATA ---------- */
const roles = [
  { icon: '💻', title: 'Front-end Developer', desc: 'Responsive, fast React + Vite interfaces with Supabase backends.' },
  { icon: '🎨', title: 'Graphics Designer', desc: 'Logos, flyers and brand identities crafted in CorelDRAW and PhotoPaint.' },
  { icon: '✨', title: 'UI/UX Designer', desc: 'Figma wireframes and prototypes focused on delight and usability.' },
];

const skills = [
  { name: 'HTML', level: 9 },
  { name: 'CSS', level: 9 },
  { name: 'JavaScript', level: 9 },
  { name: 'React + Vite', level: 9 },
  { name: 'CorelDRAW', level: 9 },
  { name: 'PhotoPaint', level: 5 },
  { name: 'Figma', level: 8 },
  { name: 'PixelLab', level: 6 },
  { name: 'Canva', level: 6 },
  { name: 'Supabase', level: 9 },
];

const projects = [
  {
    title: 'Creative Mints',
    category: 'Front-end',
    desc: 'Landing page project',
    gradient: 'linear-gradient(135deg, #8b3dff, #ff8a4c)',
    emoji: 'C',
  },
  {
    title: 'Brand Identity Pack',
    category: 'Graphics',
    desc: 'Logo and flyer set',
    gradient: 'linear-gradient(135deg, #ff8a4c, #8b3dff)',
    emoji: 'B',
  },
  {
    title: 'App Prototype',
    category: 'UI/UX',
    desc: 'Figma mobile flow',
    gradient: 'linear-gradient(135deg, #d9c0ff, #8b3dff)',
    emoji: 'A',
  },
];

const whyMe = [
  { icon: '🎯', title: 'Detail-obsessed', desc: 'Pixel-perfect from mock-up to live site.' },
  { icon: '⚡', title: 'Fast delivery', desc: 'Clean, lightweight code shipped on time.' },
  { icon: '🤝', title: 'Full creative cover', desc: 'Design, interface and build, all from one person.' },
];

const categories = ['All', 'Front-end', 'Graphics', 'UI/UX'];

/* ---------- TYPING HOOK ---------- */
function useTyping(words, speed = 95, deleteSpeed = 45, pause = 1400) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        isDeleting ? deleteSpeed : speed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed, deleteSpeed, pause]);

  return text;
}

/* ---------- REVEAL HOOK ---------- */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const dots = entry.target.querySelectorAll('.skill-dot[data-on="true"]');
            dots.forEach((dot, i) => {
              setTimeout(() => dot.classList.add('on'), i * 50);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/* ---------- APP ---------- */
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeCategory, setActiveCategory] = useState('All');
  const [formSent, setFormSent] = useState(false);
  const typedText = useTyping(roles.map((r) => r.title));

  useReveal();

  /* theme init */
  useEffect(() => {
    const stored = localStorage.getItem('th');
    if (stored) {
      setTheme(stored);
      document.documentElement.setAttribute('data-theme', stored);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = prefersDark ? 'dark' : 'light';
      setTheme(initial);
      document.documentElement.setAttribute('data-theme', initial);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('th', next);
  }, [theme]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const marqueeItems = skills.map((s) => s.name);
  const marqueeContent = Array(2)
    .fill(marqueeItems.map((s) => `✦ ${s}`).join(''))
    .join('');

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <a className="logo" href="#home">
          Graphix Priest
        </a>
        <div className="links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#why">Why Me</a>
        </div>
        <div className="nav-actions">
          <button id="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a className="btn" href="#contact">
            Let’s Collaborate ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero" id="home">
        <div className="orb" />
        <div className="orb orb-2" />
        <div className="hero-photo">
          <img
            alt="Portrait"
            src="data:image/jpeg;base64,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" />
        </div>
      </header>
    </>
  );
}