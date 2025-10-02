from typing import List
import httpx
import time
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel


router = APIRouter()


COINGECKO_MARKETS_URL = (
    "https://api.coingecko.com/api/v3/coins/markets"
    "?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
)


class Coin(BaseModel):
    id: str
    symbol: str
    name: str
    image: str
    current_price: float
    price_change_percentage_24h: float | None = None
    market_cap: float | None = None


class PricesResponse(BaseModel):
    coins: List[Coin]


# Fallback mock data for when API is rate limited
MOCK_COINS = [
    {
        "id": "bitcoin",
        "symbol": "BTC",
        "name": "Bitcoin",
        "image": "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
        "current_price": 65000.0,
        "price_change_percentage_24h": 2.5,
        "market_cap": 1200000000000
    },
    {
        "id": "ethereum",
        "symbol": "ETH", 
        "name": "Ethereum",
        "image": "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
        "current_price": 3500.0,
        "price_change_percentage_24h": -1.2,
        "market_cap": 420000000000
    },
    {
        "id": "binancecoin",
        "symbol": "BNB",
        "name": "BNB",
        "image": "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
        "current_price": 580.0,
        "price_change_percentage_24h": 0.8,
        "market_cap": 85000000000
    }
]

# Simple rate limiting - track last request time
_last_request_time = 0
_min_request_interval = 2  # Minimum 2 seconds between requests

@router.get("/", response_model=PricesResponse)
async def get_prices() -> PricesResponse:
    global _last_request_time
    
    # Simple rate limiting
    current_time = time.time()
    if current_time - _last_request_time < _min_request_interval:
        # Return mock data if requesting too frequently
        coins: List[Coin] = [
            Coin(
                id=item["id"],
                symbol=item["symbol"].upper(),
                name=item["name"],
                image=item["image"],
                current_price=item["current_price"],
                price_change_percentage_24h=item["price_change_percentage_24h"],
                market_cap=item["market_cap"],
            )
            for item in MOCK_COINS
        ]
        return PricesResponse(coins=coins)
    
    _last_request_time = current_time
    
    try:
        async with httpx.AsyncClient(
            timeout=10,
            verify=False,  # Disable SSL verification for corporate networks
            headers={
                "Accept": "application/json",
                "User-Agent": "crypto-dashboard/0.1 (https://example.local)",
            }
        ) as client:
            resp = await client.get(COINGECKO_MARKETS_URL)
            
            # Handle rate limiting gracefully
            if resp.status_code == 429:
                # Return mock data when rate limited
                coins: List[Coin] = [
                    Coin(
                        id=item["id"],
                        symbol=item["symbol"].upper(),
                        name=item["name"],
                        image=item["image"],
                        current_price=item["current_price"],
                        price_change_percentage_24h=item["price_change_percentage_24h"],
                        market_cap=item["market_cap"],
                    )
                    for item in MOCK_COINS
                ]
                return PricesResponse(coins=coins)
            
            resp.raise_for_status()
            data = resp.json()
            coins: List[Coin] = [
                Coin(
                    id=item.get("id", ""),
                    symbol=item.get("symbol", "").upper(),
                    name=item.get("name", ""),
                    image=item.get("image", ""),
                    current_price=float(item.get("current_price", 0) or 0),
                    price_change_percentage_24h=(
                        float(item.get("price_change_percentage_24h"))
                        if item.get("price_change_percentage_24h") is not None
                        else None
                    ),
                    market_cap=(
                        float(item.get("market_cap")) if item.get("market_cap") is not None else None
                    ),
                )
                for item in data
            ]
            return PricesResponse(coins=coins)
    except httpx.HTTPError as exc:
        # Return mock data on any HTTP error
        coins: List[Coin] = [
            Coin(
                id=item["id"],
                symbol=item["symbol"].upper(),
                name=item["name"],
                image=item["image"],
                current_price=item["current_price"],
                price_change_percentage_24h=item["price_change_percentage_24h"],
                market_cap=item["market_cap"],
            )
            for item in MOCK_COINS
        ]
        return PricesResponse(coins=coins)


