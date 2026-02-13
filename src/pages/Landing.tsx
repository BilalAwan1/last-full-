import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BarChart3, Users, TrendingUp } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="mx-auto w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-6">
            <BarChart3 className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Welcome to <span className="text-primary">Lead Management System</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Manage and track your leads efficiently with a modern, intuitive dashboard.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="gradient-primary text-primary-foreground px-8 text-base hover:opacity-90 transition-opacity">
              <Link to="/signup">Sign Up</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-8 text-base">
              <Link to="/login">Login</Link>
            </Button>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-muted-foreground">
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-primary" /> Contact Management
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-primary" /> Pipeline Tracking
            </div>
            <div className="flex items-center gap-2 text-sm">
              <BarChart3 className="w-4 h-4 text-primary" /> Real-time Analytics
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>© 2026 Lead Management System</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
