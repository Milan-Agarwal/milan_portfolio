import { useEffect, useRef } from 'react'
import Silk from './Silk';

const techStack = [
    { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Vite.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'WebSockets', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' },
    { name: 'Postman', icon: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
]

function useObserver(ref, className = 'visible') {
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) el.classList.add(className) },
            { threshold: 0.15 }
        )
        obs.observe(el)
        return () => obs.disconnect()
    }, [ref, className])
}

export default function About() {
    const leftRef = useRef(null)
    const rightRef = useRef(null)
    useObserver(leftRef)
    useObserver(rightRef)

    return (
        <section id="about" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* ── Silk background ── */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
            }}>
                <Silk
                    speed={5}
                    scale={1}
                    color="#1f144dad"
                    noiseIntensity={0.5}
                    rotation={0}
                />
            </div>

            {/* ── Content on top ── */}
            <div className="section" style={{ position: 'relative', zIndex: 1 }}>
                <p className="section-label">Who I Am</p>
                <h2 className="section-title">About Me</h2>

                <div className="about-grid">
                    {/* Left */}
                    <div ref={leftRef} className="fade-in-up">
                        <div className="about-text">
                            <p>
                                Hi! I'm <strong style={{ color: '#fff' }}>Milan Agarwal</strong>, a passionate Fullstack Developer
                                and AI/ML Enthusiast based in India. I build end-to-end digital products — from pixel-perfect
                                UIs to robust, scalable backend systems.
                            </p>
                            <p>
                                I'm fascinated by the intersection of cutting-edge web technologies and intelligent systems.
                                Whether it's crafting real-time applications or training ML models, I love turning complex
                                problems into elegant solutions.
                            </p>
                            <p>
                                When I'm not writing code, I'm exploring new AI tools
                                or levelling up my competitive programming skills.
                            </p>
                        </div>

                        
                    </div>

                    {/* Right — tech grid */}
                    <div ref={rightRef} className="fade-in-up tech-grid">
                        {techStack.map((tech) => (
                            <div className="tech-item" key={tech.name}>
                                <div className="tech-icon-wrap">
                                    <img src={tech.icon} alt={tech.name} className="tech-icon" />
                                </div>
                                <span className="tech-name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
