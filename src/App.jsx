import './index.css'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <>
      {/* Fixed Navbar */}
      <Navbar />

      <div className="sticky-stack">
        {/* Layer 1 — Home */}
        <div className="stack-layer" style={{ zIndex: 1 }}>
          <Home />
        </div>

        {/* Layer 2 — About */}
        <div className="stack-layer" style={{ zIndex: 2 }}>
          <About />
        </div>

        {/* Layer 3 — Projects */}
        <div className="stack-layer" style={{ zIndex: 3 }}>
          <Projects />
        </div>

        {/* Layer 4 — Contact + Footer */}
        <div className="stack-layer" style={{ zIndex: 4 }}>
          <Contact />
        </div>
      </div>
    </>
  )
}

export default App
