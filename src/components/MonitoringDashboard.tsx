import { useState, useEffect, useRef, useCallback } from "react";
import { Switch } from "@/components/ui/switch";
import { Shield, AlertTriangle, CheckCircle, XCircle, Wifi, Link2, Link2Off } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PacketStream from "@/components/PacketStream";
import TrafficChart from "@/components/TrafficChart";
import ThreatChart from "@/components/ThreatChart";
import ProtocolChart from "@/components/ProtocolChart";
import MLStatsCard from "@/components/MLStatsCard";

export interface Packet {
  id: number;
  timestamp: string;
  srcIp: string;
  dstIp: string;
  protocol: string;
  port: number;
  size: number;
  status: "safe" | "suspicious" | "blocked";
  threat?: string;
}

const MonitoringDashboard = () => {
  const [isActive, setIsActive] = useState(false);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [stats, setStats] = useState({ total: 0, safe: 0, suspicious: 0, blocked: 0 });
  const [trafficData, setTrafficData] = useState<{ time: string; packets: number; threats: number }[]>([]);
  const [mlStats, setMlStats] = useState<any>(null);
  const [backendUrl, setBackendUrl] = useState("http://localhost:5000");
  const [inputUrl, setInputUrl] = useState("http://localhost:5000");
  const [connected, setConnected] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const checkConnection = useCallback(async (url: string) => {
    try {
      const res = await fetch(`${url}/api/health`, { signal: AbortSignal.timeout(3000) });
      if (res.ok) {
        setConnected(true);
        setConnectionError("");
        setBackendUrl(url);
        return true;
      }
      throw new Error("Backend not responding");
    } catch {
      setConnected(false);
      setConnectionError("Cannot connect to backend. Make sure ids_backend.py is running.");
      return false;
    }
  }, []);

  const handleConnect = async () => {
    const url = inputUrl.replace(/\/+$/, "");
    const ok = await checkConnection(url);
    if (ok) setBackendUrl(url);
  };

  const fetchData = useCallback(async () => {
    if (!connected) return;
    try {
      const [packetsRes, statsRes, trafficRes, mlRes] = await Promise.all([
        fetch(`${backendUrl}/api/packets`),
        fetch(`${backendUrl}/api/stats`),
        fetch(`${backendUrl}/api/traffic`),
        fetch(`${backendUrl}/api/ml-stats`),
      ]);
      const [packetsData, statsData, trafficDataRes, mlData] = await Promise.all([
        packetsRes.json(),
        statsRes.json(),
        trafficRes.json(),
        mlRes.json(),
      ]);
      setPackets(packetsData);
      setStats(statsData);
      setTrafficData(trafficDataRes);
      setMlStats(mlData);
    } catch {
      setConnected(false);
      setConnectionError("Lost connection to backend.");
    }
  }, [connected, backendUrl]);

  useEffect(() => {
    if (isActive && connected) {
      fetchData();
      intervalRef.current = setInterval(fetchData, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, connected, fetchData]);

  const handleToggle = (checked: boolean) => {
    if (checked && !connected) {
      checkConnection(backendUrl);
    }
    if (!checked) {
      setPackets([]);
      setStats({ total: 0, safe: 0, suspicious: 0, blocked: 0 });
      setTrafficData([]);
      setMlStats(null);
    }
    setIsActive(checked);
  };

  return (
    <section className="py-24 relative grid-bg">
      <div className="container mx-auto px-6">
        {/* Header with toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <div>
            <span className="font-mono text-xs text-primary tracking-widest">LIVE MONITORING</span>
            <h2 className="font-mono text-3xl md:text-4xl font-bold mt-2 text-foreground">
              System Monitor
            </h2>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card">
            <span className="font-mono text-sm text-muted-foreground">MONITORING</span>
            <Switch checked={isActive} onCheckedChange={handleToggle} />
            <span className={`font-mono text-sm font-bold ${isActive && connected ? "text-cyber-green" : "text-muted-foreground"}`}>
              {isActive && connected ? "● ACTIVE" : "○ INACTIVE"}
            </span>
          </div>
        </div>

        {/* Backend connection */}
        <div className="mb-8 p-4 rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 mb-3">
            {connected ? (
              <Link2 className="h-4 w-4 text-cyber-green" />
            ) : (
              <Link2Off className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="font-mono text-xs text-muted-foreground">BACKEND CONNECTION</span>
            {connected && (
              <span className="font-mono text-xs text-cyber-green ml-2">● CONNECTED</span>
            )}
          </div>
          <div className="flex gap-3">
            <Input
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="http://localhost:5000"
              className="font-mono text-sm bg-background border-border"
            />
            <Button onClick={handleConnect} variant="outline" className="font-mono text-xs border-primary/30 text-primary hover:bg-primary/10 shrink-0">
              CONNECT
            </Button>
          </div>
          {connectionError && (
            <p className="font-mono text-xs text-destructive mt-2">{connectionError}</p>
          )}
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Packets", value: stats.total, icon: Wifi, color: "text-primary" },
            { label: "Safe", value: stats.safe, icon: CheckCircle, color: "text-cyber-green" },
            { label: "Suspicious", value: stats.suspicious, icon: AlertTriangle, color: "text-cyber-amber" },
            { label: "Blocked", value: stats.blocked, icon: XCircle, color: "text-cyber-red" },
          ].map((s) => (
            <div key={s.label} className="p-4 rounded-lg border border-border bg-card flex items-center gap-3">
              <s.icon className={`h-5 w-5 ${s.color}`} />
              <div>
                <div className={`font-mono text-2xl font-bold ${s.color}`}>{s.value.toLocaleString()}</div>
                <div className="font-mono text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {!isActive || !connected ? (
          <div className="text-center py-20 border border-border rounded-lg bg-card/50">
            <Shield className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="font-mono text-muted-foreground">
              {!connected
                ? "Connect to backend first. Run ids_backend.py on your machine."
                : "Monitoring inactive. Toggle on to start analysis."}
            </p>
          </div>
        ) : (
          <>
            {/* ML Stats Card */}
            {mlStats && (
              <div className="mb-8">
                <MLStatsCard stats={mlStats} />
              </div>
            )}

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <TrafficChart data={trafficData} />
              <ThreatChart packets={packets} />
            </div>
            <div className="mb-8">
              <ProtocolChart packets={packets} />
            </div>

            {/* Packet stream */}
            <PacketStream packets={packets} />
          </>
        )}
      </div>
    </section>
  );
};

export default MonitoringDashboard;
