'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '@/app/components/Sidebar';
import StatCard from '@/app/components/StatCard';
import {
  Users,
  GraduationCap,
  Calendar,
  CreditCard,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import {
  getDashboardStats,
  getInstrumentStats,
  getMonthlyRevenue,
  getAttendanceStats,
  getRecentStudents,
  getUpcomingClasses,
  getPendingPayments,
} from '@/app/lib/data';

// Dynamic imports para componentes con gráficas
const RevenueChart = dynamic(() => import('@/app/components/RevenueChart'), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />,
});

const InstrumentChart = dynamic(() => import('@/app/components/InstrumentChart'), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />,
});

const AttendanceChart = dynamic(() => import('@/app/components/AttendanceChart'), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />,
});

const RecentStudents = dynamic(() => import('@/app/components/RecentStudents'), {
  loading: () => <div className="h-80 bg-gray-100 rounded-xl animate-pulse" />,
});

const UpcomingClasses = dynamic(() => import('@/app/components/UpcomingClasses'), {
  loading: () => <div className="h-80 bg-gray-100 rounded-xl animate-pulse" />,
});

const PendingPayments = dynamic(() => import('@/app/components/PendingPayments'), {
  loading: () => <div className="h-80 bg-gray-100 rounded-xl animate-pulse" />,
});

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = getDashboardStats();
  const instrumentStats = getInstrumentStats();
  const monthlyRevenue = getMonthlyRevenue();
  const attendanceStats = getAttendanceStats();
  const recentStudents = getRecentStudents();
  const upcomingClasses = getUpcomingClasses();
  const pendingPayments = getPendingPayments();

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">
                Bienvenido de vuelta, aquí está el resumen de tu academia
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-500">Fecha actual</p>
                <p className="font-semibold text-gray-900">
                  {mounted ? new Date().toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }) : '---'}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Estudiantes"
              value={mounted ? stats.totalStudents : '...'}
              subtitle={mounted ? `${stats.activeStudents} activos` : ''}
              trend={12}
              trendLabel="vs mes anterior"
              icon={Users}
              color="blue"
            />
            <StatCard
              title="Total Profesores"
              value={mounted ? stats.totalTeachers : '...'}
              subtitle="Todos activos"
              trend={8}
              trendLabel="vs mes anterior"
              icon={GraduationCap}
              color="purple"
            />
            <StatCard
              title="Clases este Mes"
              value={mounted ? stats.totalClasses : '...'}
              subtitle="Programadas"
              trend={5}
              trendLabel="vs mes anterior"
              icon={Calendar}
              color="cyan"
            />
            <StatCard
              title="Ingresos del Mes"
              value={mounted ? `€${stats.monthlyRevenue.toLocaleString('es-ES')}` : '...'}
              subtitle={mounted ? `€${stats.pendingPayments.toLocaleString('es-ES')} pendientes` : ''}
              trend={15}
              trendLabel="vs mes anterior"
              icon={CreditCard}
              color="green"
            />
          </div>

          {/* Additional Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Tasa de Asistencia"
              value={mounted ? `${stats.attendanceRate}%` : '...'}
              subtitle="Promedio últimos 7 días"
              icon={CheckCircle}
              color="green"
            />
            <StatCard
              title="Tasa de Crecimiento"
              value={mounted ? "23%" : "..."}
              subtitle="Nuevos estudiantes"
              trend={23}
              trendLabel="vs año anterior"
              icon={TrendingUp}
              color="orange"
            />
            <StatCard
              title="Pagos Pendientes"
              value={mounted ? pendingPayments.length : '...'}
              subtitle="Facturas sin cobrar"
              icon={AlertCircle}
              color="red"
            />
          </div>

          {mounted && (
            <>
              {/* Charts Row 1 */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
                <RevenueChart data={monthlyRevenue} />
                <InstrumentChart data={instrumentStats} />
              </div>

              {/* Charts Row 2 */}
              <div className="mb-8">
                <AttendanceChart data={attendanceStats} />
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <RecentStudents students={recentStudents} />
                <UpcomingClasses classes={upcomingClasses} />
                <PendingPayments payments={pendingPayments} />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
