from fastapi import APIRouter
from typing import List, Dict, Any
from app.domains.scenarios.scenario_service import scenario_service, ScenarioResult
from pydantic import BaseModel

router = APIRouter()

class SimulationRequest(BaseModel):
    template_id: str

@router.get("/templates")
def get_templates() -> List[Dict[str, Any]]:
    """
    Retrieve available what-if scenario templates.
    """
    return scenario_service.get_templates()

@router.post("/run", response_model=ScenarioResult)
def run_simulation(request: SimulationRequest):
    """
    Run a simulation based on a specific template.
    """
    return scenario_service.run_simulation(request.template_id)
