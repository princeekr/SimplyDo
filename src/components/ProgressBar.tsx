interface ProgressBarProps {
  progress: number;
  completedCount: number;
  totalCount: number;
}

export function ProgressBar({ progress, completedCount, totalCount }: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground font-medium">Progress</span>
        <span className="text-foreground font-semibold">
          {completedCount}/{totalCount} tasks
        </span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground text-right">
        {progress}% complete
      </p>
    </div>
  );
}
