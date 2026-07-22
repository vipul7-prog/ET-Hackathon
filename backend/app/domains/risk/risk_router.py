from fastapi import APIRouter
from app.domains.risk.risk_engine import risk_engine, RiskData

router = APIRouter()

@router.get("/", response_model=RiskData)
def get_risk_assessment():
    """
    Retrieve risk history and regional breakdown.
    """
    return risk_engine.get_risk_assessment()
