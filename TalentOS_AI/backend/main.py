from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from nlp_engine import SemanticMatcher

app = FastAPI(title="TalentOS AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

matcher = None

def get_matcher():
    global matcher
    if matcher is None:
        matcher = SemanticMatcher()
    return matcher

class JDRequest(BaseModel):
    jd_text: str

class CopilotRequest(BaseModel):
    query: str

class ResumeRequest(BaseModel):
    text: str
    name: str
    role: str

@app.post("/api/parse_resume")
def parse_resume(request: ResumeRequest):
    if not request.text or not request.name or not request.role:
        raise HTTPException(status_code=400, detail="Text, name, and role are required")
    
    new_candidate = get_matcher().parse_and_add_resume(request.text, request.name, request.role)
    return {"message": "Resume parsed and candidate added", "candidate": new_candidate}

class AnalysisRequest(BaseModel):
    jd_text: str
    resume_text: str
    filename: str
    pdf_base64: str = ""  # optional: base64-encoded PDF bytes

@app.post("/api/analyze_resume_file")
def analyze_resume_file(request: AnalysisRequest):
    try:
        resume_text = request.resume_text
        
        # If PDF base64 is provided, decode and extract text
        if request.pdf_base64:
            import base64, io
            try:
                import PyPDF2
                pdf_bytes = base64.b64decode(request.pdf_base64)
                pdf_reader = PyPDF2.PdfReader(io.BytesIO(pdf_bytes))
                resume_text = ""
                for page in pdf_reader.pages:
                    page_text = page.extract_text()
                    if page_text:
                        resume_text += page_text + "\n"
            except ImportError:
                # Fallback: try pdfminer
                try:
                    from pdfminer.high_level import extract_text as pdfminer_extract
                    pdf_bytes = base64.b64decode(request.pdf_base64)
                    resume_text = pdfminer_extract(io.BytesIO(pdf_bytes))
                except ImportError:
                    raise HTTPException(status_code=500, detail="No PDF parser available on server. Please upload a .txt file.")
        
        if not resume_text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from file.")
            
        result = get_matcher().analyze_single_resume(resume_text, request.jd_text, request.filename)
        return result
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error parsing file: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/candidates")
def get_candidates():
    return {"candidates": get_matcher().get_all_candidates()}

@app.post("/api/match")
def match_jd(request: JDRequest):
    if not request.jd_text:
        raise HTTPException(status_code=400, detail="Job description text is required")
    
    results = get_matcher().match_job_description(request.jd_text)
    return {"matches": results}

@app.post("/api/copilot")
def ask_copilot(request: CopilotRequest):
    if not request.query:
        raise HTTPException(status_code=400, detail="Query is required")
        
    response = get_matcher().copilot_query(request.query)
    return {"response": response}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8010)
