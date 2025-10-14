const { ethers } = require("hardhat");
async function main() {
  const Token = await ethers.getContractFactory("GovernanceToken");
  const token = await Token.deploy();
  await token.deployed();
  const Timelock = await ethers.getContractFactory("TimelockController");
  const timelock = await Timelock.deploy(172800, [], [], ethers.constants.AddressZero);
  await timelock.deployed();
  const Gov = await ethers.getContractFactory("DAOGovernor");
  const gov = await Gov.deploy(token.address, timelock.address);
  await gov.deployed();
  const Treasury = await ethers.getContractFactory("Treasury");
  const treasury = await Treasury.deploy(timelock.address);
  await treasury.deployed();
  console.log({token: token.address, governance: gov.address, treasury: treasury.address});
}
main();
