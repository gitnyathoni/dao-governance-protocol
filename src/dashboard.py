import requests
class GovernanceDashboard:
    def __init__(self, subgraph_url): self.url = subgraph_url
    def active_proposals(self):
        q = '{ proposals(where:{state:"Active"}) { id description votes { support voter } } }'
        return requests.post(self.url, json={"query": q}).json()["data"]["proposals"]
