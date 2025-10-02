Backend (FastAPI)
=================

Quickstart
----------

1) Create and fill `.env` from `.env.example`.

2) Install deps and run:

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

Endpoints
---------

- `GET /health` – health check
- `POST /auth/login` – returns JWT
- `GET /profile` – requires `Authorization: Bearer <token>`
- `GET /prices/` – top 10 coins from CoinGecko

Env Vars
--------

- `JWT_SECRET_KEY` – required
- `ACCESS_TOKEN_EXPIRE_MINUTES` – default 60
- `FRONTEND_ORIGIN` – default `http://localhost:3000`

