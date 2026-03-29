'use client';

import { Student } from '@/app/types';
import { User, Calendar } from 'lucide-react';

interface RecentStudentsProps {
  students: Student[];
}

const levelColors = {
  principiante: 'bg-green-100 text-green-700',
  intermedio: 'bg-blue-100 text-blue-700',
  avanzado: 'bg-purple-100 text-purple-700',
};

export default function RecentStudents({ students }: RecentStudentsProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Estudiantes Recientes</h3>
        <p className="text-sm text-gray-500">Últimas inscripciones</p>
      </div>
      <div className="space-y-3">
        {students.map((student) => (
          <div
            key={student.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <User className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {student.name}
              </p>
              <p className="text-xs text-gray-500">
                {student.instrument}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${levelColors[student.level]}`}>
                {student.level}
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar className="w-3 h-3" />
                {new Date(student.enrollmentDate).toLocaleDateString('es-ES')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
