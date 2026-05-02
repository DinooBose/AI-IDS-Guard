import type { Packet } from "./MonitoringDashboard";

const statusColors: Record<string, string> = {
  safe: "text-cyber-green",
  suspicious: "text-cyber-amber",
  blocked: "text-cyber-red",
};

const statusBg: Record<string, string> = {
  safe: "bg-cyber-green/10",
  suspicious: "bg-cyber-amber/10",
  blocked: "bg-cyber-red/10",
};

const PacketStream = ({ packets }: { packets: Packet[] }) => {
  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse-glow" />
        <span className="font-mono text-xs text-muted-foreground">PACKET STREAM — LIVE</span>
        <span className="ml-auto font-mono text-xs text-muted-foreground">{packets.length} packets</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border">
              {["Time", "Source IP", "Dest IP", "Protocol", "Port", "Size", "Status", "Threat"].map((h) => (
                <th key={h} className="px-4 py-2 font-mono text-xs text-muted-foreground font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packets.slice(0, 50).map((pkt) => (
              <tr key={pkt.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{pkt.timestamp}</td>
                <td className="px-4 py-2 font-mono text-xs text-foreground">{pkt.srcIp}</td>
                <td className="px-4 py-2 font-mono text-xs text-foreground">{pkt.dstIp}</td>
                <td className="px-4 py-2 font-mono text-xs text-primary">{pkt.protocol}</td>
                <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{pkt.port}</td>
                <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{pkt.size}B</td>
                <td className="px-4 py-2">
                  <span className={`font-mono text-xs px-2 py-0.5 rounded ${statusColors[pkt.status]} ${statusBg[pkt.status]}`}>
                    {pkt.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-2 font-mono text-xs text-cyber-red">{pkt.threat || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PacketStream;
