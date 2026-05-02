import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-muted-foreground">AI-IDS GUARD © 2026</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">Terms</a>
            <a href="#" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
