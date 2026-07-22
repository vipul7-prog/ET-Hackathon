<<<<<<< HEAD
# AI-Powered Energy Supply Chain Control Center

Enterprise-grade hackathon prototype for monitoring global geopolitical events, shipping routes, supplier risks, and AI-powered disruption prediction.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, TypeScript, TailwindCSS, shadcn/ui |
| Backend | FastAPI, Python 3.11+ |
| AI | Google Gemini API |
| Storage | JSON flat files (mock_db/) |

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your HuggingFaceAPI Key to .env
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`, Backend on `http://localhost:8000`.

API docs available at `http://localhost:8000/docs`.

## Project Structure

```
root/
├── frontend/          # React/Vite frontend
├── backend/           # FastAPI backend
└── mock_db/           # Shared JSON mock database
    ├── static/        # Rarely-changing reference data
    └── dynamic/       # Simulation-mutable data
```
=======
# ET-Hackathon
AI-Powered Energy Supply Chain Control Center (ESCCC) is an enterprise-style decision intelligence platform that monitors global supply chain risks, visualizes operations through an interactive dashboard and world map, provides predictive analytics, scenario simulation, AI-driven recommendations, and real-time alerts to support proactive decision.
>>>>>>> c4b79999071424b5ca98d0753c8cf04c04795b20
