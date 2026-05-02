import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "$50",
    period: "/mo",
    description: "For small teams & startups",
    features: ["Up to 100 nodes", "Basic anomaly detection", "Email alerts", "7-day log retention", "Community support"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$200",
    period: "/mo",
    description: "For growing businesses",
    features: ["Up to 1,000 nodes", "Advanced ML models", "Real-time dashboard", "90-day log retention", "API & firewall integration", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$500",
    period: "/mo",
    description: "For large organizations",
    features: ["Unlimited nodes", "Custom ML training", "Dedicated SOC dashboard", "1-year log retention", "Full API access", "24/7 dedicated support", "Compliance reports"],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section className="py-24 relative grid-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary tracking-widest">PRICING</span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold mt-3 text-foreground">
            SaaS Subscription Plans
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Scale your security infrastructure with transparent, predictable pricing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-6 rounded-lg border transition-all duration-300 ${
                tier.highlighted
                  ? "border-primary/40 bg-card glow-primary"
                  : "border-border bg-card hover:border-primary/20"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground font-mono text-xs font-semibold">
                  RECOMMENDED
                </div>
              )}
              <h3 className="font-mono text-lg font-bold text-foreground">{tier.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{tier.description}</p>
              <div className="mt-4 mb-6">
                <span className="font-mono text-4xl font-bold text-primary">{tier.price}</span>
                <span className="text-muted-foreground text-sm">{tier.period}/user</span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-cyber-green flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full font-mono text-sm ${
                  tier.highlighted ? "glow-primary" : ""
                }`}
                variant={tier.highlighted ? "default" : "outline"}
              >
                GET STARTED
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
