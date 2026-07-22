from typing import List, Dict, Any
from app.data.data_loader import data_loader
from pydantic import BaseModel

class ScenarioResult(BaseModel):
    success: bool
    message: str
    impact: Dict[str, Any]

class ScenarioService:
    def get_templates(self) -> List[Dict[str, Any]]:
        return data_loader.get_simulation_templates()

    def run_simulation(self, template_id: str) -> ScenarioResult:
        """
        In a real application, this would clone the state, mutate it using the AI Orchestrator 
        or rules engine, and return the projected impact. 
        For the hackathon, we simulate this by returning a hardcoded projection based on the template.
        """
        templates = self.get_templates()
        template = next((t for t in templates if t["id"] == template_id), None)
        
        if not template:
            return ScenarioResult(
                success=False,
                message=f"Template {template_id} not found.",
                impact={}
            )
            
        # Mocking an impact analysis
        mock_impact = {
            "estimated_price_increase_usd": 4.50,
            "delayed_shipments": 12,
            "affected_regions": ["East Asia", "Middle East"],
            "recommended_actions": ["Reroute Pacific Fleet", "Increase Spot Buying"]
        }
        
        return ScenarioResult(
            success=True,
            message=f"Simulation complete for: {template['name']}",
            impact=mock_impact
        )

scenario_service = ScenarioService()
