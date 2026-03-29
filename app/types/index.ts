export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  instrument: string;
  level: 'principiante' | 'intermedio' | 'avanzado';
  enrollmentDate: string;
  status: 'active' | 'inactive';
  teacherId: string;
  monthlyFee: number;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string[];
  studentsCount: number;
  active: boolean;
}

export interface Class {
  id: string;
  studentId: string;
  teacherId: string;
  date: string;
  time: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  month: string;
  year: number;
  paid: boolean;
  paidDate?: string;
  dueDate: string;
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  totalTeachers: number;
  totalClasses: number;
  monthlyRevenue: number;
  pendingPayments: number;
  attendanceRate: number;
}

export interface InstrumentStat {
  instrument: string;
  count: number;
  percentage: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  target: number;
}

export interface AttendanceStat {
  date: string;
  present: number;
  absent: number;
  total: number;
}
