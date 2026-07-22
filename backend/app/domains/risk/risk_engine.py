from pydantic import BaseModel
from typing import List, Dict, Any
from app.data.data_loader import data_loader

class RiskData(BaseModel):
    history: List[Dict[str, Any]]
    active_events: List[Dict[str, Any]]
    regional_breakdown: Dict[str, int]

class RiskEngine:
    def get_risk_assessment(self) -> RiskData:
        events = data_loader.get_events()
        active_events = [e for e in events if e.get("status") == "active"]
        
        # Calculate regional breakdown from active events
        regional_breakdown = {}
        for event in active_events:
            region = event.get("region", "Global")
            regional_breakdown[region] = regional_breakdown.get(region, 0) + event.get("severity_score", 10)

        return RiskData(
            history=data_loader.get_risk_history(),
            active_events=active_events,
            regional_breakdown=regional_breakdown
        )

risk_engine = RiskEngine()
