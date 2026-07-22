from fastapi import APIRouter
from app.domains.reports.report_service import report_service, ReportRequest, ReportResponse

router = APIRouter()

@router.post("/generate", response_model=ReportResponse)
def generate_report(request: ReportRequest):
    """
    Generate an executive summary report based on current system state.
    """
    return report_service.generate_report(request)
