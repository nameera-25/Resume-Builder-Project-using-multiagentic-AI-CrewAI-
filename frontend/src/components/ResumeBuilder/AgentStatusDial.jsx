export default function AgentStatusDial({ agentName, status }) {
  const normalizedStatus = typeof status === "string" ? status.toLowerCase() : "";

  const statusStyles = {
    done: "bg-emerald-100 text-emerald-700",
    success: "bg-emerald-100 text-emerald-700",
    completed: "bg-emerald-100 text-emerald-700",
    processing: "bg-amber-100 text-amber-700",
    pending: "bg-slate-100 text-slate-700",
    failed: "bg-rose-100 text-rose-700",
    error: "bg-rose-100 text-rose-700",
  };

  const statusLabel = normalizedStatus && statusStyles[normalizedStatus]
    ? normalizedStatus
    : "pending";

  return (
    <div className="flex flex-col items-center gap-2 min-w-[140px]">
      <div className="text-sm font-medium text-zinc-700">{agentName}</div>
      <div className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyles[statusLabel]}`}>
        {statusLabel}
      </div>
    </div>
  );
}
