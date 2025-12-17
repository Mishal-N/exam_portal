import { studentStore } from '@/app/lib/data';
import { columns } from './_components/columns';
import { StudentTable } from './_components/student-table';
import { BarChart, List } from 'lucide-react';
import { StudentPerformanceChart } from './_components/student-performance-chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AdminDashboardPage() {
  const students = studentStore.getAll();

  return (
    <div className="container mx-auto py-10 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to the administrative overview panel.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart className="h-6 w-6" />
            <CardTitle>Student Performance</CardTitle>
          </div>
          <CardDescription>
            A visual overview of current student Grade Point Averages (GPA).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StudentPerformanceChart students={students} />
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <List className="h-6 w-6" />
            <CardTitle>Student Management</CardTitle>
          </div>
          <CardDescription>
            View and manage student fee statuses. Changes are saved automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StudentTable columns={columns} data={students} />
        </CardContent>
      </Card>
    </div>
  );
}
