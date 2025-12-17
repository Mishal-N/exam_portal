'use server';

import { studentStore } from '@/app/lib/data';
import { notFound, redirect } from 'next/navigation';
import { HallTicketDisplay } from '@/app/components/student/hall-ticket-display';
import { generateHallTicket } from '@/ai/flows/generate-hall-ticket';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Suspense } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cookies } from 'next/headers';

async function imageToDataUri(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        Cookie: cookies().toString(),
      },
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const blob = await response.blob();
    const buffer = Buffer.from(await blob.arrayBuffer());
    const dataUri = `data:${blob.type};base64,${buffer.toString('base64')}`;
    return dataUri;
  } catch (error) {
    console.error("Error converting image to data URI:", error);
    // Return a fallback or empty string if you can't fetch the image.
    return "";
  }
}

async function HallTicketGenerator({ studentId }: { studentId: string }) {
    const student = studentStore.getById(studentId);
    if (!student) notFound();

    const logoImage = PlaceHolderImages.find((img) => img.id === 'college-logo');
    const logoDataUri = logoImage ? await imageToDataUri(logoImage.imageUrl) : '';

    const hallTicketInput = {
        studentName: student.name,
        studentId: student.id,
        courseName: student.course,
        examName: student.exam,
        examDate: new Date(student.examDate).toLocaleDateString('en-GB'), // DD/MM/YYYY
        examTime: student.examTime,
        venue: student.venue,
        collegeName: "Mohamed Sathak AJ College of Engineering",
        collegeLogoDataUri: logoDataUri,
    };
    
    const hallTicketOutput = await generateHallTicket(hallTicketInput);

    return <HallTicketDisplay hallTicketText={hallTicketOutput.hallTicketText} />;
}


export default function HallTicketPage({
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
        <Button asChild variant="ghost" className="mb-4 no-print">
            <Link href={`/student/dashboard/${student.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
      <Suspense fallback={
        <Card className="w-full max-w-4xl mx-auto shadow-lg">
          <CardContent className="h-96 flex flex-col items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-4"/>
            <p className="text-muted-foreground font-medium">Generating your hall ticket...</p>
            <p className="text-sm text-muted-foreground/80">This may take a moment.</p>
          </CardContent>
        </Card>
      }>
        <HallTicketGenerator studentId={params.studentId} />
      </Suspense>
    </div>
  );
}
