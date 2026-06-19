from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import asyncio
import random
import uuid

app = FastAPI(title="TalentMind AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory mock data ─────────────────────────────────────────

SKILLS_POOL = [
    "Python", "JavaScript", "TypeScript", "React", "Node.js", "SQL", "PostgreSQL",
    "Docker", "Kubernetes", "AWS", "Azure", "GCP", "TensorFlow", "PyTorch",
    "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "FastAPI",
    "Django", "Flask", "MongoDB", "Redis", "GraphQL", "REST API", "Git",
    "CI/CD", "Agile", "Scrum", "Java", "C++", "Rust", "Go", "Swift",
    "HTML/CSS", "Tailwind CSS", "Next.js", "Vue.js", "Angular", "Figma"
]

NAMES = [
    "Priya Sharma", "Arjun Patel", "Sneha Reddy", "Rahul Kumar", "Ananya Gupta",
    "Vikram Singh", "Kavya Nair", "Rohan Joshi", "Meera Iyer", "Aditya Verma",
    "Sarah Chen", "James Wilson", "Emily Zhang", "Michael Brown", "Lisa Park",
    "David Kim", "Amanda Johnson", "Robert Lee", "Jennifer Wang", "Christopher Davis"
]

COMPANIES = [
    "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Spotify",
    "Uber", "Airbnb", "Stripe", "Salesforce", "Adobe", "Oracle", "IBM",
    "Infosys", "TCS", "Wipro", "HCL", "Cognizant", "Accenture"
]

UNIVERSITIES = [
    "IIT Delhi", "IIT Bombay", "IIT Madras", "MIT", "Stanford University",
    "Carnegie Mellon", "NIT Trichy", "BITS Pilani", "UC Berkeley",
    "University of Michigan", "Georgia Tech", "IISc Bangalore"
]

TITLES = [
    "Senior Software Engineer", "Full Stack Developer", "ML Engineer",
    "Data Scientist", "Backend Developer", "Frontend Developer",
    "DevOps Engineer", "Cloud Architect", "AI Research Engineer",
    "Product Engineer", "Platform Engineer", "Staff Engineer"
]

def generate_candidate(idx: int):
    name = NAMES[idx % len(NAMES)]
    num_skills = random.randint(5, 12)
    skills = random.sample(SKILLS_POOL, num_skills)
    exp_years = random.randint(1, 12)
    match_score = random.randint(55, 99)
    
    if match_score >= 90:
        tier = "Excellent"
    elif match_score >= 75:
        tier = "Strong"
    elif match_score >= 60:
        tier = "Moderate"
    else:
        tier = "Weak"

    return {
        "id": str(idx + 1),
        "name": name,
        "email": f"{name.lower().replace(' ', '.')}@email.com",
        "phone": f"+91 {random.randint(70000, 99999)} {random.randint(10000, 99999)}",
        "title": random.choice(TITLES),
        "company": random.choice(COMPANIES),
        "experience_years": exp_years,
        "skills": skills,
        "education": {
            "degree": random.choice(["B.Tech", "M.Tech", "M.S.", "B.E.", "MBA"]),
            "university": random.choice(UNIVERSITIES),
            "year": random.randint(2014, 2024)
        },
        "match_score": match_score,
        "skills_match": min(99, match_score + random.randint(-5, 8)),
        "experience_match": min(99, match_score + random.randint(-8, 5)),
        "education_match": min(99, match_score + random.randint(-10, 10)),
        "projects_match": min(99, match_score + random.randint(-7, 7)),
        "tier": tier,
        "strengths": [
            f"{exp_years}+ years of industry experience",
            f"Strong proficiency in {', '.join(skills[:3])}",
            f"Worked at {random.choice(COMPANIES)}"
        ],
        "weaknesses": [
            f"Limited exposure to {random.choice(['cloud infrastructure', 'system design', 'leadership roles'])}",
            f"No certification in {random.choice(['AWS', 'Azure', 'GCP', 'Kubernetes'])}"
        ],
        "recommendation": "Strongly Recommended" if match_score >= 90 else "Recommended" if match_score >= 75 else "Consider" if match_score >= 60 else "Not Recommended",
        "ai_summary": f"{name} is a {random.choice(TITLES).lower()} with {exp_years} years of experience specializing in {', '.join(skills[:3])}. {'Excellent' if match_score >= 85 else 'Good'} technical depth with proven track record at {random.choice(COMPANIES)}. {'Strongly recommended for technical interview.' if match_score >= 80 else 'Consider for phone screening.'}"
    }

# Pre-generate 20 candidates
CANDIDATES = [generate_candidate(i) for i in range(20)]

# Uploaded resumes tracker
uploaded_resumes: list = []
jobs: list = [
    {
        "id": "1",
        "title": "Senior Full Stack Developer",
        "department": "Engineering",
        "location": "Bangalore, India",
        "required_skills": ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
        "preferred_skills": ["AWS", "Kubernetes", "GraphQL"],
        "experience_min": 4,
        "experience_max": 8,
        "status": "Active",
        "applicants": 14
    },
    {
        "id": "2",
        "title": "Machine Learning Engineer",
        "department": "AI/ML",
        "location": "Remote",
        "required_skills": ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Deep Learning"],
        "preferred_skills": ["NLP", "Computer Vision", "MLOps"],
        "experience_min": 3,
        "experience_max": 7,
        "status": "Active",
        "applicants": 9
    }
]
query_count = 0


# ── Models ───────────────────────────────────────────────────────

class ChatRequest(BaseModel):
    message: str
    candidate_id: Optional[str] = None

class JobRequest(BaseModel):
    title: str
    department: str
    location: str
    required_skills: List[str]
    preferred_skills: Optional[List[str]] = []
    experience_min: int
    experience_max: int


# ── Endpoints ────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "TalentMind AI Backend Running"}

@app.get("/api/candidates")
def get_candidates(search: Optional[str] = None, tier: Optional[str] = None):
    results = CANDIDATES
    if search:
        s = search.lower()
        results = [c for c in results if s in c["name"].lower() or any(s in sk.lower() for sk in c["skills"])]
    if tier:
        results = [c for c in results if c["tier"] == tier]
    return {"candidates": sorted(results, key=lambda x: x["match_score"], reverse=True)}

@app.get("/api/candidates/{cid}")
def get_candidate(cid: str):
    for c in CANDIDATES:
        if c["id"] == cid:
            return {"candidate": c}
    return {"error": "Candidate not found"}

@app.post("/api/resumes/upload")
async def upload_resume(filename: str = "resume.pdf", job_id: Optional[str] = None, job_description: Optional[str] = None):
    await asyncio.sleep(0.3)
    parsed = {
        "id": str(uuid.uuid4())[:8],
        "filename": filename,
        "status": "Parsed",
        "name": random.choice(NAMES),
        "skills_extracted": random.randint(5, 15),
        "match_score": random.randint(60, 98),
        "job_context": "Applied" if (job_id or job_description) else "None"
    }
    uploaded_resumes.append(parsed)
    return {"status": "success", "resume": parsed}

@app.get("/api/resumes")
def get_resumes():
    return {"resumes": uploaded_resumes}

@app.get("/api/jobs")
def get_jobs():
    return {"jobs": jobs}

@app.post("/api/jobs")
def create_job(job: JobRequest):
    new_job = {
        "id": str(len(jobs) + 1),
        "title": job.title,
        "department": job.department,
        "location": job.location,
        "required_skills": job.required_skills,
        "preferred_skills": job.preferred_skills or [],
        "experience_min": job.experience_min,
        "experience_max": job.experience_max,
        "status": "Active",
        "applicants": 0
    }
    jobs.append(new_job)
    return {"status": "success", "job": new_job}

@app.get("/api/analytics")
def get_analytics():
    return {
        "total_candidates": len(CANDIDATES),
        "screened": len([c for c in CANDIDATES if c["match_score"] >= 60]),
        "top_matches": len([c for c in CANDIDATES if c["match_score"] >= 85]),
        "avg_match_score": round(sum(c["match_score"] for c in CANDIDATES) / len(CANDIDATES), 1),
        "time_saved_hours": 47,
        "screening_accuracy": 94.2,
        "skill_distribution": [
            {"skill": s, "count": len([c for c in CANDIDATES if s in c["skills"]])}
            for s in ["Python", "React", "TypeScript", "Machine Learning", "Docker", "AWS", "Node.js", "SQL"]
        ],
        "experience_distribution": [
            {"range": "0-2 years", "count": len([c for c in CANDIDATES if c["experience_years"] <= 2])},
            {"range": "3-5 years", "count": len([c for c in CANDIDATES if 3 <= c["experience_years"] <= 5])},
            {"range": "6-8 years", "count": len([c for c in CANDIDATES if 6 <= c["experience_years"] <= 8])},
            {"range": "9+ years", "count": len([c for c in CANDIDATES if c["experience_years"] >= 9])},
        ],
        "tier_distribution": [
            {"tier": "Excellent", "count": len([c for c in CANDIDATES if c["tier"] == "Excellent"])},
            {"tier": "Strong", "count": len([c for c in CANDIDATES if c["tier"] == "Strong"])},
            {"tier": "Moderate", "count": len([c for c in CANDIDATES if c["tier"] == "Moderate"])},
            {"tier": "Weak", "count": len([c for c in CANDIDATES if c["tier"] == "Weak"])},
        ]
    }

@app.post("/api/chat")
async def recruiter_chat(req: ChatRequest):
    global query_count
    query_count += 1
    await asyncio.sleep(0.3)

    msg = req.message.lower()

    if req.candidate_id:
        cand = next((c for c in CANDIDATES if c["id"] == req.candidate_id), None)
        if cand:
            return {"response": f"**{cand['name']}** — {cand['title']}\n\n**Match Score:** {cand['match_score']}%\n**Tier:** {cand['tier']}\n\n**Strengths:**\n" + "\n".join(f"• {s}" for s in cand["strengths"]) + f"\n\n**AI Summary:** {cand['ai_summary']}"}

    if "top" in msg or "best" in msg or "rank" in msg:
        top3 = sorted(CANDIDATES, key=lambda x: x["match_score"], reverse=True)[:3]
        lines = [f"Here are the **top 3 candidates**:\n"]
        for i, c in enumerate(top3, 1):
            lines.append(f"{i}. **{c['name']}** — {c['match_score']}% match ({c['tier']})")
        return {"response": "\n".join(lines)}

    if "compare" in msg:
        c1, c2 = CANDIDATES[0], CANDIDATES[1]
        return {"response": f"**Comparison: {c1['name']} vs {c2['name']}**\n\n| Metric | {c1['name']} | {c2['name']} |\n|--------|---------|--------|\n| Match Score | {c1['match_score']}% | {c2['match_score']}% |\n| Experience | {c1['experience_years']} yrs | {c2['experience_years']} yrs |\n| Skills | {len(c1['skills'])} | {len(c2['skills'])} |\n| Tier | {c1['tier']} | {c2['tier']} |"}

    if "python" in msg or "react" in msg or "ml" in msg or "find" in msg or "search" in msg:
        skill = "Python" if "python" in msg else "React" if "react" in msg else "Machine Learning"
        matches = [c for c in CANDIDATES if skill in c["skills"]][:5]
        if matches:
            lines = [f"Found **{len(matches)} candidates** with **{skill}**:\n"]
            for c in matches:
                lines.append(f"• **{c['name']}** — {c['experience_years']} yrs exp, {c['match_score']}% match")
            return {"response": "\n".join(lines)}

    if "missing" in msg or "gap" in msg or "skill" in msg:
        return {"response": "**Skill Gap Analysis:**\n\n• **Kubernetes** — Only 3/20 candidates have this skill\n• **System Design** — 65% of candidates lack formal system design experience\n• **Cloud Certifications** — Only 4 candidates have AWS/Azure/GCP certs\n\n**Recommendation:** Consider widening the search for DevOps and Cloud-specialized candidates."}

    return {"response": f"I'm your AI Recruiting Assistant. I can help you:\n\n• **Rank candidates** — \"Who are the top candidates?\"\n• **Compare candidates** — \"Compare candidate A and B\"\n• **Search by skill** — \"Find Python developers\"\n• **Analyze gaps** — \"What skills are missing?\"\n• **Evaluate candidates** — Select a candidate to get a detailed AI assessment\n\nWhat would you like to know?"}
