import { useEffect } from 'react';

export function useReveal() {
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
    });
}