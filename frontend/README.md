# RepoPilot status screen

This screen checks the local FastAPI service. It does not report worker, model or database readiness.

## Run locally

Use Node.js 26 LTS and npm. From the repository root, run the following commands.

```sh
cd frontend
npm ci
npm run dev
```

Open the loopback URL printed by Vite (normally `http://127.0.0.1:5173`). The screen works with FastAPI stopped. Expect **Unavailable** and a proxy error in the Vite terminal while the service is down.

To try a live check, start FastAPI in another terminal from the repository root. Use a Python environment with the project dependencies and Uvicorn installed. Uvicorn is optional for this demo and is not included in the Python lockfile.

```sh
python -m uvicorn backend.api:create_app --factory --host 127.0.0.1 --port 8000
```

The dev server forwards only `GET /health` to that address with the expected Host header. A production deployment should serve the UI and API on the same origin.

## What to expect

- **Checking** while the request is in flight.
- **Online** for HTTP 200 with `{"status":"ok"}`.
- **Unavailable** for a five-second timeout, a network failure, any other status or an unexpected response.

Use **Refresh** to check immediately. Automatic checks run every 30 seconds while the tab is active. The last five results stay in memory until reload.

![Desktop showing automatic recovery after an outage](docs/status.png)

[Phone layout during the outage](docs/unavailable-mobile.png)

## Check the frontend

After `npm ci`, run `npm run check` in this directory. It runs ESLint, TypeScript, Vitest and a Vite production build. The tests stub the health request. No API server, database, network service or model is needed.
