from fastapi import APIRouter
from typing import Dict, Any
from app.domains.analytics.analytics_service import analytics_service

router = APIRouter()

@router.get("/")
def get_analytics() -> Dict[str, Any]:
    """
    Retrieve complex analytics data (supply/demand curves, capacity, supplier reliability).
    """
    return analytics_service.get_analytics()
