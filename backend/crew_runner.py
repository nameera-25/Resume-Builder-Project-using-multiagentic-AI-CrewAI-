from pathlib import Path
from pypdf import PdfReader
from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from crew import run_analysis


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def extract_pdf_text(file: UploadFile):
    reader = PdfReader(file.file)
    text = ""
    for page in reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted + "\n"
    return text.strip()

@app.post("/analyze")
async def analyze_resume(
    resume_pdf: UploadFile,
    job_description: str = Form(...)
    ):
    resume_text = extract_pdf_text(resume_pdf)

    result = run_analysis(
        job_description=job_description,
        resume_text=resume_text
    )

    agent_status = {
        "extractor": "done",
        "gap": "done",
        "summary": "done",
        "score": "done"
    }

    return {
        "agentStatus": agent_status,
        "resumeText": result["resume_text"],
        "requirements": result["requirements"],
        "gapAnalysis": result["gap_analysis"],
        "improvementPlan": result["improvement_plan"]
    }



def read_text_file(path: Path) -> str:
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def read_pdf(path: Path) -> str:
    reader = PdfReader(str(path))
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text.strip()

def load_input(path: Path) -> str:
    if path.suffix.lower() == ".pdf":
        return read_pdf(path)
    return read_text_file(path)

if __name__ == "__main__":
    base_dir = Path(__file__).resolve().parent

    # Input files (PDF or TXT)
    profile_path = base_dir / "input" / "student_profile.pdf"  # or .txt
    job_description_path = base_dir / "input" / "job_description.pdf"  # or .txt

    profile_text = load_input(profile_path)
    job_text = load_input(job_description_path)

    result = run_analysis(
        job_description=job_text,
        resume_text=profile_text
    )


def run_crew(job_description, resume_text):
    return run_analysis(job_description, resume_text)

