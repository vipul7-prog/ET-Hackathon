from fastapi import APIRouter
from app.domains.map.map_service import map_service, MapData

router = APIRouter()

@router.get("/", response_model=MapData)
def get_map_layers():
    """
    Retrieve all layers required to render the global supply chain map.
    """
    return map_service.get_map_data()
