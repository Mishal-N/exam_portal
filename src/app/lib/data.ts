import { Student, Admin } from './definitions';

export const students: Student[] = [
  {
    id: 'STU001',
    name: 'John Doe',
    course: 'Computer Science',
    exam: 'Semester V Examination',
    examDate: '2024-10-25',
    examTime: '10:00 AM - 01:00 PM',
    venue: 'Hall A, Main Building',
    feeStatus: 'Paid',
    gpa: 8.5,
    password: 'password123',
  },
  {
    id: 'STU002',
    name: 'Jane Smith',
    course: 'Mechanical Engineering',
    exam: 'Semester V Examination',
    examDate: '2024-10-26',
    examTime: '10:00 AM - 01:00 PM',
    venue: 'Hall B, Main Building',
    feeStatus: 'Unpaid',
    gpa: 7.8,
    password: 'password123',
  },
  {
    id: 'STU003',
    name: 'Peter Jones',
    course: 'Electrical Engineering',
    exam: 'Semester V Examination',
    examDate: '2024-10-27',
    examTime: '10:00 AM - 01:00 PM',
    venue: 'Hall C, Main Building',
    feeStatus: 'Paid',
    gpa: 9.1,
    password: 'password123',
  },
  {
    id: 'STU004',
    name: 'Mary Johnson',
    course: 'Civil Engineering',
    exam: 'Semester V Examination',
    examDate: '2024-10-28',
    examTime: '10:00 AM - 01:00 PM',
    venue: 'Hall D, Main Building',
    feeStatus: 'Unpaid',
    gpa: 8.2,
    password: 'password123',
  },
];

export const admins: Admin[] = [
  {
    id: 'ADM001',
    email: 'admin@sathak.ac.in',
    password: 'adminpassword',
  },
];

// In a real app, you would use a database.
// This is a mutable store for demonstration purposes.
export const studentStore = {
  data: [...students],
  
  updateFeeStatus(studentId: string, newStatus: 'Paid' | 'Unpaid') {
    const studentIndex = this.data.findIndex(s => s.id === studentId);
    if (studentIndex !== -1) {
      this.data[studentIndex].feeStatus = newStatus;
      return this.data[studentIndex];
    }
    return null;
  },

  getAll() {
    return this.data;
  },

  getById(studentId: string) {
    return this.data.find(s => s.id === studentId);
  }
};
