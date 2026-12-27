from fastapi.testclient import TestClient

from backend.api import create_app

ORIGIN = "http://127.0.0.1:8000"


def test_health_is_public_and_test_action_is_absent() -> None:
    with TestClient(create_app(), base_url=ORIGIN) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok"}
        assert client.post("/test-action").status_code == 404
        assert client.get("/health", headers={"Host": "example.org"}).status_code == 400


def test_action_requires_local_session() -> None:
    app = create_app()
    calls: list[str] = []

    @app.post("/test-action")
    async def action() -> dict[str, bool]:
        calls.append("executed")
        return {"accepted": True}

    local = {"Origin": ORIGIN}
    auth = {"Authorization": f"Bearer {app.state.session_token}"}
    stale = {"Authorization": f"Bearer {create_app().state.session_token}"}

    with TestClient(app, base_url=ORIGIN) as client:
        path = "/test-action"
        assert client.post(path).status_code == 401
        denied = client.post(path, headers=local)
        assert denied.status_code == 401
        assert denied.headers["www-authenticate"] == "Bearer"
        assert client.post(path, headers=local | stale).status_code == 401
        assert client.post(path, headers=auth).status_code == 403
        foreign = {"Origin": "http://127.0.0.1:5173"}
        assert client.post(path, headers=foreign | auth).status_code == 403
        assert calls == []

        assert client.post(path, headers=local | auth).status_code == 200
        assert calls == ["executed"]