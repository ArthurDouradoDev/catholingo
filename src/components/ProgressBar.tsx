interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  animate?: boolean;
}

export default function ProgressBar({
  value,
  max,
  color = '#D4A853',
  height = 8,
  showLabel = false,
  animate = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="progress-container">
      <div
        className="progress-track"
        style={{ height: `${height}px` }}
      >
        <div
          className={`progress-fill ${animate ? 'progress-animate' : ''}`}
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </div>
      {showLabel && (
        <span className="progress-label">
          {value}/{max}
        </span>
      )}
    </div>
  );
}
