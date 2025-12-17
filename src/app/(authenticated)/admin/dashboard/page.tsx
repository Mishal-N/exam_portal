import { studentStore } from '@/app/lib/data';
import { columns } from './_components/columns';
import { StudentTable } from './_components/student-table';
import { List } from 'lucide-react';

export default function AdminDashboardPage() {
  const students = studentStore.getAll();

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center gap-2 mb-6">
        <List className="h-6 w-6" />
        <h1 className="text-3xl font-headline font-bold">Student Management</h1>
      </div>
      <p className="text-muted-foreground mb-8">
        View and manage student fee statuses. Changes are saved automatically.
      </p>
      <StudentTable columns={columns} data={students} />
    </div>
  );
}
