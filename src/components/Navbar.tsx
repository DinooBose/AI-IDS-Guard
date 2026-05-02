import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <span className="font-mono text-sm font-bold text-foreground">AI-IDS GUARD</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">FEATURES</a>
          <a href="#monitoring" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">MONITORING</a>
          <a href="#docs" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">DOCS</a>
        </div>
        <Button size="sm" className="font-mono text-xs">
          GET STARTED
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
