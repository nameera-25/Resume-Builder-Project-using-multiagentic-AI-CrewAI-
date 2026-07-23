console.log("ResumeBuilder loaded");
import { useState } from "react";
import ResumeDropzone from "../components/ResumeBuilder/DropZone";
import ResultsDashboard from "../components/ResumeBuilder/ResultsDashboard";

const ResumeBuilder = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleSubmit = async () => {
    if (!pdfFile) {
      console.error("No PDF uploaded");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("resume_pdf", pdfFile); // MUST match FastAPI
    formData.append("job_description", jobDescription);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/resume/extract-text", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResultData(data);
    } catch (err) {
      console.error("Error submitting resume:", err);
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-semibold text-center mb-6">Resume Builder</h1>

      {/* PDF Drop Zone */}
      <ResumeDropzone onFileSelected={setPdfFile} />

      {/* Job Description */}
      <textarea
        className="w-full border border-zinc-300 rounded-xl p-4 mt-6"
        rows={6}
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="mt-6 bg-zinc-950 text-white px-6 py-3 rounded-xl w-full"
      >
        Analyze Resume
      </button>

      {/* Results Dashboard */}
      {resultData && <ResultsDashboard data={resultData} />}
    </div>
  );

}
export default ResumeBuilder;
