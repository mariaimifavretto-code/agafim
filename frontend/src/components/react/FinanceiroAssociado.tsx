import React, { useEffect, useState } from 'react';
import { fetchMyPayments, type Payment } from '../../lib/api';

export default function FinanceiroAssociado() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    fetchMyPayments().then(setPayments);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-primary rounded-full"></div>
        <h2 className="text-2xl font-serif font-bold">Histórico de Pagamentos</h2>
      </div>
      
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mês de Referência</th>
              <th>Valor Pago</th>
              <th className="text-right">Comprovante</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center py-8 opacity-50 italic">
                  Nenhum pagamento registrado.
                </td>
              </tr>
            ) : (
              payments.map(p => (
                <tr key={p.id} className="group transition-colors">
                  <td className="font-medium">{p.month}</td>
                  <td className="text-primary font-bold">R$ {p.amount}</td>
                  <td className="text-right">
                    {p.receipt ? (
                      <a 
                        href={p.receipt.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary hover:bg-primary hover:text-black rounded-md text-sm font-bold transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                        Ver PDF
                      </a>
                    ) : (
                      <span className="opacity-30">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-secondary/5 border border-secondary/10 rounded-xl text-sm">
        <p className="flex gap-2">
          <span className="text-secondary font-bold">Nota:</span>
          <span className="opacity-70">Caso haja alguma divergência em seu histórico, por favor entre em contato com a tesouraria.</span>
        </p>
      </div>
    </div>
  );
}
