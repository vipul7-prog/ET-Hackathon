from typing import List, Dict, Any
from app.data.data_loader import data_loader

class NotificationService:
    def get_alerts(self) -> List[Dict[str, Any]]:
        return data_loader.get_alerts()

notification_service = NotificationService()
