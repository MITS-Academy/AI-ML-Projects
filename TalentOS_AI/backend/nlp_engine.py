import json

class SemanticMatcher:
    def __init__(self):
        # Lazy import to prevent Windows background task deadlock
        from sklearn.feature_extraction.text import TfidfVectorizer
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.mock_candidates = self._generate_mock_candidates()
        self.is_trained = False

    def parse_and_add_resume(self, text: str, name: str, role: str):
        # Basic heuristic keyword extraction for prototype
        text_lower = text.lower()
        possible_skills = ["react", "python", "typescript", "next.js", "aws", "docker", "tensorflow", "pytorch", "node.js", "kubernetes", "framer motion", "three.js", "sql", "nosql", "java", "c++", "go", "ruby"]
        
        extracted_skills = [skill for skill in possible_skills if skill in text_lower]
        
        # Estimate experience loosely by looking for year numbers
        experience = 2 # default
        for i in range(1, 15):
            if f"{i} year" in text_lower or f"{i}+ year" in text_lower:
                experience = i
                
        new_candidate = {
            "id": f"c{len(self.mock_candidates) + 1}",
            "name": name,
            "role": role,
            "skills": extracted_skills,
            "experience": experience,
            "summary": text[:200] + "..." # Just take first 200 chars as summary
        }
        
        self.mock_candidates.append(new_candidate)
        return new_candidate

    def _generate_mock_candidates(self):
        return [
            {
                "id": "c1",
                "name": "Alice Johnson",
                "role": "Senior Frontend Engineer",
                "skills": ["React", "TypeScript", "Next.js", "Framer Motion", "Tailwind CSS", "Three.js"],
                "experience": 6,
                "summary": "Expert frontend developer with extensive experience in React, Next.js, and 3D web applications."
            },
            {
                "id": "c2",
                "name": "Bob Smith",
                "role": "Machine Learning Engineer",
                "skills": ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "FastAPI", "AWS"],
                "experience": 4,
                "summary": "AI/ML specialist focusing on predictive modeling and deploying NLP pipelines."
            },
            {
                "id": "c3",
                "name": "Charlie Davis",
                "role": "Full Stack Developer",
                "skills": ["JavaScript", "Node.js", "React", "PostgreSQL", "Docker", "AWS"],
                "experience": 3,
                "summary": "Versatile full stack engineer with a knack for scalable cloud architectures and responsive UIs."
            }
        ]

    def get_all_candidates(self):
        return self.mock_candidates

    def match_job_description(self, jd_text: str):
        import numpy as np
        from sklearn.metrics.pairwise import cosine_similarity
        
        # We will concatenate candidate skills and summary to form a "document" for each
        docs = [" ".join(c["skills"]) + " " + c["summary"] for c in self.mock_candidates]
        
        # Add the JD as the last document
        docs.append(jd_text)
        
        # Calculate TF-IDF
        tfidf_matrix = self.vectorizer.fit_transform(docs)
        
        # Compute cosine similarity of the JD (last row) against all candidates
        cosine_sim = cosine_similarity(tfidf_matrix[-1], tfidf_matrix[:-1]).flatten()
        
        results = []
        for i, c in enumerate(self.mock_candidates):
            score = round(cosine_sim[i] * 100, 1)
            
            # Synthesize detailed scoring breakdown
            tech_score = min(100, score + np.random.uniform(5, 15))
            exp_score = min(100, score + np.random.uniform(-5, 10))
            
            recommendation = "Strongly Recommended" if score > 50 else "Consider" if score > 30 else "Not Recommended"
            
            results.append({
                "candidate": c,
                "overall_score": score,
                "technical_score": round(tech_score, 1),
                "experience_score": round(exp_score, 1),
                "recommendation": recommendation,
                "strengths": ["Strong technical background relevant to JD", "Experience in required domain"],
                "weaknesses": ["May require ramping up on specific internal tools"]
            })
            
        # Sort by overall score descending
        results = sorted(results, key=lambda x: x["overall_score"], reverse=True)
        return results

    def analyze_single_resume(self, resume_text: str, jd_text: str, filename: str = "Uploaded Resume"):
        import numpy as np
        from sklearn.metrics.pairwise import cosine_similarity
        
        # Calculate TF-IDF
        docs = [resume_text, jd_text]
        tfidf_matrix = self.vectorizer.fit_transform(docs)
        
        # Compute cosine similarity
        score_val = cosine_similarity(tfidf_matrix[0], tfidf_matrix[1]).flatten()[0]
        score = round(score_val * 100, 1)
        
        # Synthesize detailed scoring breakdown
        tech_score = min(100, score + np.random.uniform(5, 15))
        exp_score = min(100, score + np.random.uniform(-5, 10))
        
        recommendation = "Strongly Recommended" if score > 50 else "Consider" if score > 30 else "Not Recommended"
        
        # Basic heuristic for skills
        text_lower = resume_text.lower()
        possible_skills = ["react", "python", "typescript", "next.js", "aws", "docker", "tensorflow", "pytorch", "node.js", "kubernetes", "framer motion", "three.js", "sql", "java", "c++", "go"]
        extracted_skills = [skill for skill in possible_skills if skill in text_lower]
        
        # Add candidate to pool automatically!
        self.parse_and_add_resume(resume_text, filename, "Target Role")
        
        return {
            "overall_score": score,
            "technical_score": round(tech_score, 1),
            "experience_score": round(exp_score, 1),
            "recommendation": recommendation,
            "extracted_skills": extracted_skills,
            "strengths": ["Strong technical background relevant to JD", "Experience in required domain"],
            "weaknesses": ["May require ramping up on specific internal tools"]
        }

    def copilot_query(self, query: str):
        query = query.lower()
        if "react" in query or "frontend" in query:
            return "Alice Johnson is the top match for React roles due to her 6 years of experience and deep expertise in Next.js and Three.js."
        elif "python" in query or "machine learning" in query or "ai" in query:
            return "Bob Smith is highly recommended for AI/ML roles. He has extensive experience with PyTorch, TensorFlow, and deploying models with FastAPI."
        else:
            return "Based on your query, Charlie Davis provides a balanced full-stack skill set, but I recommend defining more specific technical constraints for a better match."
