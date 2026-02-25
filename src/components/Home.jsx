import { useEffect, useRef, useState } from 'react'
import ProfileCard from './ProfileCard'

const roles = [
    'Fullstack Developer',
    'AI / ML Enthusiast',
    'Problem Solver',
]

export default function Home() {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)
    const timeoutRef = useRef(null)

    // typewriter effect
    useEffect(() => {
        const current = roles[roleIndex]
        if (!deleting) {
            if (displayed.length < current.length) {
                timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
            } else {
                timeoutRef.current = setTimeout(() => setDeleting(true), 1800)
            }
        } else {
            if (displayed.length > 0) {
                timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45)
            } else {
                setDeleting(false)
                setRoleIndex((prev) => (prev + 1) % roles.length)
            }
        }
        return () => clearTimeout(timeoutRef.current)
    }, [displayed, deleting, roleIndex])

    return (
        <section id="home" className="home-section">
            {/* ── Left tagline ── */}
            <div className="home-tagline">
                <p>
                    Web design that{' '}
                    <span className="tagline-highlight">
                        works
                        <svg
                            className="pencil-circle"
                            viewBox="0 0 120 44"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <ellipse
                                cx="60" cy="22" rx="56" ry="18"
                                fill="none"
                                stroke="#760a0aff"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                pathLength="1"
                            />
                        </svg>
                    </span>
                    {' '}as hard as the business behind it
                </p>
            </div>

            {/* ── Right-side ProfileCard ── */}
            <div className="home-profile-container">
                <div style={{ pointerEvents: 'auto' }}>


                    <ProfileCard
                        name="Milan Agarwal"
                        title="Full Stack Engineer"
                        handle="full stack"
                        status="Online"
                        contactText="Contact Me"
                        avatarUrl="./professional pic.jpg"
                        showUserInfo={true}
                        downloadCvText="Download CV"
                        onDownloadCvClick={() => {
                            const link = document.createElement('a');
                            link.href = '/Milan Agarwal-CV.pdf';
                            link.download = 'Milan_Agarwal_CV.pdf';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                        enableTilt={true}
                        enableMobileTilt={false}
                        onContactClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        behindGlowColor="rgba(125, 190, 255, 0.67)"
                        iconUrl="/assets/demo/iconpattern.png"
                        behindGlowEnabled
                        innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                    />
                </div>
            </div>




            <div className="home-spacer">
            </div>

            <div className="scroll-indicator">
                <span>Scroll</span>
                <div className="scroll-line" />
            </div>

            <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </section>
    )
}
