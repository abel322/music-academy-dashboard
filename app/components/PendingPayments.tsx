'use client';

import { Payment, Student } from '@/app/types';
import { AlertCircle, Euro, Calendar } from 'lucide-react';

interface PendingPaymentsProps {
  payments: (Payment & { student?: Student })[];
}

export default function PendingPayments({ payments }: PendingPaymentsProps) {
  const totalPending = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Pagos Pendientes</h3>
          <p className="text-sm text-gray-500">{payments.length} facturas sin pagar</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-rose-600">€{totalPending.toLocaleString('es-ES')}</p>
          <p className="text-xs text-gray-500">Total pendiente</p>
        </div>
      </div>
      <div className="space-y-3">
        {payments.slice(0, 5).map((payment) => (
          <div
            key={payment.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-rose-50/50 border border-rose-100"
          >
            <div className="p-2 rounded-full bg-rose-100">
              <AlertCircle className="w-4 h-4 text-rose-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {payment.student?.name}
              </p>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Calendar className="w-3 h-3" />
                Vence: {new Date(payment.dueDate).toLocaleDateString('es-ES')}
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm font-bold text-rose-600">
              <Euro className="w-4 h-4" />
              {payment.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
