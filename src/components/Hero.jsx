import React from "react";
// replace with your photo

function Hero() {
  return (
    <section id="home" className="hero">
      <img src="./Pradeep.jpg" alt="Pradeep Pathak" className="hero-img" />
      <h1>Hello, I'm <span>Pradeep Kumar</span></h1>
      <p>Web3  and Full-Stack Developer skilled in Solidity, Motoko, Rust, and React.js for building decentralized and modern web
         application</p>
      <a href="/Pradeep_Resume.pdf" download className="btn">Download Resume</a>
    </section>
  );
}

export default Hero;
