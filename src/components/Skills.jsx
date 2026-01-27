import React from "react";

function Skills() {
  const skills = [
    "Languages: Rust, Solidity, Motoko, TypeScript, JavaScript, HTML/CSS, SQL, Python, C, React, Next.js",
    "Blockchain & Web3: Smart Contract Development, dApp Development (Ethereum, ICP), Web3.js, Ethers.js,Hardhat, Remix, Metamask, WalletConnect",
    "Tools & Platforms: Git, GitHub, Postman, Figma(UI/UX), npm, Yarn, Command-Line Interface (CLI) Development",
    "Other Skills: RESTful API Integration, Responsive Web Design, Agile & Version Control Practices" 
  ];

  return (
    <section id="skills">
      <h2> Technical Skills</h2>
      <div className="cards-container">
        <div className="skills">
           {skills.map((skill) => (
          <div key={skill} className="card"> <b>{skill}</b> </div>
        ))}
        </div>
       
      </div>
    </section>
  );
}
export default Skills;
