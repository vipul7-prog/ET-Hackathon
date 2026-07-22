from fastapi import APIRouter
from typing import List, Dict, Any
from app.domains.recommendations.recommendation_service import recommendation_service, RecommendationActionResponse
from pydantic import BaseModel

router = APIRouter()

class ExecutionRequest(BaseModel):
    recommendation_id: str

@router.get("/")
def get_recommendations() -> List[Dict[str, Any]]:
    """
    Retrieve AI-generated procurement and routing recommendations.
    """
    return recommendation_service.get_recommendations()

@router.post("/execute", response_model=RecommendationActionResponse)
def execute_recommendation(request: ExecutionRequest):
    """
    Approve and execute a specific recommendation.
    """
    return recommendation_service.execute_recommendation(request.recommendation_id)
