from unittest import result

from fastapi import FastAPI, Form, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import uuid
import os

from crew import run_analysis, resume_crew
from utils.pdf_extractor import read_pdf_from_bytes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

sessions = {}
PDF_DIR = "input"


@app.get("/api/local-pdf")
async def read_local_pdf(filename: str):
    file_path = os.path.join(PDF_DIR, filename)

    if not os.path.exists(file_path):
        return {"error": "File not found"}

    with open(file_path, "rb") as f:
        content = f.read()

    text = read_pdf_from_bytes(content)
    return {"filename": filename, "text": text}

@app.post("/api/resume/extract-text")
async def analyze_resume(
    resume_pdf: UploadFile = File(...),
    job_description: str = Form(...)
):
    print("Received:", resume_pdf.filename)

    # Extract resume text
    content = await resume_pdf.read()
    resume_text = read_pdf_from_bytes(content)

    if not resume_text.strip():
        raise ValueError("Resume text is empty")

    if not job_description.strip():
        raise ValueError("Job description is empty")

    result = await resume_crew.kickoff_async(inputs={
        "profile": resume_text,
        "job_description": job_description,
        "gap_analysis": ""  # Placeholder for improvement task
    })

    # Agent status (static for now)
    agent_status = {
        "extractor": "done",
        "gap": "done",
        "summary": "done",
        "score": "done"
    }

    # Return flat structure for React
    return {
        "agentStatus": agent_status,
        "resumeText": result["resume_text"],
        "requirements": result["requirements"],
        "gapAnalysis": result["gap_analysis"],
        "improvementPlan": result["improvement_plan"]
        
    }


@app.post("/api/sessions")
async def create_session(payload: dict):
    job_description = payload["job_description"]
    resume_text = payload["resume_text"]

    session_id = str(uuid.uuid4())

    sessions[session_id] = {
        "id": session_id,
        "status": "processing",
        "result": None
    }

    # Run CrewAI pipeline
    result = run_analysis(job_description, resume_text)

    sessions[session_id]["status"] = "completed"
    sessions[session_id]["result"] = result

    return sessions[session_id]

@app.get("/api/sessions/{session_id}")
async def get_session(session_id: str):
    return sessions.get(session_id, {"detail": "Session not found"})


