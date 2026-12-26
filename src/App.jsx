
import React from 'react';
import Snowfall from 'react-snowfall';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <div className="bg-black pb-24 md:pb-0 overflow-x-hidden">

      {/* Snowfall Animation */}
      <Snowfall
        color="#ffffff"
        snowflakeCount={120}
        speed={[0.5, 2]}
        radius={[0.5, 3]}
        wind={[-0.5, 1.5]}
        style={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          top: 0,
          left: 0,
          zIndex: 9999,
          pointerEvents: 'none'
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Education />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BottomNav />

    </div>
  );
}

export default App;
