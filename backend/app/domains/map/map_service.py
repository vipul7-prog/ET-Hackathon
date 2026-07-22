from pydantic import BaseModel
from typing import List, Dict, Any
from app.data.data_loader import data_loader

class MapData(BaseModel):
    ships: List[Dict[str, Any]]
    routes: List[Dict[str, Any]]
    ports: List[Dict[str, Any]]
    weather_alerts: List[Dict[str, Any]]
    conflicts: List[Dict[str, Any]]

class MapService:
    def get_map_data(self) -> MapData:
        return MapData(
            ships=data_loader.get_ships(),
            routes=data_loader.get_routes(),
            ports=data_loader.get_ports(),
            weather_alerts=data_loader.get_weather_alerts(),
            conflicts=data_loader.get_conflicts()
        )

map_service = MapService()
