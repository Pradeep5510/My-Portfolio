/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Particles from "react-tsparticles";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* Background particles */}
      <Particles
        id="tsparticles"
        options={{
          background: { color: { value: darkMode ? "#0d0d0d" : "#f5f5f5" } },
          particles: {
            color: { value: darkMode ? "#00ffcc" : "#333" },
            links: { enable: true, color: darkMode ? "#00ffcc" : "#333" },
            move: { enable: true, speed: 2 },
            size: { value: { min: 1, max: 3 } },
            number: { value: 80 },
          },
        }}
      />

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
