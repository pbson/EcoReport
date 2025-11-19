import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { ComponentBreakdown } from "@/components/dashboard/ComponentBreakdown";
import { PageLoadTimeline } from "@/components/dashboard/PageLoadTimeline";
import { NetworkTable } from "@/components/dashboard/NetworkTable";
import { ResourceDonut } from "@/components/dashboard/ResourceDonut";
import badgeImage from '@assets/generated_images/3D_Glass_Sustainability_Badge_8a6fd05d.png';

export default function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground font-sans selection:bg-primary/20">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(46,156,114,0.5)]">
              <div className="h-4 w-4 bg-background rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight leading-none text-lg">GreenReport</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Sustainable Web Metrics</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Target: www.green-coding.io
            </div>
            <img src={badgeImage} alt="Certified" className="h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(46,156,114,0.3)] hover:scale-110 transition-transform duration-300 cursor-pointer" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8 animate-in-up">
        
        {/* Section 1: Overview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold font-display tracking-tight">Impact Overview</h2>
            <div className="text-sm text-muted-foreground font-mono">Scan ID: #8X92-L09</div>
          </div>
          <OverviewCards />
        </section>

        {/* Section 2: Architecture Breakdown */}
        <section>
           <h2 className="text-xl font-bold font-display tracking-tight mb-4">System Breakdown</h2>
           <ComponentBreakdown />
        </section>

        {/* Section 3: Detailed Analysis Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
             <div>
               <h2 className="text-xl font-bold font-display tracking-tight mb-4">Performance Timeline</h2>
               <PageLoadTimeline />
             </div>
             <div>
               <h2 className="text-xl font-bold font-display tracking-tight mb-4">Network Activity</h2>
               <NetworkTable />
             </div>
           </div>
           
           <div className="lg:col-span-1">
              <h2 className="text-xl font-bold font-display tracking-tight mb-4">Asset Composition</h2>
              <ResourceDonut />
              
              {/* Recommendation Card */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-2">Optimization Tip</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Your font assets are larger than recommended. Consider using system fonts or subsetting your webfonts to reduce initial load impact.
                </p>
                <button className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors flex items-center gap-1">
                  View Action Plan &rarr;
                </button>
              </div>
           </div>
        </section>

      </main>

      <footer className="border-t border-white/5 mt-12 py-8 bg-black/20">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          <p>© 2025 GreenReport. Built for a sustainable digital future.</p>
        </div>
      </footer>
    </div>
  );
}
