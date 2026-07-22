from fastapi import APIRouter
from typing import List, Dict, Any
from app.domains.notifications.notification_service import notification_service

router = APIRouter()

@router.get("/")
def get_alerts() -> List[Dict[str, Any]]:
    """
    Retrieve active system alerts.
    """
    return notification_service.get_alerts()
