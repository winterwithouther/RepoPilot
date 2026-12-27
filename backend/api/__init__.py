from secrets import compare_digest, token_urlsafe

from fastapi import Depends, FastAPI, HTTPException, Request

from .health import health, router

LOCAL_HOST = "127.0.0.1:8000"
LOCAL_ORIGIN = f"http://{LOCAL_HOST}"


async def require_session(request: Request) -> None:
    headers = request.headers
    if headers.getlist("host") != [LOCAL_HOST]:
        raise HTTPException(400, "Invalid host")

    origins = headers.getlist("origin")
    if origins and origins != [LOCAL_ORIGIN]:
        raise HTTPException(403, "Invalid origin")

    # Only the registered health handler is public.
    if request.scope["endpoint"] is health:
        return

    values = headers.getlist("authorization")
    expected = f"Bearer {request.app.state.session_token}"
    if (
        len(values) != 1
        or not values[0].isascii()
        or not compare_digest(values[0], expected)
    ):
        raise HTTPException(
            401, "Session required", headers={"WWW-Authenticate": "Bearer"}
        )

    if request.method not in {"GET", "HEAD", "OPTIONS"} and not origins:
        raise HTTPException(403, "Origin required")


def create_app() -> FastAPI:
    app = FastAPI(
        openapi_url=None,
        redirect_slashes=False,
        dependencies=[Depends(require_session)],
    )
    app.state.session_token = token_urlsafe(32)
    app.include_router(router)
    return app