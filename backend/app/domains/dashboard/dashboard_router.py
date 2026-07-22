from fastapi import APIRouter
from app.domains.dashboard.dashboard_service import dashboard_service, KPIData

router = APIRouter()

@router.get("/kpis", response_model=KPIData)
def get_dashboard_kpis():
    """
    Retrieve top-level Key Performance Indicators for the control center dashboard.
    """
    return dashboard_service.get_kpis()
