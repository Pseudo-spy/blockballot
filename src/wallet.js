import { ethers } from "ethers";

export async function connectMetaMask() {
  if (!window.ethereum) {
    alert("MetaMask not detected. Please install MetaMask.");
    return null;
  }

  // Request account access
  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return {
    account: accounts[0],
    provider,
    signer,
  };
}
