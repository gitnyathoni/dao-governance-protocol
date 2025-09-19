const { expect } = require("chai");
const { ethers } = require("hardhat");
describe("GovernanceToken", () => {
  it("mints 1M tokens to deployer", async () => {
    const [owner] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("GovernanceToken");
    const token = await Token.deploy();
    expect(await token.balanceOf(owner.address)).to.equal(ethers.utils.parseEther("1000000"));
  });
});
