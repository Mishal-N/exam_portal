'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { admins, studentStore } from './data';

/* ---------------------------------------------------
   Types
--------------------------------------------------- */

type AuthState = {
  message?: string;
  success: boolean;
};

/* ---------------------------------------------------
   Schemas
--------------------------------------------------- */

const studentLoginSchema = z.object({
  id: z.string().min(1, 'ID is required.'),
  password: z.string().min(1, 'Password is required.'),
});

const adminLoginSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

/* ---------------------------------------------------
   Student Authentication
--------------------------------------------------- */

export async function authenticateStudent(
  _prevState: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  const validated = studentLoginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validated.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  const { id, password } = validated.data;
  const student = studentStore.getById(id);

  if (!student || student.password !== password) {
    return { success: false, message: 'Invalid credentials.' };
  }

  const sessionData = {
    id: student.id,
    name: student.name,
    role: 'student',
  };

  (await cookies()).set('auth-session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/',
  });

  redirect(`/student/dashboard/${student.id}`);
}

/* ---------------------------------------------------
   Admin Authentication
--------------------------------------------------- */

export async function authenticateAdmin(
  _prevState: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  const validated = adminLoginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validated.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  const { email, password } = validated.data;
  const admin = admins.find((a) => a.email === email);

  if (!admin || admin.password !== password) {
    return { success: false, message: 'Invalid credentials.' };
  }

  const sessionData = {
    id: admin.id,
    email: admin.email,
    role: 'admin',
  };

  (await cookies()).set('auth-session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/',
  });

  redirect('/admin/dashboard');
}

/* ---------------------------------------------------
   Logout (FIXED)
--------------------------------------------------- */

export async function logout() {
  const cookieStore = cookies();

  // Delete session cookie
  (await
    // Delete session cookie
    cookieStore).delete('auth-session');

  // Optional: clear other auth-related cookies if any
  // cookieStore.delete('role');

  redirect('/role'); // 👈 redirect to role selection page
}

/* ---------------------------------------------------
   Update Fee Status (Admin)
--------------------------------------------------- */

export async function updateFeeStatus(
  studentId: string,
  newStatus: 'Paid' | 'Unpaid'
) {
  try {
    const updatedStudent = studentStore.updateFeeStatus(
      studentId,
      newStatus
    );

    if (!updatedStudent) {
      return { success: false, message: 'Student not found.' };
    }

    revalidatePath('/admin/dashboard');
    revalidatePath(`/student/dashboard/${studentId}`);

    return { success: true, message: 'Fee status updated successfully.' };
  } catch {
    return { success: false, message: 'Failed to update fee status.' };
  }
}
