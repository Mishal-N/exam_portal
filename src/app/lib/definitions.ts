export type Student = {
  id: string;
  name: string;
  course: string;
  exam: string;
  examDate: string;
  examTime: string;
  venue: string;
  feeStatus: 'Paid' | 'Unpaid';
  gpa: number;
  password?: string;
};

export type Admin = {
  id: string;
  email: string;
  password?: string;
};
