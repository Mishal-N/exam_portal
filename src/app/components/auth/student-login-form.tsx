'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { authenticateStudent } from '@/app/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, Loader2, User } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';

export function StudentLoginForm() {
  const [state, dispatch] = useActionState(authenticateStudent, undefined);

  return (
    <Card className="w-full rounded-xl shadow-2xl glass-card">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-2xl">Student Login</CardTitle>
        <CardDescription>Access your dashboard</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="id">Student ID</Label>
            <Input id="id" name="id" placeholder="e.g., STU001" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required />
          </div>

           {state && !state.success && state.message && (
            <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          
          <LoginButton />
        </form>
         <Button variant="link" asChild className="mt-4 w-full">
            <Link href="/">Back to Home</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <User className="mr-2 h-4 w-4" />
      )}
      <span>{pending ? 'Signing In...' : 'Sign In'}</span>
    </Button>
  );
}
