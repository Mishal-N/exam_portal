'use server';

/**
 * @fileOverview Hall ticket generation flow using Genkit.
 *
 * - generateHallTicket - A function that generates a hall ticket for a student.
 * - GenerateHallTicketInput - The input type for the generateHallTicket function.
 * - GenerateHallTicketOutput - The return type for the generateHallTicket function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHallTicketInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  studentId: z.string().describe('The ID of the student.'),
  courseName: z.string().describe('The name of the course.'),
  examName: z.string().describe('The name of the exam.'),
  examDate: z.string().describe('The date of the exam.'),
  examTime: z.string().describe('The time of the exam.'),
  venue: z.string().describe('The venue of the exam.'),
  collegeName: z.string().describe('The name of the college.'),
  collegeLogoDataUri: z
    .string()
    .describe(
      "The college logo as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateHallTicketInput = z.infer<typeof GenerateHallTicketInputSchema>;

const GenerateHallTicketOutputSchema = z.object({
  hallTicketText: z.string().describe('The generated hall ticket text.'),
});
export type GenerateHallTicketOutput = z.infer<typeof GenerateHallTicketOutputSchema>;

export async function generateHallTicket(input: GenerateHallTicketInput): Promise<GenerateHallTicketOutput> {
  return generateHallTicketFlow(input);
}

const generateHallTicketPrompt = ai.definePrompt({
  name: 'generateHallTicketPrompt',
  input: {schema: GenerateHallTicketInputSchema},
  output: {schema: GenerateHallTicketOutputSchema},
  prompt: `
You are an AI assistant tasked with creating an official-looking examination hall ticket.
Generate a well-formatted, professional hall ticket using the details provided. The output should be plain text, suitable for printing.

================================================================================
                            {{{collegeName}}}
                   {{media url=collegeLogoDataUri}}
                      **HALL TICKET - {{{examName}}}**
================================================================================

Please verify the details below.

**STUDENT INFORMATION**
--------------------------------------------------------------------------------
  - STUDENT NAME:   {{{studentName}}}
  - STUDENT ID:     {{{studentId}}}
  - COURSE:         {{{courseName}}}
--------------------------------------------------------------------------------

**EXAMINATION SCHEDULE**
--------------------------------------------------------------------------------
  - EXAM DATE:      {{{examDate}}}
  - EXAM TIME:      {{{examTime}}}
  - VENUE:          {{{venue}}}
--------------------------------------------------------------------------------

                                                [ Affix Passport Size ]
                                                [   Photograph Here   ]
                                                [ (Self-Attested)     ]


                                                _________________________
                                                  Controller of Exams

**IMPORTANT INSTRUCTIONS FOR THE CANDIDATE**

1.  Candidates must carry a printed copy of this hall ticket to the examination center.
2.  Bring your valid college-issued ID card for verification.
3.  Report to the examination venue at least 30 minutes before the scheduled start time.
4.  No electronic devices, including mobile phones, smartwatches, or calculators (unless specified), are permitted inside the examination hall.
5.  Read all instructions on the question paper carefully before you begin answering.
6.  Ensure that your fee dues are cleared; otherwise, you may not be permitted to take the exam.
7.  Do not write anything on the hall ticket except in the designated spaces.

================================================================================
`,
});

const generateHallTicketFlow = ai.defineFlow(
  {
    name: 'generateHallTicketFlow',
    inputSchema: GenerateHallTicketInputSchema,
    outputSchema: GenerateHallTicketOutputSchema,
  },
  async input => {
    const {output} = await generateHallTicketPrompt(input);
    return output!;
  }
);
