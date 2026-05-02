import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { Packet } from "./MonitoringDashboard";

const COLORS = ["hsl(160, 100%, 45%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 55%)"];

const ThreatChart = ({ packets }: { packets: Packet[] }) => {
  const safe = packets.filter((p) => p.status === "safe").length;
  const suspicious = packets.filter((p) => p.status === "suspicious").length;
  const blocked = packets.filter((p) => p.status === "blocked").length;

  const data = [
    { name: "Safe", value: safe },
    { name: "Suspicious", value: suspicious },
    { name: "Blocked", value: blocked },
  ].filter((d) => d.value > 0);

  return (
    <div className="border border-border rounded-lg bg-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="font-mono text-xs text-muted-foreground">THREAT DISTRIBUTION</span>
      </div>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-[250px] text-muted-foreground font-mono text-sm">
          Waiting for data...
        </div>
      ) : (
        <div className="flex items-center gap-6">
          <ResponsiveContainer width="60%" height={250}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(222, 40%, 8%)",
                  border: "1px solid hsl(222, 30%, 16%)",
                  borderRadius: 8,
                  fontFamily: "JetBrains Mono",
                  fontSize: 11,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {[
              { label: "Safe", color: "bg-cyber-green", value: safe },
              { label: "Suspicious", color: "bg-cyber-amber", value: suspicious },
              { label: "Blocked", color: "bg-cyber-red", value: blocked },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-sm ${item.color}`} />
                <span className="font-mono text-xs text-muted-foreground">{item.label}</span>
                <span className="font-mono text-xs text-foreground font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatChart;
