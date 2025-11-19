import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Zap, Trophy, ArrowUpRight } from "lucide-react";

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      <Card className="glass-card border-l-4 border-l-primary">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground font-mono">
            Total CO2e
          </CardTitle>
          <Leaf className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-display tracking-tight">911.36 <span className="text-lg font-normal text-muted-foreground">g</span></div>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="text-primary inline-flex items-center gap-0.5">
              <ArrowUpRight className="h-3 w-3" /> 12%
            </span> from last scan
          </p>
        </CardContent>
      </Card>

      <Card className="glass-card border-l-4 border-l-accent">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground font-mono">
            Energy Consumption
          </CardTitle>
          <Zap className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-display tracking-tight">1.15 <span className="text-lg font-normal text-muted-foreground">kWh</span></div>
          <p className="text-xs text-muted-foreground mt-1">
            Equivalent to 2 hours of streaming
          </p>
        </CardContent>
      </Card>

      <Card className="glass-card border-l-4 border-l-emerald-600 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-24 w-24 bg-primary/10 blur-2xl -mr-6 -mt-6 pointer-events-none"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground font-mono">
            Sustainability Rating
          </CardTitle>
          <Trophy className="h-4 w-4 text-emerald-500" />
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold font-display text-primary drop-shadow-[0_0_10px_rgba(46,156,114,0.3)]">A+</div>
            <div className="flex gap-1 ml-2">
              {['A', 'B', 'C', 'D', 'E', 'F'].map((grade) => (
                <div 
                  key={grade} 
                  className={`h-1.5 w-4 rounded-full ${grade === 'A' ? 'bg-primary shadow-[0_0_8px_hsl(var(--primary))]' : 'bg-muted/30'}`}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Top 5% of scanned sites
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
