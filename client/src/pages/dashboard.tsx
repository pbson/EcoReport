import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { ComponentBreakdown } from "@/components/dashboard/ComponentBreakdown";
import { PageLoadTimeline } from "@/components/dashboard/PageLoadTimeline";
import { ResourceIntelligence } from "@/components/dashboard/ResourceIntelligence";
import badgeImage from '@assets/generated_images/3D_Glass_Sustainability_Badge_8a6fd05d.png';
import { Calendar, ChevronRight, Home, LayoutDashboard } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground font-sans selection:bg-primary/20 pb-20">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Brand */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_rgba(46,156,114,0.4)] group-hover:shadow-[0_0_25px_rgba(46,156,114,0.6)] transition-all duration-300">
                <div className="h-4 w-4 bg-background rounded-md rotate-45 group-hover:rotate-90 transition-transform duration-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold tracking-tight leading-none text-lg text-foreground group-hover:text-primary transition-colors">GreenReport</span>
                <span className="text-[9px] text-muted-foreground uppercase tracking-[0.2em]">Sustainable Web Metrics</span>
              </div>
            </div>

            {/* Navigation / Breadcrumbs */}
            <nav className="hidden md:flex items-center gap-2 pl-6 border-l border-white/10">
               <div className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  <Home className="h-3 w-3" />
                  <span>Home</span>
               </div>
               <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
               <div className="flex items-center gap-1 text-xs font-medium text-foreground bg-white/5 px-2 py-1 rounded-md">
                  <LayoutDashboard className="h-3 w-3" />
                  <span>Project Dashboard</span>
               </div>
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Date Selector */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">Nov 19, 2025</span>
            </div>

            {/* Target Indicator */}
            <div className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/5 text-xs text-muted-foreground hover:border-primary/20 transition-colors">
              <div className="flex items-center gap-2">
                 <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                 </span>
                 <span className="font-mono opacity-60">Target:</span>
                 <span className="font-bold text-foreground">www.green-coding.io</span>
              </div>
            </div>

            <img src={badgeImage} alt="Certified" className="h-10 w-10 object-contain drop-shadow-[0_0_15px_rgba(46,156,114,0.4)] hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(46,156,114,0.6)] transition-all duration-500 cursor-pointer" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 space-y-10 animate-in-up">
        
        {/* Section 1: Overview */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
               <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">Impact Overview</h2>
               <p className="text-sm text-muted-foreground mt-1">Real-time sustainability analysis of your digital footprint.</p>
            </div>
            <div className="text-xs font-mono text-muted-foreground bg-white/5 px-3 py-1 rounded border border-white/5">
               Scan ID: <span className="text-primary">#8X92-L09</span>
            </div>
          </div>
          <OverviewCards />
        </section>

        {/* Section 2: Architecture Breakdown */}
        <section>
           <div className="flex items-center gap-3 mb-6">
             <h2 className="text-xl font-bold font-display tracking-tight">System Breakdown</h2>
             <div className="h-[1px] flex-1 bg-white/5"></div>
           </div>
           <ComponentBreakdown />
        </section>

        {/* Section 3: Detailed Analysis Grid */}
        <section className="space-y-8">
           <div>
             <div className="flex items-center gap-3 mb-6">
               <h2 className="text-xl font-bold font-display tracking-tight">Performance Timeline</h2>
               <div className="h-[1px] flex-1 bg-white/5"></div>
             </div>
             <PageLoadTimeline />
           </div>

           <div>
             <div className="flex items-center gap-3 mb-6">
               <h2 className="text-xl font-bold font-display tracking-tight">Resource Architecture</h2>
               <div className="h-[1px] flex-1 bg-white/5"></div>
             </div>
             <ResourceIntelligence />
           </div>
        </section>

      </main>

      <footer className="border-t border-white/5 mt-12 py-12 bg-black/20 backdrop-blur-md">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
             <div className="flex items-center gap-2 font-display font-bold text-lg">
                <span className="text-primary">GreenReport</span>
                <span className="text-muted-foreground">.io</span>
             </div>
             <p className="text-xs text-muted-foreground max-w-[300px]">
                Empowering developers to build a more sustainable web through transparent metrics and actionable insights.
             </p>
          </div>
          <div className="flex gap-8 text-xs text-muted-foreground">
             <a href="#" className="hover:text-primary transition-colors">Documentation</a>
             <a href="#" className="hover:text-primary transition-colors">Methodology</a>
             <a href="#" className="hover:text-primary transition-colors">API Access</a>
             <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
