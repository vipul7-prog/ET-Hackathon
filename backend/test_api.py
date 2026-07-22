import requests
import json
import time
import subprocess
import sys
import os

BASE_URL = "http://127.0.0.1:8000"

endpoints = {
    "dashboard_kpis": ("/api/v1/dashboard/kpis", "GET", None),
    "map_data": ("/api/v1/map/", "GET", None),
    "analytics": ("/api/v1/analytics/", "GET", None),
    "risk": ("/api/v1/risk/", "GET", None),
    "notifications": ("/api/v1/notifications/", "GET", None),
    "timeline": ("/api/v1/timeline/", "GET", None),
    "recommendations": ("/api/v1/recommendations/", "GET", None),
    "scenarios": ("/api/v1/scenarios/", "GET", None),
    "reports": ("/api/v1/reports/", "GET", None),
    "chat": ("/api/v1/chat/", "POST", {"messages": [{"role": "user", "content": "hello"}]})
}

def run_tests():
    all_passed = True
    print("Running API tests...")
    for name, (path, method, payload) in endpoints.items():
        url = BASE_URL + path
        try:
            if method == "GET":
                response = requests.get(url, timeout=5)
            elif method == "POST":
                response = requests.post(url, json=payload, timeout=60)
            
            if response.status_code == 200:
                print(f"PASS: {name} ({method} {path})")
                if name == "chat":
                    print(f"  Chat Output: {response.text}")
            else:
                print(f"FAIL: {name} ({method} {path}) - Status: {response.status_code}")
                print(f"  Response: {response.text}")
                all_passed = False
        except Exception as e:
            print(f"FAIL: {name} ({method} {path}) - Exception: {e}")
            all_passed = False
    
    if all_passed:
        print("\nALL TESTS PASSED!")
        sys.exit(0)
    else:
        print("\nSOME TESTS FAILED.")
        sys.exit(1)

if __name__ == "__main__":
    run_tests()
