from typing import Dict, Any
from app.data.data_loader import data_loader

class AnalyticsService:
    def get_analytics(self) -> Dict[str, Any]:
        """
        Returns full analytics dashboard data: supply/demand, capacity, supplier reliability.
        """
        return data_loader.get_analytics()

analytics_service = AnalyticsService()
