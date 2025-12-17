'use client';

import { Student } from '@/app/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, Printer } from 'lucide-react';
import { Logo } from '../layout/logo';

export function PreviewFormDisplay({ student }: { student: Student }) {

    const handlePrint = () => {
        window.print();
    }

  return (
    <>
      <Card id="printable-area" className="w-full max-w-4xl mx-auto shadow-lg">
        <CardHeader className="text-center bg-muted/30 p-6">
            <div className="flex items-center justify-center mb-4">
                <Logo />
            </div>
          <CardTitle className="text-2xl font-headline">Examination Form Preview</CardTitle>
          <CardDescription>{student.exam}</CardDescription>
        </CardHeader>
        <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm">
            <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">STUDENT NAME</p>
                <p className="text-lg font-medium">{student.name}</p>
            </div>
             <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">STUDENT ID</p>
                <p className="text-lg font-medium">{student.id}</p>
            </div>
             <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">COURSE</p>
                <p className="text-lg font-medium">{student.course}</p>
            </div>
             <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">EXAMINATION</p>
                <p className="text-lg font-medium">{student.exam}</p>
            </div>
             <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">EXAM DATE</p>
                <p className="text-lg font-medium">{new Date(student.examDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
             <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">EXAM TIME</p>
                <p className="text-lg font-medium">{student.examTime}</p>
            </div>
             <div className="space-y-1 md:col-span-2">
                <p className="font-semibold text-muted-foreground">VENUE</p>
                <p className="text-lg font-medium">{student.venue}</p>
            </div>
             <div className="space-y-1 md:col-span-2">
                <p className="font-semibold text-muted-foreground">FEE STATUS</p>
                <p className="text-lg font-medium text-green-600">{student.feeStatus}</p>
            </div>
        </CardContent>
        <CardFooter className='p-6 bg-muted/30'>
            <p className='text-xs text-muted-foreground'>This is a computer-generated document. No signature is required.</p>
        </CardFooter>
      </Card>

      <div className="w-full max-w-4xl mx-auto mt-6 text-center no-print">
        <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print / Download PDF
        </Button>
      </div>
    </>
  );
}
