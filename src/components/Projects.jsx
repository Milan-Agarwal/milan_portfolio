import { useRef } from 'react'
import LightRays from './LightRays';

const projects = [
    {
        badge: 'Social',
        name: 'Social Media Platform',
        desc: 'A full-featured social network with real-time feeds, stories, messaging, and user authentication built with the MERN stack.',
        tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Redux'],
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        icon: '🌐',
        link: 'https://social-media-milan.netlify.app/',
    },
    {
        badge: 'Real-Time',
        name: 'Realtime Voting System',
        desc: 'Live polling and voting platform with WebSocket-powered instant result updates, analytics dashboard, and fraud detection.',
        tags: ['Next.js', 'WebSockets', 'Redis', 'PostgreSQL', 'Chart.js'],
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        icon: '🗳️',
        link: 'https://milan-realtime-voting.netlify.app/',
    },
    {
        badge: 'AI Powered',
        name: 'AI World Chat',
        desc: 'Global chat application with AI-powered translation, sentiment analysis, and smart reply suggestions powered by LLMs.',
        tags: ['React', 'FastAPI', 'OpenAI', 'Socket.io', 'Python'],
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        icon: '🤖',
        link: 'https://milan-ai-world-chat.netlify.app/',
    },
]

export default function Projects() {
    const cardRefs = useRef([])

    return (
        <section id="projects" style={{ position: 'relative', overflow: 'hidden' }}>

            {/* ── Background LightRays ── */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
            }}>
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#6dedff"
                    raysSpeed={0.8}
                    lightSpread={0.6}
                    rayLength={2.5}
                    followMouse={true}
                    mouseInfluence={0.08}
                    noiseAmount={0.02}
                    distortion={0.1}
                    className="projects-rays"
                    pulsating={true}
                    fadeDistance={1.2}
                    saturation={1.2}
                />
            </div>

            {/* ── Content on top ── */}
            <div className="section" style={{ position: 'relative', zIndex: 1, paddingTop: '4rem' }}>
                <p className="section-label">What I've Built</p>
                <h2 className="section-title">Featured Projects</h2>

                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <div
                            className="project-card"
                            key={p.name}
                            ref={(el) => (cardRefs.current[i] = el)}
                            onClick={() => {
                                if (p.link) window.open(p.link, '_blank', 'noopener,noreferrer')
                            }}
                        >
                            {/* Card Top — visual */}
                            <div className="project-card-top" style={{ background: p.gradient }}>
                                <span style={{ fontSize: '3.2rem', filter: 'drop-shadow(0 3.2px 9.6px rgba(0,0,0,0.3))' }}>
                                    {p.icon}
                                </span>
                            </div>

                            {/* Card Body */}
                            <div className="project-card-body">
                                <span className="project-badge">{p.badge}</span>
                                <h3 className="project-name">{p.name}</h3>
                                <p className="project-desc">{p.desc}</p>
                                <div className="project-tags">
                                    {p.tags.map((t) => (
                                        <span className="project-tag" key={t}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
