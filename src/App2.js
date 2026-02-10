import { useState } from "react";
import { ethers } from "ethers";
import { connectMetaMask } from "./wallet";
import { contractABI, contractAddress } from "./contract";
import "./App.css";

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  async function connectWallet() {
    const data = await connectMetaMask();
    if (!data) return;

    setAccount(data.account);

    const votingContract = new ethers.Contract(
      contractAddress,
      contractABI,
      data.signer
    );

    setContract(votingContract);
  }

  async function vote(candidateId) {
    if (!contract) return;
    const tx = await contract.vote(candidateId);
    await tx.wait();
    alert("Vote cast successfully!");
  }

  return (
    <div className="container">
      <h1>🗳️ BlockBallot</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <p>Connected: {account}</p>
      )}

      {account && (
        <div>
          <button onClick={() => vote(1)}>Vote Candidate 1</button>
          <button onClick={() => vote(2)}>Vote Candidate 2</button>
        </div>
      )}
    </div>
  );
}

export default App;
