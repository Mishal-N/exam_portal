import { studentStore } from '@/app/lib/data';
import { notFound, redirect } from 'next/navigation';
import { PreviewFormDisplay } from '@/app/components/student/preview-form-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function FormPreviewPage({
  params,
}: {
  params: { studentId: string };
}) {
  const student = studentStore.getById(params.studentId);

  if (!student) {
    notFound();
  }

  if (student.feeStatus !== 'Paid') {
    redirect(`/student/dashboard/${student.id}`);
  }

  return (
    <div className="container mx-auto">
        <Button asChild variant="ghost" className="mb-4">
            <Link href={`/student/dashboard/${student.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
      <PreviewFormDisplay student={student} />
    </div>
  );
}
