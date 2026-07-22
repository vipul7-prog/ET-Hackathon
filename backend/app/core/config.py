"""
Core application settings loaded from environment variables.
"""

from pydantic_settings import BaseSettings
from pathlib import Path


class Settings(BaseSettings):
    """Application configuration loaded from .env file."""

    # Hugging Face Configuration
    hf_api_token: str = ""
    hf_model: str = "Qwen/Qwen2.5-72B-Instruct"

    # Legacy Gemini (kept for backward compat, no longer used)
    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"

    mock_db_path: str = str(Path(__file__).resolve().parent.parent.parent.parent / "mock_db")
    cors_origins: str = "http://localhost:5173,http://localhost:3000"
    app_env: str = "development"

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",")]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
