
export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  STUDENT = 'STUDENT',
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Student extends User {
  firstName: string;
  lastName: string;
  matricNo: string;
  department: string;
  level: number;
  registeredCourses: string[]; 
  payments: string[];
  results: Result[];
}

export interface Staff extends User {
  role: UserRole.STAFF | UserRole.ADMIN;
  staffRole: 'LECTURER' | 'BURSAR' | 'ADMIN_ASSISTANT';
  assignedCourses: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  unit: number;
  department: string;
  semester: number;
  assignedStaff?: string;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  paymentRef: string;
  invoiceUrl?: string;
  createdAt: string;
}

export interface Result {
  id: string;
  studentId: string;
  courseId: string;
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  session: string;
  semester: number;
}
