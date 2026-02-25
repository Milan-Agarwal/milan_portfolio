import { useForm, ValidationError } from '@formspree/react'

const contactLinks = [
    { icon: '📧', label: 'milanagarwal4321@gmail.com', href: 'mailto:milanagarwal4321@gmail.com' },
    { icon: '💼', label: 'Linkedin', href: 'https://www.linkedin.com/in/milan-agarwal-148717250' },
    { icon: '🐙', label: 'Github', href: 'https://github.com/Milan-Agarwal' },
    { icon: '📞', label: '6367065157', href: 'tel:6367065157' },
]

export default function Contact() {
    const [state, handleSubmit] = useForm("xdalyzpg")

    return (
        <section id="contact">
            <div className="section" style={{ paddingBottom: '0' }}>
                <p className="section-label">Get In Touch</p>
                <h2 className="section-title">Let's Work Together</h2>

                <div className="contact-wrapper">
                    {/* Left */}
                    <div className="contact-info">
                        <h3>Ready to build something amazing?</h3>
                        <p>
                            Whether you have a project idea, a question, or just want to say hi — my inbox is always open.
                            I'll get back to you as soon as possible!
                        </p>

                        <div className="contact-links">
                            {contactLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-link"
                                >
                                    <div className="contact-link-icon">{link.icon}</div>
                                    <span>{link.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right */}
                    {state.succeeded ? (
                        <div className="contact-form" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--accent)', marginBottom: '0.8rem' }}>✅ Message Sent!</h3>
                            <p>Thanks for reaching out! I'll get back to you as soon as possible.</p>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Your name"
                                    required
                                />
                                <ValidationError prefix="Name" field="name" errors={state.errors} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    required
                                />
                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="Tell me about your project..."
                                    required
                                />
                                <ValidationError prefix="Message" field="message" errors={state.errors} />
                            </div>
                            <button type="submit" className="btn-send" disabled={state.submitting}>
                                {state.submitting ? 'Sending...' : 'Send Message →'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    )
}
