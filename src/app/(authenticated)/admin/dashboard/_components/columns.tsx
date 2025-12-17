'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Student } from '@/app/lib/definitions';
import { Switch } from '@/components/ui/switch';
import { updateFeeStatus } from '@/app/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export const columns: ColumnDef<Student>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'id',
    header: 'Student ID',
  },
  {
    accessorKey: 'course',
    header: 'Course',
  },
  {
    accessorKey: 'gpa',
    header: () => <div className="text-right">GPA</div>,
    cell: ({ row }) => {
      const gpa = parseFloat(row.getValue('gpa'));
      return <div className="text-right font-medium">{gpa.toFixed(2)}</div>;
    },
  },
  {
    accessorKey: 'feeStatus',
    header: 'Fee Status',
     cell: ({ row }) => {
      const status = row.getValue('feeStatus') as 'Paid' | 'Unpaid';
      return (
        <Badge variant={status === 'Paid' ? 'default' : 'destructive'} className='bg-green-500 hover:bg-green-600 data-[destructive=true]:bg-red-500 data-[destructive=true]:hover:bg-red-600 text-white' data-destructive={status !== 'Paid'}>
          {status}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-right">Toggle Fee Paid</div>,
    cell: ({ row }) => {
      const student = row.original;
      const { toast } = useToast();

      const handleToggle = async (checked: boolean) => {
        const newStatus = checked ? 'Paid' : 'Unpaid';
        const result = await updateFeeStatus(student.id, newStatus);
        
        if (result.success) {
          toast({
            title: "Success",
            description: `${student.name}'s fee status updated to ${newStatus}.`,
          });
        } else {
          toast({
            variant: "destructive",
            title: "Error",
            description: result.message,
          });
        }
      };

      return (
        <div className="flex justify-end">
          <Switch
            checked={student.feeStatus === 'Paid'}
            onCheckedChange={handleToggle}
            aria-label="Toggle fee status"
          />
        </div>
      );
    },
  },
];
