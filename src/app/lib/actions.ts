'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { admins, studentStore } from './data';

const loginSchema = z.object({
  id: z.string().min(1, 'ID is required.'),
  password: z.string().min(1, 'Password is required.'),
});

type AuthState = {
  message?: string;
  success: boolean;
};

export async function authenticateStudent(
  prevState: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      success: false,
    };
  }

  const { id, password } = validatedFields.data;
  const student = studentStore.getById(id);

  if (!student || student.password !== password) {
    return {
      message: 'Invalid credentials. Please try again.',
      success: false,
    };
  }

  const sessionData = {
    id: student.id,
    name: student.name,
    role: 'student',
  };

  cookies().set('auth-session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/',
  });
  
  redirect(`/student/dashboard/${student.id}`);
}


export async function authenticateAdmin(
  prevState: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
    const adminLoginSchema = z.object({
        email: z.string().email('Invalid email address.'),
        password: z.string().min(1, 'Password is required.'),
    });

  const validatedFields = adminLoginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      success: false,
    };
  }

  const { email, password } = validatedFields.data;
  const admin = admins.find((a) => a.email === email);

  if (!admin || admin.password !== password) {
    return {
      message: 'Invalid credentials. Please try again.',
      success: false,
    };
  }

  const sessionData = {
    id: admin.id,
    email: admin.email,
    role: 'admin',
  };

  cookies().set('auth-session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/',
  });

  redirect('/admin/dashboard');
}

export async function logout() {
  cookies().delete('auth-session');
  redirect('/');
}

export async function updateFeeStatus(studentId: string, newStatus: 'Paid' | 'Unpaid') {
  try {
    const updatedStudent = studentStore.updateFeeStatus(studentId, newStatus);
    if (updatedStudent) {
      revalidatePath('/admin/dashboard');
      revalidatePath(`/student/dashboard/${studentId}`);
      return { success: true, message: 'Fee status updated successfully.' };
    }
    return { success: false, message: 'Student not found.' };
  } catch (error) {
    return { success: false, message: 'Failed to update fee status.' };
  }
}
