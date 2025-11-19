import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Laptop, Server, Globe, Cpu, Monitor, Database, HardDrive, CloudLightning, Share2, Layers } from "lucide-react";

export function ComponentBreakdown() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      {/* Frontend Column */}
      <div className="lg:col-span-5 space-y-4 relative">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-[pulse_3s_infinite]"></div>
            <h3 className="text-xs font-mono text-primary/80 uppercase tracking-widest">Client Side</h3>
          </div>
          <div className="text-[10px] font-mono text-muted-foreground bg-white/5 px-2 py-0.5 rounded">ID: FE-01</div>
        </div>
        
        <Card className="glass-panel h-full relative border-t-2 border-t-primary/50 overflow-hidden group">
          {/* Background decorative grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
          
          <CardHeader className="relative z-10 pb-2">
            <CardTitle className="flex items-center gap-3 text-lg font-display">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <Laptop className="h-4 w-4 text-primary" />
              </div>
              Browser Execution
            </CardTitle>
          </CardHeader>
          
          <CardContent className="relative z-10 space-y-6 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-primary/20 transition-colors group/metric">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-2">
                  <CloudLightning className="h-3 w-3" />
                  CO2e
                </div>
                <div className="text-2xl font-bold text-foreground font-display tracking-tight group-hover/metric:text-primary transition-colors">
                  780.38 <span className="text-xs text-muted-foreground font-normal">g</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-accent/20 transition-colors group/metric">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-2">
                  <ZapIcon className="h-3 w-3" />
                  Energy
                </div>
                <div className="text-2xl font-bold text-foreground font-display tracking-tight group-hover/metric:text-accent transition-colors">
                  888.87 <span className="text-xs text-muted-foreground font-normal">Wh</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground"><Cpu className="h-3 w-3 text-primary" /> CPU Processing</span>
                  <span className="font-mono text-foreground">230.76 Wh</span>
                </div>
                <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary/80 to-primary w-[35%] shadow-[0_0_10px_hsl(var(--primary))]"></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground"><Monitor className="h-3 w-3 text-accent" /> Display Power</span>
                  <span className="font-mono text-foreground">545.21 Wh</span>
                </div>
                <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-accent/80 to-accent w-[65%] shadow-[0_0_10px_hsl(var(--accent))]"></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground"><Database className="h-3 w-3 text-blue-400" /> Memory Access</span>
                  <span className="font-mono text-foreground">1.0 Wh</span>
                </div>
                <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-400 to-blue-300 w-[2%]"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network Connector Column */}
      <div className="lg:col-span-2 flex flex-col justify-center relative py-8 lg:py-0">
        {/* Visual Connection Lines */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-primary/30 via-accent/50 to-secondary/30 -z-10 transform -translate-y-1/2"></div>
        <div className="hidden lg:block absolute top-1/2 left-0 w-2 h-2 rounded-full bg-primary -translate-y-1/2 -translate-x-1 shadow-[0_0_10px_hsl(var(--primary))]"></div>
        <div className="hidden lg:block absolute top-1/2 right-0 w-2 h-2 rounded-full bg-secondary -translate-y-1/2 translate-x-1"></div>
        
        {/* Flow Animation Particles */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-full pointer-events-none overflow-hidden">
           <div className="absolute top-1/2 left-0 w-1 h-1 bg-white rounded-full animate-[moveRight_3s_linear_infinite] shadow-[0_0_5px_white]"></div>
           <div className="absolute top-1/2 left-0 w-1 h-1 bg-white rounded-full animate-[moveRight_3s_linear_infinite_1.5s] shadow-[0_0_5px_white]"></div>
        </div>

        <Card className="glass-card z-10 border border-accent/20 shadow-[0_0_30px_rgba(201,242,111,0.05)] backdrop-blur-xl">
          <CardHeader className="py-3 px-0 text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accent">
              <Globe className="h-3 w-3" />
              Transfer
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4 px-2 text-center space-y-3">
             <div className="relative">
                <div className="text-xl font-bold font-display tracking-tight">130.98 <span className="text-[10px] font-normal text-muted-foreground">g</span></div>
                <div className="h-[1px] w-12 bg-accent/20 mx-auto my-2"></div>
                <div className="text-xs text-muted-foreground font-mono">265.14 Wh</div>
             </div>
             <div className="flex justify-center gap-1">
               {[1,2,3,4].map(i => (
                 <div key={i} className={`w-1 h-1 rounded-full ${i <= 2 ? 'bg-accent animate-pulse' : 'bg-accent/20'}`}></div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Backend Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-mono text-muted-foreground bg-white/5 px-2 py-0.5 rounded">ID: BE-99</div>
          <div className="flex items-center gap-2">
             <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Server Side</h3>
             <div className="h-1.5 w-1.5 rounded-full bg-secondary"></div>
          </div>
        </div>

        <Card className="glass-panel h-full border-t-2 border-t-secondary overflow-hidden relative group cursor-not-allowed">
          {/* Diagonal Stripe Pattern for Restricted Area */}
          <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#ffffff_10px,#ffffff_11px)]"></div>
          
          <CardHeader className="relative z-10 pb-2 opacity-50">
            <CardTitle className="flex items-center gap-3 text-lg font-display">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <Server className="h-4 w-4 text-muted-foreground" />
              </div>
              Backend Infrastructure
            </CardTitle>
          </CardHeader>
          
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[3px] p-6 text-center transition-all duration-500 group-hover:backdrop-blur-[5px] group-hover:bg-black/70">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
              <Layers className="h-8 w-8 text-muted-foreground" />
            </div>
            <h4 className="font-display font-bold text-lg text-white mb-2 tracking-tight">Metrics Locked</h4>
            <p className="text-xs text-muted-foreground mb-6 max-w-[240px] leading-relaxed">
              Deep server profiling requires an authenticated connection to your cloud provider.
            </p>
            <button className="group/btn relative px-6 py-2 bg-transparent overflow-hidden rounded-lg border border-white/20 transition-all hover:border-primary/50">
              <div className="absolute inset-0 w-0 bg-primary/10 transition-all duration-[250ms] ease-out group-hover/btn:w-full"></div>
              <span className="relative text-xs font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <Share2 className="h-3 w-3" /> Connect Provider
              </span>
            </button>
          </div>
          
          <CardContent className="relative z-10 opacity-20 blur-sm">
             {/* Mock content to look like it's there but hidden */}
             <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-20 bg-white/10 rounded-xl"></div>
                  <div className="h-20 bg-white/10 rounded-xl"></div>
                </div>
                <div className="space-y-3">
                   <div className="h-4 w-2/3 bg-white/10 rounded"></div>
                   <div className="h-2 w-full bg-white/5 rounded"></div>
                   <div className="h-4 w-1/2 bg-white/10 rounded mt-4"></div>
                   <div className="h-2 w-full bg-white/5 rounded"></div>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}
