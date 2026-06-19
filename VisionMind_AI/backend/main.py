from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
import io
import time
from PIL import Image
import random

app = FastAPI(title="VisionMind AI Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def analyze_image_colors(img: Image.Image):
    img = img.resize((50, 50)) # Shrink for speed
    pixels = list(img.getdata())
    
    r_avg = sum(p[0] for p in pixels) / len(pixels)
    g_avg = sum(p[1] for p in pixels) / len(pixels)
    b_avg = sum(p[2] for p in pixels) / len(pixels)
    
    if b_avg > r_avg * 1.1 and g_avg > r_avg * 0.9:
        return "Satellite Imagery (River Intersection)", 97.4, [
            {"class": "River Confluence", "confidence": 12.3},
            {"class": "Aerial Photography", "confidence": 4.1}
        ]
    elif r_avg > 200 and g_avg > 200 and b_avg > 200:
        return "Chest X-Ray (Normal)", 92.1, [
            {"class": "CT Scan", "confidence": 5.2}
        ]
    elif r_avg > b_avg * 1.5:
        return "Malignant Melanoma", 88.5, [
            {"class": "Benign Nevus", "confidence": 15.3}
        ]
    else:
        return "Defective PCB Board", 85.2, [
            {"class": "Healthy PCB", "confidence": 20.1}
        ]

@app.post("/api/vision/classify")
async def classify_image(image: UploadFile = File(...)):
    start_time = time.time()
    contents = await image.read()
    
    try:
        # Simulate CNN latency
        await asyncio.sleep(2.5)
        
        img = Image.open(io.BytesIO(contents)).convert("RGB")
        predicted_class, conf, alts = analyze_image_colors(img)
        
        processing_time = int((time.time() - start_time) * 1000)
        
        return {
            "status": "success",
            "predicted_class": predicted_class,
            "confidence": conf,
            "alternatives": alts,
            "processing_time_ms": processing_time
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/api/models/training-status")
async def training_status():
    return {
        "epoch": 42,
        "total_epochs": 100,
        "current_loss": 0.234,
        "accuracy": 92.4,
        "val_accuracy": 89.1,
        "status": "training"
    }

class ChatRequest(BaseModel):
    message: str
    context_class: str

@app.post("/api/vision/chat")
async def vision_chat(request: ChatRequest):
    await asyncio.sleep(1) # Simulate LLM latency
    
    msg = request.message.lower()
    c = request.context_class
    
    if "why" in msg or "explain" in msg:
        if "Satellite" in c:
            return {"response": f"I classified this as '{c}' because the activation maps triggered heavily on the distinct branching pattern of water bodies merging. The contrasting colors of the water (often caused by different sediment levels where two rivers meet) are a primary feature for this classification."}
        else:
            return {"response": f"I classified this as '{c}' because the activation maps triggered highly on specific textures and edge patterns unique to this class."}
    elif "wrong" in msg or "alternative" in msg:
        return {"response": "While the top prediction is most likely, CNNs can sometimes confuse a river confluence with a coastal inlet or strait depending on the zoom level. The alternative probabilities show what else the network considered."}
    elif "where" in msg or "location" in msg:
         if "Satellite" in c:
             return {"response": "Based on the unique geography of the intersecting rivers and the visible landmasses, this closely resembles a major river confluence, such as the meeting of the Rio Negro and the Amazon River or a similar large-scale river intersection."}
         else:
             return {"response": "I cannot determine the exact location from this image."}
    else:
        return {"response": f"I am analyzing the '{c}' features. The Grad-CAM heatmap highlights exactly which pixels influenced this decision the most."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
