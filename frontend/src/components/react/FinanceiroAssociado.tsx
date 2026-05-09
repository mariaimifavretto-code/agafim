import React, { useEffect, useState } from 'react';
import { fetchMyPayments, type Payment } from '../../lib/api';

export default function FinanceiroAssociado() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    fetchMyPayments().then(setPayments);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Histórico de Pagamentos</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-2">Mês</th>
            <th className="p-2">Valor</th>
            <th className="p-2">Comprovante</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(p => (
            <tr key={p.id} className="border-b border-gray-700">
              <td className="p-2">{p.month}</td>
              <td className="p-2">R$ {p.amount}</td>
              <td className="p-2">{p.receipt ? <a href={p.receipt.url} className="text-blue-400">Ver</a> : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
