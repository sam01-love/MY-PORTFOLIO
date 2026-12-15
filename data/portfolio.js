// src/data/portfolio.js

export const roles = [
    { title: 'Front-end Developer' },
    { title: 'Graphics Designer' },
    { title: 'UI/UX Designer' },
];

export const skills = [
    { name: 'HTML', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Vite', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg' },
    { name: 'Figma', level: 8, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'CorelDRAW', level: 9, icon: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Coreldraw_Logo.svg' },
    { name: 'Supabase', level: 9, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
    { name: 'Canva', level: 6, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
    { name: 'GitHub', level: 8, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
];

export const projects = [
    // --- BRANDED GRAPHICS PROJECTS ---
    {
        id: 'examhub',
        title: 'ExamHub',
        category: 'Front-end',
        desc: 'Exam practice platform for JAMB, WAEC, NECO and Post-UTME candidates: CBT practice, mock exams and performance review. Freemium model with Paystack and bank-transfer payments, plus a separate admin site.',
        image: '/examhub.png',
        repo: '',
        demo: 'https://examhub-taupe.vercel.app/',
        tags: ['React', 'Vite', 'Supabase', 'Vercel'],
    },
    {
        id: 'voxamp',
        title: 'VoxAmp: Your Voice, Heard by All',
        category: 'Front-end',
        desc: 'A voice-amplification web app that lets users record their voice and amplify it through an MP3 speaker or a wired sound system.',
        image: '/voxamp.png',
        repo: '',
        demo: 'https://vox-amp.vercel.app/',
        tags: ['Supabase', 'Vercel', 'Web Audio'],
    },
    {
        id: 'know-your-field',
        title: 'Know Your Field',
        category: 'Front-end',
        desc: 'A study-research platform that helps students learn the skills, requirements, industry news and university criteria for their field of study.',
        image: '/know-your-field.png',
        repo: '',
        demo: 'https://know-your-field.vercel.app/',
        tags: ['Supabase', 'Vercel', 'UI/UX'],
    },

    // --- OTHER PROJECTS ---
    {
        id: 'creativemind',
        title: 'Creativemind',
        category: 'Graphics',
        desc: 'A JavaScript-powered creative project focused on dynamic user interaction and creative problem solving.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
        repo: 'https://github.com/sam01-love/Creativemind-',
        demo: 'https://github.com/sam01-love/Creativemind-',
        tags: ['JavaScript', 'HTML', 'CSS'],
    },
    {
        id: 'bankist',
        title: 'Bankist App',
        category: 'Front-end',
        desc: 'A modern banking interface built during my JavaScript learning journey, featuring DOM manipulation and data handling.',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
        repo: 'https://github.com/sam01-love/Bankist',
        demo: 'https://github.com/sam01-love/Bankist',
        tags: ['JavaScript', 'DOM'],
    },
    {
        id: 'pig-game',
        title: 'Pig Game',
        category: 'Front-end',
        desc: 'An interactive browser dice game built to practise JavaScript fundamentals and DOM interaction.',
        image: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?q=80&w=800&auto=format&fit=crop',
        repo: 'https://github.com/sam01-love/Pig-game',
        demo: 'https://sam01-love.github.io/Pig-game/',
        tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        id: 'science-summary',
        title: 'Science Subject Summary',
        category: 'UI/UX',
        desc: 'An educational HTML platform designed to help students master science topics with clear examples and practice work.',
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
        repo: 'https://github.com/sam01-love/SCIENCE-SUBJECT-SUMMARY',
        demo: 'https://github.com/sam01-love/SCIENCE-SUBJECT-SUMMARY',
        tags: ['HTML', 'Education'],
    },
    {
        id: 'physics-formula',
        title: 'Physics Formula Guide',
        category: 'UI/UX',
        desc: 'A clean, well-ordered reference site for science students to quickly access physics formulas and explanations.',
        image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?q=80&w=800&auto=format&fit=crop',
        repo: 'https://github.com/sam01-love/PHYSICS-FORMULA',
        demo: 'https://github.com/sam01-love/PHYSICS-FORMULA',
        tags: ['HTML', 'Reference'],
    },
    {
        id: 'cacyof',
        title: 'CACYOF Fellowship Website',
        category: 'UI/UX',
        desc: 'Team project: UI/UX design and interface planning for a website serving a Christian student fellowship on the OAU campus.',
        image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=800&auto=format&fit=crop',
        repo: '',
        demo: '',
        tags: ['Figma', 'Teamwork'],
    },
    {
        id: 'smart-car',
        title: 'WiFi Smart Robotic Car',
        category: 'Embedded',
        desc: 'SIWES project: an ESP32 car with manual and autonomous modes. Controlled from a custom MIT App Inventor app, with ultrasonic obstacle avoidance and emergency-stop safety features.',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5eec158?q=80&w=800&auto=format&fit=crop',
        repo: '',
        demo: '',
        tags: ['ESP32', 'C/C++', 'MIT App Inventor', 'HC-SR04'],
    },
];

export const whyMe = [
    { icon: '🎯', title: 'Detail-obsessed', desc: 'Pixel-perfect from mock-up to live site. Nothing ships until it looks right.' },
    { icon: '⚡', title: 'Fast delivery', desc: 'Clean, lightweight code shipped on time, every time.' },
    { icon: '🤝', title: 'Full creative cover', desc: 'Design, interface and build, all from one person, with no handoff friction.' },
];

export const categories = ['All', 'Front-end', 'Graphics', 'UI/UX', 'Embedded'];

export const contact = {
    whatsapp: '2348073804903',
    whatsappDisplay: '0807 380 4903',
    phone: '+2347025371140',
    phoneDisplay: '0702 537 1140',
    email: '',
};

export const socials = [
    { name: 'GitHub', url: 'https://github.com/sam01-love' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/salami-akinola-43140b35a/' },
    { name: 'Portfolio', url: 'https://sam-01-love.github.io' },
];