import { Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Animated scan line */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 h-32 bg-gradient-to-b from-primary/5 to-transparent animate-scan" />
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse-glow" />
          <span className="font-mono text-sm text-primary">SYSTEM ACTIVE — ALL NODES MONITORED</span>
        </div>

        <h1 className="font-mono text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="text-foreground">AI-IDS</span>{" "}
          <span className="text-primary glow-text">Guard</span>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-4 font-light">
          Next-gen intrusion detection powered by adaptive machine learning.
          Detect zero-day threats before they breach your network.
        </p>

        <p className="text-primary/70 font-mono text-sm mb-10">
          95%+ accuracy · 70% fewer false positives · Real-time analysis
        </p>

        <div className="mb-20" />

        {/* Threat visualization */}
        <div className="max-w-4xl mx-auto border border-primary/10 rounded-lg bg-card/50 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-muted-foreground">LIVE THREAT MONITOR</span>
            <span className="ml-auto font-mono text-xs text-cyber-green">● OPERATIONAL</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Packets Analyzed", value: "2.4M", sub: "/sec" },
              { label: "Threats Blocked", value: "1,247", sub: "today" },
              { label: "Uptime", value: "99.97", sub: "%" },
              { label: "Avg Response", value: "< 3", sub: "ms" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 rounded border border-border bg-background/50">
                <div className="font-mono text-2xl font-bold text-primary">
                  {stat.value}
                  <span className="text-sm text-muted-foreground">{stat.sub}</span>
                </div>
                <div className="font-mono text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
