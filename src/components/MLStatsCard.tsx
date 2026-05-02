import { Brain, Activity, Target, BarChart3, Zap } from "lucide-react";

interface MlStats {
  model_type: string;
  status: string;
  samples_collected: number;
  samples_needed: number;
  accuracy: number;
  predictions_made: number;
  anomalies_detected: number;
  feature_importance: Record<string, number>;
}

interface MLStatsCardProps {
  stats: MlStats;
}

const MLStatsCard = ({ stats }: MLStatsCardProps) => {
  const isActive = stats.status === "active";
  const progress = Math.min((stats.samples_collected / stats.samples_needed) * 100, 100);

  const topFeatures = Object.entries(stats.feature_importance)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="p-5 rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <span className="font-mono text-sm font-bold text-foreground">AI/ML ENGINE</span>
        </div>
        <span className={`font-mono text-xs px-2 py-1 rounded ${
          isActive
            ? "bg-cyber-green/20 text-cyber-green"
            : "bg-cyber-amber/20 text-cyber-amber"
        }`}>
          {isActive ? "● MODEL ACTIVE" : "◐ TRAINING..."}
        </span>
      </div>

      {/* Model info */}
      <div className="mb-4">
        <span className="font-mono text-xs text-muted-foreground">Model: </span>
        <span className="font-mono text-xs text-foreground">{stats.model_type}</span>
      </div>

      {/* Training progress */}
      {!isActive && (
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="font-mono text-xs text-muted-foreground">Training Progress</span>
            <span className="font-mono text-xs text-primary">{stats.samples_collected}/{stats.samples_needed} samples</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded bg-muted/50 text-center">
          <Target className="h-4 w-4 text-cyber-green mx-auto mb-1" />
          <div className="font-mono text-lg font-bold text-cyber-green">{stats.accuracy}%</div>
          <div className="font-mono text-[10px] text-muted-foreground">Accuracy</div>
        </div>
        <div className="p-3 rounded bg-muted/50 text-center">
          <Activity className="h-4 w-4 text-primary mx-auto mb-1" />
          <div className="font-mono text-lg font-bold text-primary">{stats.predictions_made.toLocaleString()}</div>
          <div className="font-mono text-[10px] text-muted-foreground">Predictions</div>
        </div>
        <div className="p-3 rounded bg-muted/50 text-center">
          <Zap className="h-4 w-4 text-cyber-amber mx-auto mb-1" />
          <div className="font-mono text-lg font-bold text-cyber-amber">{stats.anomalies_detected.toLocaleString()}</div>
          <div className="font-mono text-[10px] text-muted-foreground">Anomalies</div>
        </div>
      </div>

      {/* Feature importance */}
      {topFeatures.length > 0 && (
        <div>
          <div className="flex items-center gap-1 mb-2">
            <BarChart3 className="h-3 w-3 text-muted-foreground" />
            <span className="font-mono text-xs text-muted-foreground">Feature Importance</span>
          </div>
          <div className="space-y-1.5">
            {topFeatures.map(([name, value]) => (
              <div key={name} className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground w-28 truncate">{name}</span>
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary/70 rounded-full"
                    style={{ width: `${value * 100}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-foreground w-10 text-right">{(value * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MLStatsCard;
