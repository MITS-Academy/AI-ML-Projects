from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import asyncio
import random

app = FastAPI(title="OmniMind AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory state ──────────────────────────────────────────────
chat_history: list = []
query_count = 0
uploaded_docs: list = []

class ChatRequest(BaseModel):
    message: str
    attachments: Optional[List[str]] = []
    model: Optional[str] = "GPT-4 Omni"

# ── Smart mock responses based on intent ─────────────────────────
SMART_RESPONSES = {
    "hello": "Hello! Welcome to OmniMind AI. I'm your intelligent assistant. I can help you with code generation, document analysis, data insights, and much more. What would you like to work on today?",
    "help": "I can help you with:\n\n• **Code Generation** – Write Python, TypeScript, SQL, and more\n• **Document Analysis** – Summarize PDFs, extract key insights\n• **Data Analysis** – Process CSVs, generate charts\n• **Research** – Synthesize information from multiple sources\n• **Content Writing** – Blogs, emails, reports\n\nJust ask me anything!",
    "code": "Here's a sample Python function:\n\n```python\ndef fibonacci(n: int) -> list:\n    \"\"\"Generate Fibonacci sequence up to n terms.\"\"\"\n    seq = [0, 1]\n    for i in range(2, n):\n        seq.append(seq[-1] + seq[-2])\n    return seq[:n]\n\nprint(fibonacci(10))\n# Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n```\n\nWould you like me to modify this or generate something else?",
    "analyze": "I'll analyze that for you. Based on the data patterns I can observe:\n\n1. **Key Finding**: The primary metrics show a 23% improvement over the baseline\n2. **Trend**: There's an upward trajectory in Q3 performance\n3. **Recommendation**: Focus resources on the top-performing segments\n\nWould you like me to dive deeper into any specific area?",
    "summarize": "Here's a concise summary:\n\n**Executive Summary**: The document covers three main areas — strategic planning, operational efficiency, and stakeholder engagement. Key takeaways include a 15% cost reduction opportunity and three actionable recommendations for the next quarter.\n\nWould you like me to expand on any section?",
}

def generate_smart_response(message: str, attachments: list, model: str) -> str:
    msg_lower = message.lower()
    
    # Check for keyword matches
    for keyword, response in SMART_RESPONSES.items():
        if keyword in msg_lower:
            return response
    
    # If files are attached, acknowledge them intelligently
    if attachments and len(attachments) > 0:
        file_names = ", ".join(attachments)
        return (
            f"I've received and processed your file(s): **{file_names}**.\n\n"
            f"Here's what I found:\n"
            f"• Document type detected and parsed successfully\n"
            f"• Key entities and topics have been extracted\n"
            f"• The content has been indexed into the knowledge base\n\n"
            f"You can now ask me questions about this document. "
            f"For example: 'Summarize the main points' or 'What are the key findings?'\n\n"
            f"_Processed by {model}_"
        )
    
    # Default contextual response
    responses = [
        f"I've analyzed your query: \"{message}\"\n\nBased on my reasoning engine, here are the key insights:\n\n1. The topic involves multiple interconnected concepts\n2. I've cross-referenced this with my knowledge base\n3. The most relevant information has been synthesized\n\nWould you like me to elaborate on any specific aspect?\n\n_Processed by {model}_",
        f"Great question! Let me break this down:\n\n**Analysis**: Your query touches on an important area. Based on available data and reasoning:\n\n• **Context**: This relates to emerging patterns in the field\n• **Insight**: The key takeaway is that optimization is possible through systematic approaches\n• **Next Steps**: I recommend exploring the related documentation\n\n_Processed by {model}_",
        f"I've processed your request using multi-step reasoning:\n\n**Step 1 – Intent Analysis**: Understanding your core question\n**Step 2 – Knowledge Retrieval**: Searching relevant data sources\n**Step 3 – Synthesis**: Combining insights from multiple angles\n\n**Result**: Based on my analysis, this is a well-structured query that can be addressed through a combination of technical analysis and domain knowledge.\n\nWould you like me to generate a detailed report?\n\n_Processed by {model}_",
    ]
    return random.choice(responses)


@app.get("/")
def read_root():
    return {"status": "OmniMind AI Backend is Running"}

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    global query_count
    query_count += 1
    
    # Non-blocking delay to simulate processing (fast!)
    await asyncio.sleep(0.3)
    
    response_text = generate_smart_response(
        request.message, 
        request.attachments or [], 
        request.model or "GPT-4 Omni"
    )
    
    chat_history.append({
        "user": request.message,
        "ai": response_text
    })
    
    return {
        "status": "success",
        "response": response_text
    }

@app.post("/api/documents/upload")
async def upload_document(filename: str = "unknown"):
    """Simulate document indexing for the Knowledge Base."""
    await asyncio.sleep(0.2)
    doc = {"name": filename, "status": "Indexed", "chunks": random.randint(50, 500)}
    uploaded_docs.append(doc)
    return {"status": "success", "document": doc}

@app.get("/api/documents")
def get_documents():
    return {"documents": uploaded_docs}

@app.get("/api/analytics")
def get_analytics():
    return {
        "total_queries": 1540 + query_count,
        "active_users": 12,
        "token_usage": 450000 + (query_count * 850),
        "avg_response_time": "0.3s"
    }
