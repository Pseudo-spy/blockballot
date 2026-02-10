import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { contractABI, contractAddress } from "./contract";
import "./App.css";

function App() {
  const [account, setAccount] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [contract, setContract] = useState(null);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount(accounts[0]);
  }

  async function loadContract() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const votingContract = new ethers.Contract(
      contractAddress,
      contractABI,
      signer
    );
    setContract(votingContract);

    const count = await votingContract.candidatesCount();
    let list = [];
    for (let i = 1; i <= count; i++) {
      const c = await votingContract.getCandidate(i);
      list.push({ id: i, name: c[0], votes: c[1].toString() });
    }
    setCandidates(list);
  }

  async function vote(id) {
    if (!contract) return;
    const tx = await contract.vote(id);
    await tx.wait();
    alert("Vote cast successfully!");
    loadContract();
  }

  useEffect(() => {
    if (window.ethereum) loadContract();
  }, []);

  return (
    <div className="container">
      <h1>🗳️ BlockBallot</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <p>Connected: {account}</p>
      )}

      <div className="cards">
        {candidates.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.name}</h3>
            <p>Votes: {c.votes}</p>
            <button onClick={() => vote(c.id)}>Vote</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

