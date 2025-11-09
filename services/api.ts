
import { UserRole, type User, type Student, type Staff, type Course, type Payment, type Result } from '../types';

// --- MOCK DATABASE ---
const mockCourses: Course[] = [
    { id: 'C1', code: 'CSC101', title: 'Intro to Computer Science', unit: 3, department: 'Computer Science', semester: 1 },
    { id: 'C2', code: 'MTH101', title: 'Calculus I', unit: 3, department: 'Mathematics', semester: 1 },
    { id: 'C3', code: 'PHY101', title: 'General Physics', unit: 4, department: 'Physics', semester: 1 },
    { id: 'C4', code: 'CSC202', title: 'Data Structures', unit: 3, department: 'Computer Science', semester: 2 },
];

const mockStudents: Student[] = [
    { id: 'S1', firstName: 'John', lastName: 'Doe', matricNo: 'U2023/1001', department: 'Computer Science', level: 100, registeredCourses: ['C1', 'C2'], payments: ['P1'], results: [{ id: 'R1', studentId: 'S1', courseId: 'CSC101', score: 85, grade: 'A', session: '2022/2023', semester: 1 }], email: 'student@test.com', role: UserRole.STUDENT, name: 'John Doe' },
];

const mockStaff: Staff[] = [
    { id: 'T1', name: 'Dr. Ada Lovelace', staffRole: 'LECTURER', assignedCourses: ['C1', 'C4'], email: 'staff@test.com', role: UserRole.STAFF, },
];

const mockAdmins: Staff[] = [
    { id: 'A1', name: 'Admin User', staffRole: 'ADMIN_ASSISTANT', assignedCourses: [], email: 'admin@test.com', role: UserRole.ADMIN, },
];

const mockPayments: Payment[] = [
    { id: 'P1', studentId: 'S1', amount: 1200, currency: 'USD', status: 'SUCCESS', paymentRef: 'ref123', createdAt: new Date(Date.now() - 86400000).toISOString() },
];

// Combine all users for authentication
const allUsers: (Student | Staff)[] = [...mockStudents, ...mockStaff, ...mockAdmins];

// --- API FUNCTIONS ---
const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const mockLogin = async (email: string, pass: string): Promise<User | null> => {
    await simulateDelay(500);
    // In a real app, 'pass' would be compared against a hashed password.
    const user = allUsers.find(u => u.email === email);
    return user || null;
};

export const mockRegister = async (data: any, role: 'STUDENT' | 'STAFF'): Promise<User | null> => {
    await simulateDelay(500);
    if(role === 'STUDENT') {
        const newStudent: Student = {
            id: `S${mockStudents.length + 1}`,
            matricNo: `U2023/${1001 + mockStudents.length}`,
            name: `${data.firstName} ${data.lastName}`,
            role: UserRole.STUDENT,
            registeredCourses: [], payments: [], results: [],
            ...data
        };
        mockStudents.push(newStudent);
        allUsers.push(newStudent);
        return newStudent;
    }
    // Handle staff registration similarly
    return null;
}

export const getMockUserById = async (id: string, role: UserRole): Promise<User | null> => {
    await simulateDelay(100);
    return allUsers.find(u => u.id === id && u.role === role) || null;
}


export const fetchAdminDashboardData = async () => {
    await simulateDelay(1000);
    return {
        totalStudents: mockStudents.length,
        totalStaff: mockStaff.length,
        totalCourses: mockCourses.length,
        totalPayments: mockPayments.reduce((sum, p) => sum + p.amount, 0),
        recentTransactions: mockPayments.slice(-5).map(p => ({
            id: p.id,
            description: `Payment from ${mockStudents.find(s=>s.id === p.studentId)?.name || 'Unknown'}`,
            detail: `$${p.amount.toFixed(2)} - ${p.status}`,
            time: 'Yesterday'
        })),
        recentRegistrations: mockStudents.slice(-5).map(s => ({
            id: s.id,
            description: `${s.firstName} ${s.lastName}`,
            detail: `${s.department}`,
            time: '2 days ago'
        }))
    };
};

export const getAllCourses = async (): Promise<Course[]> => {
    await simulateDelay(500);
    return mockCourses;
};

export const getStudentCourses = async (studentId: string): Promise<Course[]> => {
    await simulateDelay(500);
    const student = mockStudents.find(s => s.id === studentId);
    if (!student) return [];
    return mockCourses.filter(c => student.registeredCourses.includes(c.id));
};

export const getStaffCourses = async (staffId: string): Promise<Course[]> => {
    await simulateDelay(500);
    const staff = mockStaff.find(s => s.id === staffId);
    if (!staff) return [];
    return mockCourses.filter(c => staff.assignedCourses.includes(c.id));
};

export const enrollCourse = async (studentId: string, courseId: string): Promise<boolean> => {
    await simulateDelay(300);
    console.log(`Student ${studentId} enrolled in ${courseId}`);
    return true;
};

export const dropCourse = async (studentId: string, courseId: string): Promise<boolean> => {
    await simulateDelay(300);
    console.log(`Student ${studentId} dropped ${courseId}`);
    return true;
};

export const getStudentResults = async (studentId: string): Promise<Result[]> => {
    await simulateDelay(700);
    const student = mockStudents.find(s => s.id === studentId);
    return student?.results || [];
};

export const uploadResult = async (data: any): Promise<boolean> => {
    await simulateDelay(800);
    const score = parseInt(data.score, 10);
    let grade: Result['grade'] = 'F';
    if (score >= 80) grade = 'A';
    else if (score >= 70) grade = 'B';
    else if (score >= 60) grade = 'C';
    else if (score >= 50) grade = 'D';
    else if (score >= 40) grade = 'E';

    console.log("Uploading result:", { ...data, grade });
    return true;
}
