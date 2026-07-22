from typing import List, Dict, Any
from app.data.data_loader import data_loader
from pydantic import BaseModel

class RecommendationActionResponse(BaseModel):
    success: bool
    message: str

class RecommendationService:
    def get_recommendations(self) -> List[Dict[str, Any]]:
        # In a real app, the AI Orchestrator would generate these dynamically.
        # For the hackathon, we fetch the pre-generated mock ones.
        return data_loader.get_recommendations()

    def execute_recommendation(self, recommendation_id: str) -> RecommendationActionResponse:
        # Mocking the execution of an AI recommendation
        recs = self.get_recommendations()
        rec = next((r for r in recs if r["id"] == recommendation_id), None)
        
        if not rec:
            return RecommendationActionResponse(success=False, message="Recommendation not found.")
            
        return RecommendationActionResponse(
            success=True, 
            message=f"Successfully executed action: {rec['title']}"
        )

recommendation_service = RecommendationService()
