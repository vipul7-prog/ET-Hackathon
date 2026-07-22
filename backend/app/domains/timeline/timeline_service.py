from typing import List, Dict, Any
from app.data.data_loader import data_loader

class TimelineService:
    def get_timeline(self) -> List[Dict[str, Any]]:
        return data_loader.get_timeline()

timeline_service = TimelineService()
