import { studentStore } from '@/app/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText, Ticket, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function StudentDashboardPage({
  params,
}: {
  params: { studentId: string };
}) {
  const student = studentStore.getById(params.studentId);

  if (!student) {
    notFound();
  }

  const isFeePaid = student.feeStatus === 'Paid';

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">
          Welcome, {student.name}!
        </h1>
        <p className="text-muted-foreground">
          This is your personal examination portal dashboard.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Examination Access</CardTitle>
          <CardDescription>
            Access your exam documents here. Status:
            <span
              className={`font-bold ml-1 ${
                isFeePaid ? 'text-green-600' : 'text-red-600'
              }`}
            >
              Fee {student.feeStatus}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isFeePaid ? (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertTitle>Access Denied</AlertTitle>
              <AlertDescription>
                Your access to the examination form and hall ticket is restricted because your fees are unpaid. Please clear your dues to proceed.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                    <FileText className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-xl font-headline">
                    Preview Form
                  </CardTitle>
                  <CardDescription>
                    Review your examination form details before downloading.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className='w-full'>
                    <Link href={`/student/dashboard/${student.id}/preview`}>
                      View Preview <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                    <Ticket className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-xl font-headline">
                    Hall Ticket
                  </CardTitle>
                  <CardDescription>
                    Generate and download your official hall ticket for the exam.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className='w-full'>
                    <Link href={`/student/dashboard/${student.id}/hall-ticket`}>
                      Generate Hall Ticket <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
