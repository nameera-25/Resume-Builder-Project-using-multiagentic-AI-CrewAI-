

from crewai import Crew, Process
from agents import resume_agent, job_agent, skill_gap_agent
from tasks import resume_task, job_analysis_task, skill_gap_task, improvement_task

resume_task.agent = resume_agent
job_analysis_task.agent = job_agent
skill_gap_task.agent = skill_gap_agent
improvement_task.agent = resume_agent

resume_crew = Crew(
    agents=[resume_agent, job_agent, skill_gap_agent],
    tasks=[resume_task, job_analysis_task, skill_gap_task, improvement_task],
    process = Process.sequential, # tasks execute one after another based on tasks order
    verbose=True,
    log=True
)

def run_analysis(job_description: str, resume_text: str):
    inputs = {
        "profile": resume_text,
        "job_description": job_description,
        "gap_analysis": "" # Placeholder for improvement task
    }

    result = resume_crew.kickoff(inputs=inputs)

    return {
        "resume_text": result.get("resume_text", ""),
        "requirements": result.get("requirements", ""),
        "gap_analysis": result.get("gap_analysis", ""),
        "improvement_plan": result.get("improvement_plan", "")
    }
