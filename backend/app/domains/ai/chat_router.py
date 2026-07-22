from fastapi import APIRouter
from app.domains.ai.chat_service import ChatRequest, ChatResponse, chat_service

router = APIRouter()

@router.post("/", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    """
    Process a chat message using the AI Orchestrator and Gemini API.
    """
    return chat_service.process_chat(request)
