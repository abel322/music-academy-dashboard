'use client';

import { Clock, User, Music } from 'lucide-react';
import { Class, Student, Teacher } from '@/app/types';

interface UpcomingClassesProps {
  classes: (Class & { student?: Student; teacher?: Teacher })[];
}

export default function UpcomingClasses({ classes }: UpcomingClassesProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Próximas Clases</h3>
        <p className="text-sm text-gray-500">Hoy y mañana</p>
      </div>
      <div className="space-y-3">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="p-3 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm font-medium text-gray-900">
                    {cls.student?.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Music className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-600">
                    {cls.student?.instrument} · {cls.teacher?.name}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm font-medium text-indigo-600">
                <Clock className="w-4 h-4" />
                {cls.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
