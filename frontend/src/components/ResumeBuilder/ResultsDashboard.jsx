import AgentStatusDial from "./AgentStatusDial";

export default function ResultsDashboard({ data }) {
  const {
    agentStatus,
    resumeText,
    requirements,
    gapAnalysis,
    improvementPlan
  } = data;

  return (
    <div className="mt-10 p-6 border border-zinc-200 rounded-xl bg-white shadow-sm">

      {/* Agent Status */}
      <div className="flex flex-wrap gap-8 justify-center mb-10">
        <AgentStatusDial agentName="Requirements Extractor" status={agentStatus.extractor} />
        <AgentStatusDial agentName="Gap Analyst" status={agentStatus.gap} />
        <AgentStatusDial agentName="Summary Writer" status={agentStatus.summary} />
        <AgentStatusDial agentName="Fit Scorer" status={agentStatus.score} />
      </div>

      {/* Resume Text */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Extracted Resume Text</h2>
        <p className="text-zinc-700 whitespace-pre-line">{resumeText}</p>
      </div>

      {/* Requirements */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Job Requirements</h2>
        <p className="text-zinc-700 whitespace-pre-line">{requirements}</p>
      </div>

      {/* Gap Analysis */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Gap Analysis</h2>
        <p className="text-zinc-700 whitespace-pre-line">{gapAnalysis}</p>
      </div>

      {/* Improvement Plan */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Improvement Plan</h2>
        <p className="text-zinc-700 whitespace-pre-line">{improvementPlan}</p>
      </div>
    </div>
  );
}
