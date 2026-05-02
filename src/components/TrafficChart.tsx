import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface TrafficChartProps {
  data: { time: string; packets: number; threats: number }[];
}

const TrafficChart = ({ data }: TrafficChartProps) => {
  return (
    <div className="border border-border rounded-lg bg-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="font-mono text-xs text-muted-foreground">TRAFFIC OVER TIME</span>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPackets" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(215, 20%, 55%)", fontFamily: "JetBrains Mono" }} />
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
          <Area type="monotone" dataKey="packets" stroke="hsl(187, 100%, 50%)" fill="url(#colorPackets)" strokeWidth={2} />
          <Area type="monotone" dataKey="threats" stroke="hsl(0, 72%, 55%)" fill="url(#colorThreats)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficChart;
