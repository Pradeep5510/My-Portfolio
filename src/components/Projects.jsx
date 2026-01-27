import React from "react";

function Projects() {
  const projects = [
    {
      title: "PBRO Web3 Gaming Platform",
      description:
        "A full-stack Web3 gaming platform where users connect their wallet, play games, earn tokens, and trade virtual assets.",
      link: "https://pbro-web3-gaming-platform.vercel.app/",
      Github: "https://github.com/Pradeep5510/Pbro-Web3-Gaming-Platform"
    },
    {
      title: "My NGO (Parhit Saris Welfare Trust) Website",
      description:
        "Designed and developed a responsive website for my non-profit organization. Focused on clean UI/UX, accessibility, and showcasing initiatives, donations, and community impact.",
      link: "https://www.parhitsaris.org",
      Github: "https://github.com/Pradeep5510/Parhit-Saris-Welfare-Trust"
    },
    {
      title: "Crypto World",
      description:
        "A React + Bootstrap project integrating live cryptocurrency data using APIs. Displays market trends, prices, and charts with a modern, interactive interface.",
      link: "https://pradeep5510.github.io/Crypto-World/",
      Github: "https://github.com/Pradeep5510/Crypto-World"
    },
     {
      title: "Crowdfunding Platform",
      description:
        "Developed a decentralised crowdfunding platform where users can create campaigns, raise funds securely, and allow contributors to track fund allocation on-chain.",
      link: "https://github.com/Pradeep5510/Decentralised-Crowd-Funding-Platform",
      Github: "https://github.com/Pradeep5510/Decentralised-Crowd-Funding-Platform"
    },
    {
      title: "Decentralised Banking dApp",
      description:
        "Dbanking System is a decentralised banking application built on the Internet Computer blockchain. It features a Motoko backend for secure financial logic and a Vanilla JavaScript frontend for a simple, lightweight user interface.",
      link: "https://github.com/Pradeep5510/DBanking-system--using-Motoko-ICP-Blockchain-and-Vanilla-JS",
      Github: "https://github.com/Pradeep5510/DBanking-system--using-Motoko-ICP-Blockchain-and-Vanilla-JS"
    },
    {
      title: "Lottery Smart Contract using Solidity",
      description:
        "Developed a decentralised lottery system using Solidity smart contracts. Users can participate by contributing Ether, with winners selected randomly in a provably fair way.",
      link: "https://github.com/Pradeep5510/Smart-Contracts-using-solidity",
      Github: "https://github.com/Pradeep5510/Smart-Contracts-using-solidity"
    },
    {
      title: "Event Management Smart Contract using Solidity",
      description:
        "Created a blockchain-powered event management platform where organizers can create events, sell tickets as NFTs, and ensure secure, tamper-proof registration using smart contracts.",
      link: "https://github.com/Pradeep5510/Smart-Contracts-using-solidity",
      Github: "https://github.com/Pradeep5510/Smart-Contracts-using-solidity"
    }

  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="cards-container-projects">
        {projects.map((project) => (
          <div key={project.title} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
            </a>
            <br />
            <a
              href={project.Github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
               GitHub Repo
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
