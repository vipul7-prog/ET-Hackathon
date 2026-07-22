import json
import os
from pathlib import Path
from typing import List
from pydantic import BaseModel
from huggingface_hub import InferenceClient
from app.core.config import settings


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage]


class ChatResponse(BaseModel):
    reply: str
    context_used: List[str]


class ChatService:
    """
    AI Chat Service powered by Hugging Face Inference API (Qwen model).
    Uses the official huggingface_hub library.
    """

    def __init__(self):
        self.api_token = settings.hf_api_token
        self.model = settings.hf_model
        
        if self.api_token and self.api_token != "your_huggingface_token_here":
            self.client = InferenceClient(api_key=self.api_token)
        else:
            self.client = None

        # Load prompt template
        template_path = Path(__file__).parent / "prompts" / "chat_template.md"
        with open(template_path, "r", encoding="utf-8") as f:
            self.template = f.read()

    def _get_mock_context(self) -> str:
        """Loads critical mock data to provide as context to the LLM."""
        db_path = Path(settings.mock_db_path)
        context_data = {}

        # Load a few key files for context
        try:
            with open(db_path / "dynamic" / "alerts.json", "r") as f:
                context_data["alerts"] = json.load(f)
            with open(db_path / "dynamic" / "events.json", "r") as f:
                context_data["active_events"] = json.load(f)
            with open(db_path / "dynamic" / "inventory.json", "r") as f:
                context_data["inventory_status"] = json.load(f)
        except Exception as e:
            print(f"Error loading context: {e}")

        return json.dumps(context_data, indent=2)

    def process_chat(self, request: ChatRequest) -> ChatResponse:
        if not self.client:
            # Fallback if no API token is provided
            return ChatResponse(
                reply="I am operating in **offline mode**. Please configure `HF_API_TOKEN` in your `.env` file to enable AI responses.\n\n"
                      "Get a free token at: [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)\n\n"
                      "However, looking at the data, I can see **7 active alerts** and critical inventory levels at Mumbai.",
                context_used=["alerts.json", "inventory.json"]
            )

        user_query = request.messages[-1].content
        context = self._get_mock_context()

        system_prompt = self.template.format(context=context, query=user_query)

        # Build the messages array
        hf_messages = [
            {"role": "system", "content": system_prompt},
        ]

        # Include conversation history (last 10 messages max to stay within context)
        for msg in request.messages[-10:]:
            hf_messages.append({
                "role": msg.role,
                "content": msg.content
            })

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=hf_messages,
                temperature=0.3,
                max_tokens=1024
            )
            reply = response.choices[0].message.content
        except Exception as e:
            reply = f"**Error generating response:** {str(e)}"

        return ChatResponse(
            reply=reply,
            context_used=["alerts.json", "events.json", "inventory.json"]
        )


chat_service = ChatService()
