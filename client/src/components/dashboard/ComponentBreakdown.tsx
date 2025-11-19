import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Laptop, Server, Globe, Cpu, Monitor, Database, HardDrive } from "lucide-react";

export function ComponentBreakdown() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      {/* Frontend Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Frontend Client</h3>
        </div>
        
        <Card className="glass-panel h-full relative border-t-4 border-t-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Laptop className="h-5 w-5 text-primary" />
              Client-Side Execution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                <div className="text-xs text-muted-foreground font-mono">CO2e</div>
                <div className="text-2xl font-bold text-foreground">780.38 <span className="text-sm text-muted-foreground font-normal">g</span></div>
              </div>
              <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                <div className="text-xs text-muted-foreground font-mono">Energy</div>
                <div className="text-2xl font-bold text-foreground">888.87 <span className="text-sm text-muted-foreground font-normal">Wh</span></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2"><Cpu className="h-3 w-3 text-primary" /> CPU Load</span>
                <span className="font-mono">230.76 Wh</span>
              </div>
              <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[35%]"></div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2"><Monitor className="h-3 w-3 text-accent" /> Screen Energy</span>
                <span className="font-mono">545.21 Wh</span>
              </div>
              <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[65%]"></div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2"><Database className="h-3 w-3 text-blue-400" /> Memory</span>
                <span className="font-mono">1.0 Wh</span>
              </div>
              <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 w-[1%]"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network Connector Column */}
      <div className="lg:col-span-2 flex flex-col justify-center relative py-8 lg:py-0">
        {/* Visual Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-primary/50 via-accent/50 to-secondary/50 -z-10 transform -translate-y-1/2"></div>
        
        <Card className="glass-card z-10 border border-accent/20 shadow-[0_0_30px_rgba(201,242,111,0.1)]">
          <CardHeader className="py-3">
            <CardTitle className="flex items-center justify-center gap-2 text-sm font-mono">
              <Globe className="h-4 w-4 text-accent" />
              Network Transfer
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4 text-center">
             <div className="text-xl font-bold">130.98 <span className="text-sm font-normal text-muted-foreground">g</span></div>
             <div className="text-xs text-muted-foreground mt-1">265.14 Wh</div>
          </CardContent>
        </Card>
      </div>

      {/* Backend Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center gap-2 mb-2 lg:justify-end">
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Server Backend</h3>
          <div className="h-2 w-2 rounded-full bg-secondary animate-pulse"></div>
        </div>

        <Card className="glass-panel h-full border-t-4 border-t-secondary opacity-60 hover:opacity-100 transition-opacity cursor-pointer group relative overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-20 group-hover:bg-black/40 transition-all">
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                <Server className="h-6 w-6 text-white/50" />
              </div>
              <h4 className="font-medium text-white mb-2">Backend Metrics Restricted</h4>
              <p className="text-xs text-muted-foreground mb-4 max-w-[200px] mx-auto">Access full server-side energy profiling by connecting your cloud provider.</p>
              <button className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary text-xs font-mono rounded-md border border-primary/20 transition-colors">
                Connect Provider
              </button>
            </div>
          </div>
          
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <HardDrive className="h-5 w-5" />
              Server Processing
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="h-20 w-full bg-secondary/10 rounded animate-pulse"></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
