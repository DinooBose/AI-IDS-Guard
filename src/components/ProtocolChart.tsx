import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Packet } from "./MonitoringDashboard";

const ProtocolChart = ({ packets }: { packets: Packet[] }) => {
  const protocolCounts: Record<string, number> = {};
  packets.forEach((p) => {
    protocolCounts[p.protocol] = (protocolCounts[p.protocol] || 0) + 1;
  });

  const data = Object.entries(protocolCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return (
    <div className="border border-border rounded-lg bg-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="font-mono text-xs text-muted-foreground">PROTOCOL BREAKDOWN</span>
      </div>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-[200px] text-muted-foreground font-mono text-sm">
          Waiting for data...
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)", fontFamily: "JetBrains Mono" }} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)", fontFamily: "JetBrains Mono" }} />
            <Tooltip
              contentStyle={{
                background: "hsl(222, 40%, 8%)",
                border: "1px solid hsl(222, 30%, 16%)",
                borderRadius: 8,
                fontFamily: "JetBrains Mono",
                fontSize: 11,
              }}
            />
            <Bar dataKey="count" fill="hsl(187, 100%, 50%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ProtocolChart;
