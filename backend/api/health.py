from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health() -> dict[str, str]:
    """Report API liveness only. Worker readiness is a separate signal."""
    return {"status": "ok"}