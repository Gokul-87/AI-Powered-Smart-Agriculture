import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card py-8">
    <div className="container flex flex-col items-center gap-3 text-center text-sm text-muted-foreground">
      <div className="flex items-center gap-2 font-semibold text-foreground">
        <Leaf className="h-4 w-4 text-primary" />
        PestDetect
      </div>
      <p>AI-powered crop pest detection for smarter, sustainable farming.</p>
      <p className="text-xs">© {new Date().getFullYear()} PestDetect · Built for farmers everywhere</p>
    </div>
  </footer>
);

export default Footer;
