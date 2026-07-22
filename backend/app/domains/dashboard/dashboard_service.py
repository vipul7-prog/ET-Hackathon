from pydantic import BaseModel
from app.data.data_loader import data_loader

class KPIData(BaseModel):
    global_risk_score: int
    active_disruptions: int
    supply_capacity_pct: float
    average_price_usd: float

class DashboardService:
    def get_kpis(self) -> KPIData:
        events = data_loader.get_events()
        active_disruptions = len([e for e in events if e.get("status") == "active"])
        
        # In a real scenario, this would be computed dynamically.
        # For the hackathon, we derive a base score from the latest risk history or hardcode a baseline.
        risk_history = data_loader.get_risk_history()
        latest_risk = risk_history[-1]["overall"] if risk_history else 72
        
        oil_prices = data_loader.get_oil_prices()
        current_price = oil_prices.get("current_price", 84.72) if isinstance(oil_prices, dict) else 84.72
        
        return KPIData(
            global_risk_score=latest_risk,
            active_disruptions=active_disruptions,
            supply_capacity_pct=82.5,
            average_price_usd=current_price
        )

dashboard_service = DashboardService()
