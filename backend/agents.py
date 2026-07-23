from crewai import LLM, Agent
import os
from dotenv import load_dotenv
load_dotenv()

api_key1 = os.getenv("GEMINI_API_KEY")

llm2 = LLM(
    model="ollama/gemma3:1b",
    base_url="http://localhost:11434",
    temperature=0.2
)

def get_llm():
    return LLM(
    model='gemini/gemini-3.6-flash',
    api_key=api_key1,
    temperature=1.0
    )


llm1 = get_llm()

resume_agent = Agent(
    role="Professional Resume Writer",
    goal="Create ATS optimized resume",
    backstory="""
    You are an expert HR professional with years of
    experience creating ATS friendly resumes.
    """,
    llm=llm2,
    verbose=True,
    memory=True,              # REQUIRED
    allow_delegation=True
)

job_agent = Agent(
    role="Job Description Analyst",
    goal="Understand job requirements",
    backstory="""
    You are an expert recruiter.
    Extract required skills, technologies,
    responsibilities and qualifications.
    """,
    llm=llm2,
    verbose=True,
    memory=True,              # REQUIRED
    allow_delegation=True
)

skill_gap_agent = Agent(
    role="Skill Gap Expert",
    goal="Compare resume against job description",
    backstory="""
    Compare candidate skills with job requirements
    and suggest improvements.
    """,
    llm=llm2,
    verbose=True,
    memory=True,              # REQUIRED
    allow_delegation=True
)
