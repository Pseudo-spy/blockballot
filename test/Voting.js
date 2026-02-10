const { expect } = require("chai");

describe("Voting Contract", function () {
  let Voting, voting;

  beforeEach(async function () {
    Voting = await ethers.getContractFactory("Voting");
    voting = await Voting.deploy();
  });

  it("Should add candidates", async function () {
    await voting.addCandidate("Alice");
    const candidate = await voting.getCandidate(1);
    expect(candidate[0]).to.equal("Alice");
  });

  it("Should allow voting", async function () {
    await voting.addCandidate("Bob");
    await voting.vote(1);
    const candidate = await voting.getCandidate(1);
    expect(candidate[1]).to.equal(1);
  });
});
