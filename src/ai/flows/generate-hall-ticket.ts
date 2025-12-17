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
  prompt: `Generate a hall ticket for the following student:

College Name: {{{collegeName}}}
College Logo: {{media url=collegeLogoDataUri}}
Student Name: {{{studentName}}}
Student ID: {{{studentId}}}
Course Name: {{{courseName}}}
Exam Name: {{{examName}}}
Exam Date: {{{examDate}}}
Exam Time: {{{examTime}}}
Venue: {{{venue}}}

Important Instructions:
1. Please bring your college ID card.
2. Report to the venue 15 minutes before the exam time.
3. No electronic devices are allowed inside the exam hall.
4. Ensure all dues are cleared before the exam.
5. Affix a passport size photograph at the designated space.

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
