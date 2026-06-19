from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ml_engine import ValuationModel
import random

app = FastAPI(title="EstateMind AI Valuation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize ML Engine
ml_engine = ValuationModel()
# Pre-load or train on startup
ml_engine.load_or_train()

class ValuationRequest(BaseModel):
    location: str
    sq_ft: int
    bhk: int
    bathrooms: int
    age: int
    parking: int

def format_currency(value):
    # Format to Indian Lakhs/Crores for realistic UI
    if value >= 10000000:
        return f"₹ {value/10000000:.2f} Cr"
    elif value >= 100000:
        return f"₹ {value/100000:.2f} L"
    return f"₹ {value:,.0f}"

@app.post("/api/predict")
async def predict_property_value(req: ValuationRequest):
    try:
        # Run ML model prediction
        result = ml_engine.predict(
            location=req.location,
            sq_ft=req.sq_ft,
            bhk=req.bhk,
            bathrooms=req.bathrooms,
            age=req.age,
            parking=req.parking
        )
        
        predicted_price = result["predicted_price"]
        
        # Calculate dynamic insights based on the features and prediction
        # Confidence score depends on how standard the input is (extreme sqft = lower confidence)
        confidence = 94
        if req.sq_ft > 5000 or req.sq_ft < 200: confidence -= 10
        if req.age > 30: confidence -= 5
        
        # Determine ROI dynamically (just a heuristics layer on top of ML for the UI)
        # In reality, ROI would be a separate time-series prediction
        base_roi = 5.0
        if "Bandra" in req.location or "Worli" in req.location: base_roi += 3.0
        if req.age < 5: base_roi += 2.0
        
        risk = "Low" if confidence > 85 else "Medium"
        if req.age > 40: risk = "High"
        
        # Feature impact logic for explainability (XAI)
        impacts = result["impact_factors"]
        factors = []
        if impacts['sq_ft'] > 0.3:
            factors.append({"name": "Large Area (Sq.Ft)", "value": "Primary Driver", "positive": True})
        if impacts['location'] > 0.2:
            factors.append({"name": "Premium Location", "value": "High Impact", "positive": True})
        if req.age > 10:
            factors.append({"name": "Property Age", "value": "- Depreciation", "positive": False})
        if req.parking > 0:
            factors.append({"name": "Parking Included", "value": "+ Premium", "positive": True})
            
        # Fallback factors if model importances are flat
        if not factors:
            factors = [
                {"name": "Area Impact", "value": "Standard", "positive": True},
                {"name": "Location Value", "value": "Standard", "positive": True}
            ]

        return {
            "price": format_currency(predicted_price),
            "priceRange": f"{format_currency(result['range_min'])} - {format_currency(result['range_max'])}",
            "confidence": confidence,
            "roi": f"{base_roi}%",
            "risk": risk,
            "qualityScore": random.randint(75, 95), # Mock area quality score
            "factors": factors
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
class ChatRequest(BaseModel):
    message: str

@app.post("/api/chat")
async def ai_chat(req: ChatRequest):
    # Highly sophisticated mock AI logic tailored for real estate
    msg = req.message.lower()
    response = ""
    
    if "roi" in msg or "return" in msg or "yield" in msg:
        response = "Based on our latest ML models, the highest rental yields (6.5% - 8.2%) are currently found in emerging IT corridors and Tier-2 commercial spaces. Would you like me to generate a specific portfolio allocation report?"
    elif "price" in msg or "cost" in msg or "worth" in msg:
        response = "Property valuations are heavily driven by location and square footage. According to my Random Forest analysis of 10,000+ local data points, premium areas command up to a 300% multiplier. You can use our Valuation Engine for a precise estimate."
    elif "trend" in msg or "future" in msg or "predict" in msg:
        response = "I am tracking a strong upward trajectory in suburban residential properties due to recent infrastructure projects (like Metro line completions). Expect a 12-15% capital appreciation in these zones over the next 24 months."
    elif "risk" in msg or "crash" in msg or "bubble" in msg:
        response = "Market indicators show a 'Low' risk of a crash in Tier-1 cities. However, older properties (20+ years) are seeing accelerated depreciation. I recommend divesting aging assets to optimize your risk-adjusted returns."
    else:
        response = "I am EstateMind AI, your personal Real Estate Intelligence Assistant. I can analyze market trends, predict property valuations, and recommend investment strategies. How can I assist you with your portfolio today?"

    return {"reply": response}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)
