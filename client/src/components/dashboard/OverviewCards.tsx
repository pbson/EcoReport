import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Zap, Trophy, ArrowUpRight, Info, TrendingUp } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function OverviewCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3 mb-8">
      {/* Card 1: CO2e */}
      <Card className="glass-card border-l-4 border-l-primary group hover:-translate-y-1 transition-transform duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
            Total Emissions
          </CardTitle>
          <div className="p-2 rounded-md bg-primary/10 text-primary">
            <Leaf className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-1 mt-2">
            <div className="text-4xl font-bold font-display tracking-tight text-foreground">911.36</div>
            <span className="text-lg font-normal text-muted-foreground">g</span>
          </div>
          
          {/* Micro-chart visualization */}
          <div className="h-8 w-full mt-3 flex items-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
            {[30, 45, 35, 60, 50, 70, 55, 80].map((h, i) => (
              <div key={i} className="flex-1 bg-primary/30 rounded-t-sm hover:bg-primary transition-colors" style={{ height: `${h}%` }}></div>
            ))}
          </div>
          
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
            <p className="text-[10px] text-muted-foreground">
              <span className="text-primary font-bold inline-flex items-center gap-0.5">
                <ArrowUpRight className="h-3 w-3" /> 12%
              </span> vs last month
            </p>
            <div className="text-[10px] font-mono text-muted-foreground">target: 800g</div>
          </div>
        </CardContent>
      </Card>

      {/* Card 2: Energy */}
      <Card className="glass-card border-l-4 border-l-accent group hover:-translate-y-1 transition-transform duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-accent transition-colors">
            Energy Usage
          </CardTitle>
          <div className="p-2 rounded-md bg-accent/10 text-accent">
            <Zap className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-1 mt-2">
            <div className="text-4xl font-bold font-display tracking-tight text-foreground">1.15</div>
            <span className="text-lg font-normal text-muted-foreground">kWh</span>
          </div>

          {/* Progress Bar Visualization */}
          <div className="mt-4 space-y-1.5">
             <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Efficiency</span>
                <span>85%</span>
             </div>
             <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent/50 to-accent w-[85%] rounded-full"></div>
             </div>
          </div>

          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5">
             <Info className="h-3 w-3 text-muted-foreground" />
             <p className="text-[10px] text-muted-foreground">
               Equivalent to 2 hours of streaming
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Card 3: Rating */}
      <Card className="glass-card border-l-4 border-l-emerald-500 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
        <div className="absolute right-0 top-0 h-32 w-32 bg-emerald-500/10 blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-emerald-400 transition-colors">
            Global Rating
          </CardTitle>
          <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-500">
            <Trophy className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mt-2">
            <div className="text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-emerald-600 drop-shadow-sm">A+</div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-foreground">Exceptional</div>
              <div className="text-[10px] text-muted-foreground">Top 5% of sites</div>
            </div>
          </div>

          <div className="flex gap-1 mt-5">
            {['A+', 'A', 'B', 'C', 'D', 'E'].map((grade) => (
              <Tooltip key={grade}>
                <TooltipTrigger asChild>
                  <div 
                    className={`h-2 flex-1 rounded-full cursor-help transition-all duration-300 ${grade === 'A+' ? 'bg-emerald-500 shadow-[0_0_10px_hsl(var(--primary))] scale-110' : 'bg-white/10 hover:bg-white/20'}`}
                  />
                </TooltipTrigger>
                <TooltipContent>Grade {grade}</TooltipContent>
              </Tooltip>
            ))}
          </div>
          
          <div className="mt-3 pt-3 border-t border-white/5 text-[10px] text-muted-foreground flex items-center gap-1">
             <TrendingUp className="h-3 w-3 text-emerald-500" />
             Improved from B+ last week
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
