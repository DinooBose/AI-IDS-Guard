import { Brain, Wifi, Shield, BarChart3, Cloud, Cpu } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Adaptive ML Engine",
    description: "LSTM & Random Forest models that auto-learn from your traffic patterns, evolving with new threats.",
  },
  {
    icon: Wifi,
    title: "Real-Time Packet Analysis",
    description: "Deep packet inspection using Scapy with sub-3ms detection latency on high-throughput networks.",
  },
  {
    icon: Shield,
    title: "Zero-Day Protection",
    description: "Anomaly-based detection identifies novel attack vectors that signature-based systems miss entirely.",
  },
  {
    icon: BarChart3,
    title: "Smart Alerting",
    description: "Context-aware alerts reduce false positives by 70% compared to traditional rule-based IDS.",
  },
  {
    icon: Cloud,
    title: "Cloud Dashboard",
    description: "Centralized monitoring with real-time alerts, forensic reports, and compliance audit trails.",
  },
  {
    icon: Cpu,
    title: "Edge & IoT Ready",
    description: "Lightweight inference models optimized for edge deployment on resource-constrained devices.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary tracking-widest">CAPABILITIES</span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold mt-3 text-foreground">
            Intelligent Defense Stack
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Built on TensorFlow/PyTorch with enterprise-grade reliability, deployed on AWS/GCP.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-lg border border-border bg-card hover:border-glow transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-mono text-sm font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
