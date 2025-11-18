from web3 import Web3
class ProposalManager:
    def __init__(self, w3, governor_abi, governor_addr):
        self.contract = w3.eth.contract(address=governor_addr, abi=governor_abi)
    def propose(self, targets, values, calldatas, description, account):
        return self.contract.functions.propose(targets, values, calldatas, description).transact({"from": account})
    def get_state(self, proposal_id):
        states = ["Pending","Active","Canceled","Defeated","Succeeded","Queued","Expired","Executed"]
        return states[self.contract.functions.state(proposal_id).call()]
