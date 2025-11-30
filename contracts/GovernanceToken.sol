// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
contract GovernanceToken is ERC20Votes {
    constructor() ERC20("DAO Token","DAOT") EIP712("DAO Token","1") {
        _mint(msg.sender, 1_000_000 * 1e18);
    }
}
add delegation voting
