from fastapi import APIRouter
from typing import List, Dict, Any
from app.domains.timeline.timeline_service import timeline_service

router = APIRouter()

@router.get("/")
def get_timeline() -> List[Dict[str, Any]]:
    """
    Retrieve chronological timeline of system events.
    """
    return timeline_service.get_timeline()
