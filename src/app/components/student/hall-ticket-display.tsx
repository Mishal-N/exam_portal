'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Printer } from 'lucide-react';

export function HallTicketDisplay({ hallTicketText }: { hallTicketText: string }) {

    const handlePrint = () => {
        window.print();
    }

    return (
        <>
            <Card id="printable-area" className="w-full max-w-4xl mx-auto shadow-lg">
                <CardContent className="p-8">
                    <pre className="whitespace-pre-wrap font-body text-sm leading-relaxed">
                        {hallTicketText}
                    </pre>
                </CardContent>
            </Card>

            <div className="w-full max-w-4xl mx-auto mt-6 text-center no-print">
                <Button onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print / Download Hall Ticket
                </Button>
            </div>
        </>
    );
}
