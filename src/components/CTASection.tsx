import { Shield } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center border border-primary/20 rounded-lg p-12 bg-card/50 backdrop-blur-sm border-glow">
          <Shield className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-4">
            Secure Your Network Today
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            AI-IDS Guard provides next-generation intrusion detection powered by adaptive machine learning. Real-time threat analysis for your network infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
