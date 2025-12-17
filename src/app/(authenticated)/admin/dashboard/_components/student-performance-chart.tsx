'use client';
import { TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Student } from '@/app/lib/definitions';

const chartConfig = {
  gpa: {
    label: 'GPA',
    color: 'hsl(var(--primary))',
  },
};

export function StudentPerformanceChart({ students }: { students: Student[] }) {
  const chartData = students.map((s) => ({
    name: s.name.split(' ')[0],
    gpa: s.gpa,
  }));

  return (
    <div className="h-80 w-full">
      <ChartContainer config={chartConfig} className="w-full h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 20,
              bottom: 5,
              left: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis domain={[0, 10]} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="gpa" fill="var(--color-gpa)" radius={8}>
                <LabelList
                    dataKey="gpa"
                    position="top"
                    offset={8}
                    className="fill-foreground text-sm"
                    formatter={(value: number) => value.toFixed(2)}
                />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
