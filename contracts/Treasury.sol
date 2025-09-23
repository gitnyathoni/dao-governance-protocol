// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract Treasury {
    address public governor;
    modifier onlyGovernor { require(msg.sender == governor, "Not governor"); _; }
    constructor(address _gov) { governor = _gov; }
    receive() external payable {}
    function execute(address to, uint256 value, bytes calldata data) external onlyGovernor {
        (bool ok,) = to.call{value: value}(data);
        require(ok, "Failed");
    }
    function balance() external view returns (uint256) { return address(this).balance; }
}
