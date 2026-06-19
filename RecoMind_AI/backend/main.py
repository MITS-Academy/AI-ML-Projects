from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
import asyncio

app = FastAPI(title="RecoMind AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Mock Data ────────────────────────────────────────────────────────
GENRES = ["Action", "Sci-Fi", "Drama", "Comedy", "Documentary", "AI", "Technology", "Business"]
CONTENT_LIBRARY = [
    {"id": "m1", "title": "Inception", "type": "Movie", "genre": ["Action", "Sci-Fi"], "image": "/m1.jpg"},
    {"id": "m2", "title": "The Social Dilemma", "type": "Documentary", "genre": ["Technology", "Drama"], "image": "/m2.jpg"},
    {"id": "c1", "title": "Machine Learning A-Z", "type": "Course", "genre": ["AI", "Technology"], "image": "/c1.jpg"},
    {"id": "b1", "title": "Zero to One", "type": "Book", "genre": ["Business"], "image": "/b1.jpg"},
    {"id": "p1", "title": "Neural Interface Headset", "type": "Product", "genre": ["Technology"], "image": "/p1.jpg"},
]

USER_INTERESTS = {
    "Technology": 95,
    "AI": 90,
    "Business": 85,
    "Finance": 60,
    "Gaming": 40
}

# ── Models ───────────────────────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str

# ── Endpoints ────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "RecoMind AI API Online"}

@app.get("/api/users/profile")
def get_user_profile():
    return {
        "name": "Alex Vance",
        "email": "alex@example.com",
        "interests": USER_INTERESTS,
        "segment": "Technology Enthusiast",
        "recent_activity": [
            {"action": "Watched", "item": "The Social Dilemma", "time": "2 hours ago"},
            {"action": "Purchased", "item": "Machine Learning A-Z", "time": "1 day ago"}
        ]
    }

@app.get("/api/recommendations/feed")
def get_recommendations(category: Optional[str] = "All"):
    # Mocking a hybrid recommendation engine
    recs = []
    for _ in range(8):
        base_item = random.choice(CONTENT_LIBRARY)
        confidence = random.randint(75, 99)
        similarity = random.randint(60, 95)
        
        recs.append({
            "id": f"rec_{random.randint(1000, 9999)}",
            "item": base_item,
            "confidence_score": confidence,
            "similarity_score": similarity,
            "reasoning": f"Because you engaged with similar {base_item['genre'][0]} content."
        })
    
    return {"recommendations": sorted(recs, key=lambda x: x["confidence_score"], reverse=True)}

@app.get("/api/analytics")
def get_analytics():
    return {
        "metrics": {
            "active_users": "24.5k",
            "ctr": "14.2%",
            "accuracy": "92.4%",
            "conversion_rate": "8.7%"
        },
        "ab_test": {
            "model_a_ctr": 12.1,
            "model_b_ctr": 14.5
        }
    }

@app.post("/api/chat")
async def chat_assistant(req: ChatRequest):
    await asyncio.sleep(0.5)
    msg = req.message.lower()
    
    if "interstellar" in msg or "movie" in msg:
        return {"response": "If you liked Interstellar, I highly recommend **Inception** and **2001: Space Odyssey**. They share similar semantic features in our vector space (Sci-Fi, High Concept)."}
    elif "ai" in msg or "course" in msg:
        return {"response": "For AI courses, our collaborative filtering model shows that users in your segment ('Technology Enthusiast') highly rate **Machine Learning A-Z**."}
    else:
        return {"response": "I am your AI Recommendation Assistant. I can suggest movies, products, or courses based on your unique behavioral profile. What are you looking for?"}

@app.post("/api/upload-data")
async def upload_data(file: UploadFile = File(...)):
    # Simulate processing delay for UI interaction
    await asyncio.sleep(2)
    
    return {
        "status": "success",
        "message": f"Successfully processed and consolidated '{file.filename}'.",
        "records_processed": random.randint(100, 5000),
        "ai_segment_updated": True
    }
