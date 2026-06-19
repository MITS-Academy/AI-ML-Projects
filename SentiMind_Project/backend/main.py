from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import time

app = FastAPI(title="SentiMind AI Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "operational", "engine": "NLP Sentiment Analysis V2"}

@app.post("/api/sentiment/analyze")
async def analyze_text(text: str):
    start_time = time.time()
    await asyncio.sleep(1.5) # Simulate NLP inference latency

    # Very basic rule-based mock for demonstration purposes
    lower_text = text.lower()
    
    if "love" in lower_text or "great" in lower_text or "amazing" in lower_text:
        return {
            "sentiment": "Positive",
            "score": 96.5,
            "emotions": [
                {"name": "Satisfaction", "value": 85},
                {"name": "Excitement", "value": 45},
                {"name": "Neutrality", "value": 5}
            ],
            "topics": ["Product Quality", "User Experience"],
            "processing_time_ms": int((time.time() - start_time) * 1000)
        }
    elif "hate" in lower_text or "terrible" in lower_text or "bad" in lower_text or "delay" in lower_text:
        return {
            "sentiment": "Negative",
            "score": 89.2,
            "emotions": [
                {"name": "Frustration", "value": 75},
                {"name": "Anger", "value": 35},
                {"name": "Disappointment", "value": 55}
            ],
            "topics": ["Shipping", "Customer Service"],
            "processing_time_ms": int((time.time() - start_time) * 1000)
        }
    else:
        return {
            "sentiment": "Neutral",
            "score": 92.1,
            "emotions": [
                {"name": "Neutrality", "value": 90},
                {"name": "Curiosity", "value": 15},
                {"name": "Satisfaction", "value": 10}
            ],
            "topics": ["General Inquiry"],
            "processing_time_ms": int((time.time() - start_time) * 1000)
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
