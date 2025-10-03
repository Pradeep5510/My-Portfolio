import React from "react";
import useFadeIn from "../hooks/useFadeIn";

function About() {
  const [ref, visible] = useFadeIn();

  return (
    <section id="about" ref={ref} className={visible ? "fade-in" : "fade-out"}>
      <h2>About Me</h2>

      <div className="about">
        <p>
        I am a Web3 enthusiast and developer with hands-on experience in building decentralized
        applications (dApps), smart contracts, and blockchain-based platforms. Over the past few
        years, I have been actively working on Ethereum and EVM-compatible networks, focusing on
        Solidity smart contract development, tokenomics design, and decentralized finance (DeFi)
        integrations.
      </p> <br />
      <p>
        My projects include crowdfunding dApps, decentralized ride-sharing platforms, and Web3
        dashboards that connect blockchain backends with modern React frontends. I’ve also worked
        with Hardhat, ethers.js, and web3.js to deploy and test smart contracts while integrating
        them with responsive UIs.
      </p> <br />
      <p>
        Alongside smart contract engineering, I’ve explored API integrations, wallet connections
        (MetaMask, WalletConnect), and NFT minting mechanics. My focus is on building user-friendly,
        secure, and scalable Web3 products that bridge real-world use cases with blockchain
        technology.
      </p> <br />
      <p>
        Moving forward, I aim to contribute to innovative blockchain projects, strengthen my
        expertise in full-stack Web3 development, and continue building solutions that empower
        decentralized ecosystems.
      </p>

      </div>
      
    </section>
  );
}

export default About;
