export default function FitScoreDial({ score }) {
  const safeScore = typeof score === "number"
    ? Math.max(0, Math.min(100, score))
    : null;

  const radius = 48;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = safeScore === null
    ? circumference
    : circumference - (safeScore / 100) * circumference;

  const color = safeScore === null
    ? "#C9C2AE"
    : safeScore >= 70 ? "#6B8F71"
    : safeScore >= 40 ? "#C8963E"
    : "#B5654C";

  return (
    <div className="flex flex-col items-center">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#E4DFD3"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset: offset, transition: "stroke-dashoffset 0.6s ease" }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          transform={`rotate(-90 ${radius} ${radius})`}
        />
      </svg>

      <div className="text-center mt-2">
        <p className="text-xl font-semibold">{safeScore ?? "—"}</p>
        <p className="text-sm text-zinc-600">Fit Score</p>
      </div>
    </div>
  );
}
