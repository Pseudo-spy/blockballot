import { ethers } from "ethers";

export const contractAddress = "PASTE_DEPLOYED_CONTRACT_ADDRESS";

export const contractABI = [
  "function candidatesCount() view returns (uint)",
  "function getCandidate(uint) view returns (string, uint)",
  "function vote(uint)",
];
