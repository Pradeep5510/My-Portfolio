import React from "react";
import HeroParticles from "./HeroParticles.jsx";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Particle Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <HeroParticles />
      </div>

      {/* Hero Content (unchanged) */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <img
          src="./Pradeep.jpg"
          alt="Pradeep Kumar"
          className="hero-img"
        />

        <h1>
          Hello, I&apos;m <span>Pradeep Kumar</span>
        </h1>

        <p>
          Web3 and Full-Stack Developer skilled in Solidity, Motoko, Rust,
          Next.js and React.js for building decentralised and modern web
          applications.
        </p>

        <a href="/Pradeep_Resume.pdf" download className="btn">
          Download Resume
        </a>
        <br />
      </div>
    </section>
  );
}

export default Hero;
