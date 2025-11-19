import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Scripts', value: 400, color: 'hsl(var(--primary))' },
  { name: 'Images', value: 300, color: 'hsl(var(--accent))' },
  { name: 'Fonts', value: 100, color: '#38bdf8' }, // Sky blue
  { name: 'Styles', value: 100, color: '#fbbf24' }, // Amber
  { name: 'Other', value: 50, color: 'hsl(var(--muted))' },
];

export function ResourceDonut() {
  return (
    <Card className="glass-panel h-full">
      <CardHeader>
        <CardTitle className="text-lg">Resource Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full relative">
           <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-2xl font-bold font-display">0.43</span>
              <span className="text-xs text-muted-foreground">MB Total</span>
           </div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--foreground))'
                }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
