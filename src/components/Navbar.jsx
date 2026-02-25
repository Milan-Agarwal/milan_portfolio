import { useEffect, useState } from 'react'
export default function Navbar() {
  // Start as 'light' — home has white background, so we need black text
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Switch when we've scrolled past ~80% of home section (80vh)
      const threshold = window.innerHeight * 0.8
      setScrolled(window.scrollY > threshold)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      // Find the parent stack-layer if it exists
      const layer = el.closest('.stack-layer');
      let offset = 0;

      if (id === 'contact') {
        // Contact is the absolute bottom, ensure we don't leave any part unscrolled
        offset = document.documentElement.scrollHeight;
      } else if (id === 'home') {
        // Home is always 0
        offset = 0;
      } else if (layer) {
        // Calculate offset by summing actual heights of all preceding layers to fix sticky quirks
        const allLayers = Array.from(document.querySelectorAll('.stack-layer'));
        const index = allLayers.indexOf(layer);

        let precedingHeight = 0;
        for (let i = 0; i < index; i++) {
          precedingHeight += allLayers[i].offsetHeight;
        }

        const stackContainer = document.querySelector('.sticky-stack');
        let containerOffset = 0;
        if (stackContainer) {
          containerOffset = stackContainer.getBoundingClientRect().top + window.scrollY;
        }

        offset = containerOffset + precedingHeight;
      } else {
        const rect = el.getBoundingClientRect();
        offset = rect.top + window.scrollY;
      }

      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  }

  return (
    <nav className="navbar">
      <ul className="navbar-links">
        <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>Home</a></li>
        <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>About</a></li>
        <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects') }}>Projects</a></li>
        <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Contact</a></li>
      </ul>
    </nav>
  )
}
