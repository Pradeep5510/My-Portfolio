import React from "react";

function Experience() {
  const experiences = [
    {
      title: "Hospitality Industry",
      period: "2015 - 2020",
      details:
        "Worked in the hospitality industry for 5 years, managing day-to-day operations, customer service, and team coordination. " +
        "Developed strong communication, leadership, and problem-solving skills while ensuring smooth workflows under high-pressure environments. " +
        "This phase strengthened my ability to manage people, adapt quickly, and multitask effectively—skills that I now apply in managing projects and collaborations in tech."
    },
    {
      title: "Crypto Trading",
      period: "2020 - 2025",
      details:
      
        "Actively involved in cryptocurrency trading and research for 5 years, gaining a deep understanding of blockchain ecosystems, market cycles, and DeFi protocols. " +
        "Experienced in analyzing trends, identifying breakout opportunities, and applying risk management strategies in highly volatile markets. " +
        "This hands-on experience gave me practical exposure to tokenomics, liquidity pools, exchanges, and on-chain analytics, which built a strong foundation for transitioning into Web3 development."
    },
    {
      title: "Web & Blockchain Development",
      period: "2023 - Present",
      details:
        "Focused on blockchain development and decentralised applications. Key projects include:\n\n" +
        "• Developed an NGO website with responsive UI/UX to support community initiatives.\n" +
        "• Built a Crowdfunding Platform dApp using Solidity, Hardhat, and ethers.js for secure campaign creation and contributions.\n" +
        "• Created Crypto World – a React + Bootstrap project integrating live crypto market data through APIs.\n\n" +
        "Tech Stack: React.js, JavaScript, HTML, CSS, Solidity, Hardhat, ethers.js, Web3.js, Node.js, Bootstrap."
    }
  ];

  return (
    <section id="experience">
      <h2>Experience</h2>
      <div className="cards-container-experience">
        {experiences.map((exp) => (
          <div key={exp.title} className="card">
            <h3>{exp.title}</h3>
            <p>
              <strong>{exp.period}</strong>
            </p>
            <p style={{ whiteSpace: "pre-line" }}>{exp.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
