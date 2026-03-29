import { Student, Teacher, Class, Payment, DashboardStats, InstrumentStat, MonthlyRevenue, AttendanceStat } from '@/app/types';

// Estudiantes de ejemplo
export const students: Student[] = [
  { id: '1', name: 'Ana García', email: 'ana@email.com', phone: '555-0101', instrument: 'Piano', level: 'intermedio', enrollmentDate: '2023-09-01', status: 'active', teacherId: '1', monthlyFee: 150 },
  { id: '2', name: 'Carlos López', email: 'carlos@email.com', phone: '555-0102', instrument: 'Guitarra', level: 'principiante', enrollmentDate: '2024-01-15', status: 'active', teacherId: '2', monthlyFee: 120 },
  { id: '3', name: 'María Rodríguez', email: 'maria@email.com', phone: '555-0103', instrument: 'Violín', level: 'avanzado', enrollmentDate: '2023-06-20', status: 'active', teacherId: '3', monthlyFee: 180 },
  { id: '4', name: 'Juan Martínez', email: 'juan@email.com', phone: '555-0104', instrument: 'Batería', level: 'intermedio', enrollmentDate: '2024-02-10', status: 'active', teacherId: '4', monthlyFee: 140 },
  { id: '5', name: 'Laura Sánchez', email: 'laura@email.com', phone: '555-0105', instrument: 'Piano', level: 'principiante', enrollmentDate: '2024-03-01', status: 'active', teacherId: '1', monthlyFee: 150 },
  { id: '6', name: 'Pedro Fernández', email: 'pedro@email.com', phone: '555-0106', instrument: 'Guitarra', level: 'intermedio', enrollmentDate: '2023-11-05', status: 'inactive', teacherId: '2', monthlyFee: 120 },
  { id: '7', name: 'Lucía Torres', email: 'lucia@email.com', phone: '555-0107', instrument: 'Canto', level: 'avanzado', enrollmentDate: '2023-08-12', status: 'active', teacherId: '5', monthlyFee: 160 },
  { id: '8', name: 'Diego Ruiz', email: 'diego@email.com', phone: '555-0108', instrument: 'Saxofón', level: 'intermedio', enrollmentDate: '2024-01-20', status: 'active', teacherId: '6', monthlyFee: 170 },
  { id: '9', name: 'Sofía Vargas', email: 'sofia@email.com', phone: '555-0109', instrument: 'Piano', level: 'principiante', enrollmentDate: '2024-03-15', status: 'active', teacherId: '1', monthlyFee: 150 },
  { id: '10', name: 'Miguel Castro', email: 'miguel@email.com', phone: '555-0110', instrument: 'Guitarra', level: 'avanzado', enrollmentDate: '2023-07-08', status: 'active', teacherId: '2', monthlyFee: 120 },
];

// Profesores de ejemplo
export const teachers: Teacher[] = [
  { id: '1', name: 'Roberto Silva', email: 'roberto@academy.com', phone: '555-1001', specialty: ['Piano', 'Teoría Musical'], studentsCount: 3, active: true },
  { id: '2', name: 'Elena Vázquez', email: 'elena@academy.com', phone: '555-1002', specialty: ['Guitarra', 'Ukelele'], studentsCount: 3, active: true },
  { id: '3', name: 'Andrés Morales', email: 'andres@academy.com', phone: '555-1003', specialty: ['Violín', 'Viola'], studentsCount: 1, active: true },
  { id: '4', name: 'Carmen Ortega', email: 'carmen@academy.com', phone: '555-1004', specialty: ['Batería', 'Percusión'], studentsCount: 1, active: true },
  { id: '5', name: 'Julia Ramos', email: 'julia@academy.com', phone: '555-1005', specialty: ['Canto', 'Técnica Vocal'], studentsCount: 1, active: true },
  { id: '6', name: 'Fernando Luna', email: 'fernando@academy.com', phone: '555-1006', specialty: ['Saxofón', 'Clarinete'], studentsCount: 1, active: true },
];

// Función auxiliar para obtener números aleatorios deterministas basándose en una semilla
// Esto asegura que los datos generados sean los mismos en el servidor y en el cliente, evitando errores de hidratación.
const createRandom = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

// Clases de ejemplo (últimas 30 días)
export const generateClasses = (): Class[] => {
  const classes: Class[] = [];
  const today = new Date('2024-03-20'); // Usar una fecha fija para estabilidad
  const random = createRandom(1);

  for (let i = 0; i < 90; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    students.forEach(student => {
      if (random() > 0.3) {
        const hour = 9 + Math.floor(random() * 10);
        const status = i < 7
          ? (random() > 0.2 ? 'completed' : 'cancelled')
          : 'scheduled';

        classes.push({
          id: `class-${i}-${student.id}`,
          studentId: student.id,
          teacherId: student.teacherId,
          date: date.toISOString().split('T')[0],
          time: `${hour}:00`,
          duration: 60,
          status: status as Class['status'],
        });
      }
    });
  }

  return classes;
};

// Pagos de ejemplo
export const generatePayments = (): Payment[] => {
  const payments: Payment[] = [];
  const random = createRandom(2);
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  students.forEach(student => {
    months.forEach((month, index) => {
      const isPaid = index < 2 || (index === 2 && random() > 0.3);
      payments.push({
        id: `pay-${student.id}-${2024}-${index}`,
        studentId: student.id,
        amount: student.monthlyFee,
        month,
        year: 2024,
        paid: isPaid,
        paidDate: isPaid ? `2024-${String(index + 1).padStart(2, '0')}-05` : undefined,
        dueDate: `2024-${String(index + 1).padStart(2, '0')}-10`,
      });
    });
  });

  return payments;
};

// Estadísticas del dashboard
export const getDashboardStats = (): DashboardStats => {
  const classes = generateClasses();
  const payments = generatePayments();

  const activeStudents = students.filter(s => s.status === 'active').length;
  const completedClasses = classes.filter(c => c.status === 'completed').length;
  const presentClasses = classes.filter(c => c.status === 'completed').length;
  const monthlyRevenue = payments
    .filter(p => p.paid && p.month === 'Mar')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = payments
    .filter(p => !p.paid && p.month === 'Mar')
    .reduce((sum, p) => sum + p.amount, 0);

  return {
    totalStudents: students.length,
    activeStudents,
    totalTeachers: teachers.length,
    totalClasses: classes.length,
    monthlyRevenue,
    pendingPayments,
    attendanceRate: Math.round((presentClasses / (completedClasses + classes.filter(c => c.status === 'cancelled').length)) * 100),
  };
};

// Estadísticas por instrumento
export const getInstrumentStats = (): InstrumentStat[] => {
  const instrumentCounts = students.reduce((acc, student) => {
    acc[student.instrument] = (acc[student.instrument] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const total = students.length;

  return Object.entries(instrumentCounts)
    .map(([instrument, count]) => ({
      instrument,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
};

// Ingresos mensuales
export const getMonthlyRevenue = (): MonthlyRevenue[] => {
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
  const payments = generatePayments();

  return months.map(month => {
    const revenue = payments
      .filter(p => p.paid && p.month === month)
      .reduce((sum, p) => sum + p.amount, 0);

    return {
      month,
      revenue,
      target: 3000,
    };
  });
};

// Estadísticas de asistencia (últimos 7 días)
export const getAttendanceStats = (): AttendanceStat[] => {
  const classes = generateClasses();
  const today = new Date('2024-03-20');
  const stats: AttendanceStat[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const dayClasses = classes.filter(c => c.date === dateStr);
    const present = dayClasses.filter(c => c.status === 'completed').length;
    const absent = dayClasses.filter(c => c.status === 'cancelled').length;

    stats.push({
      date: date.toLocaleDateString('es-ES', { weekday: 'short' }),
      present,
      absent,
      total: dayClasses.length,
    });
  }

  return stats;
};

// Estudiantes recientes
export const getRecentStudents = () => {
  return students
    .sort((a, b) => new Date(b.enrollmentDate).getTime() - new Date(a.enrollmentDate).getTime())
    .slice(0, 5);
};

// Próximas clases
export const getUpcomingClasses = () => {
  const classes = generateClasses();
  const today = new Date('2024-03-20').toISOString().split('T')[0];

  return classes
    .filter(c => c.date >= today && c.status === 'scheduled')
    .slice(0, 5)
    .map(c => ({
      ...c,
      student: students.find(s => s.id === c.studentId),
      teacher: teachers.find(t => t.id === c.teacherId),
    }));
};

// Pagos pendientes
export const getPendingPayments = () => {
  const payments = generatePayments();

  return payments
    .filter(p => !p.paid && p.month === 'Mar')
    .map(p => ({
      ...p,
      student: students.find(s => s.id === p.studentId),
    }));
};
