from fastapi import APIRouter, HTTPException
from app.models.request_models import GenerationRequest
from app.workflows.agent_pipeline import run_pipeline

router = APIRouter()

@router.post("/generate")
async def generate_content(request: GenerationRequest):
    try:
        result = await run_pipeline(request.idea)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
