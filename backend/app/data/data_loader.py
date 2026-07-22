import json
from pathlib import Path
from app.core.config import settings

class DataLoader:
    def __init__(self):
        self.mock_db_path = Path(settings.mock_db_path)

    def load_json(self, category: str, filename: str):
        file_path = self.mock_db_path / category / f"{filename}.json"
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except FileNotFoundError:
            return []
        except Exception as e:
            print(f"Error loading {file_path}: {e}")
            return []

    # Static Data
    def get_countries(self): return self.load_json("static", "countries")
    def get_ports(self): return self.load_json("static", "ports")
    def get_suppliers(self): return self.load_json("static", "suppliers")
    def get_simulation_templates(self): return self.load_json("static", "simulation_templates")

    # Dynamic Data
    def get_events(self): return self.load_json("dynamic", "events")
    def get_ships(self): return self.load_json("dynamic", "ships")
    def get_routes(self): return self.load_json("dynamic", "routes")
    def get_inventory(self): return self.load_json("dynamic", "inventory")
    def get_oil_prices(self): return self.load_json("dynamic", "oil_prices")
    
    # Derived/System Data
    def get_alerts(self): return self.load_json("dynamic", "alerts")
    def get_timeline(self): return self.load_json("dynamic", "timeline")
    def get_risk_history(self): return self.load_json("dynamic", "risk_history")
    def get_recommendations(self): return self.load_json("dynamic", "recommendations")
    def get_conflicts(self): return self.load_json("dynamic", "conflicts")
    def get_weather_alerts(self): return self.load_json("dynamic", "weather_alerts")
    def get_analytics(self): return self.load_json("dynamic", "analytics")

data_loader = DataLoader()
