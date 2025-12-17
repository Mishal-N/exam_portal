import Link from 'next/link';
import { ArrowRight, ShieldCheck, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/app/components/layout/logo';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-background to-blue-200 dark:to-blue-950">
      <div className="flex flex-col items-center justify-center w-full max-w-md">
        <Logo />
        <Card className="w-full mt-8 rounded-xl shadow-2xl glass-card">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-headline font-semibold text-foreground/80 mb-6">
              Select Your Role to Login
            </h2>
            <div className="flex flex-col gap-4">
              <Button asChild size="lg" className="w-full justify-between transition-transform duration-300 hover:scale-105">
                <Link href="/login/admin">
                  <div className='flex items-center'>
                    <ShieldCheck className="mr-2 h-5 w-5" />
                    <span className="font-semibold">Admin Login</span>
                  </div>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full justify-between transition-transform duration-300 hover:scale-105">
                <Link href="/login/student">
                  <div className='flex items-center'>
                    <User className="mr-2 h-5 w-5" />
                    <span className="font-semibold">Student Login</span>
                  </div>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
