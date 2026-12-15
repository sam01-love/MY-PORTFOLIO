// src/components/SectionTitle.jsx
// Reusable heading block: pill tag + big title + optional description.
//
// Usage:
// <SectionTitle tag="Portfolio" desc="A few things I've built.">
//   Selected <span className="gradient-text">Projects</span>
// </SectionTitle>

export default function SectionTitle({ tag, children, desc, align = 'left' }) {
    return (
        <div className={`section-title ${align === 'center' ? 'center' : ''}`}>
            {tag && <span className="tag">{tag}</span>}
            <h2 className={desc ? 'has-desc' : ''}>{children}</h2>
            {desc && <p className="section-desc">{desc}</p>}
        </div>
    );
}