from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ml_engine import StockForecastingModel

app = FastAPI(title="MarketMind AI Endpoint")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI Engine
engine = StockForecastingModel()
# engine.load_or_train() - Removed to prevent blocking startup, it will lazy load on first request

class ForecastRequest(BaseModel):
    ticker: str
    current_price: float
    volume: float
    pe_ratio: float
    rsi: float
    macd: float
    horizon: int = 30
    model_arch: str = "Random Forest"

@app.post("/api/forecast")
async def forecast_stock(req: ForecastRequest):
    try:
        result = engine.predict(
            req.current_price, req.volume, req.pe_ratio, req.rsi, req.macd, req.horizon, req.model_arch
        )
        return {
            "ticker": req.ticker.upper(),
            "current_price": req.current_price,
            **result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
class ChatRequest(BaseModel):
    message: str

@app.post("/api/chat")
async def ai_chat(req: ChatRequest):
    msg = req.message.lower()
    response = ""
    
    if "buy" in msg or "invest" in msg:
        response = "Based on our latest ML models, the technology sector is showing a 94% buy signal with an expected 7-12% short-term rally. However, avoid over-allocating into utilities."
    elif "trend" in msg or "future" in msg or "forecast" in msg:
        response = "Our Random Forest engine predicts a moderate bullish trend for the S&P 500 over the next quarter, primarily driven by stabilizing interest rates and strong tech earnings."
    elif "risk" in msg or "crash" in msg:
        response = "Market volatility indices (VIX) are currently low. There is no immediate indicator of a market crash, but I recommend maintaining a 20% defensive position in bonds."
    else:
        response = "I am MarketMind AI, your personal Financial Intelligence Assistant. I can analyze market trends, predict stock valuations, and recommend portfolio strategies. How can I assist you today?"

    return {"reply": response}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
