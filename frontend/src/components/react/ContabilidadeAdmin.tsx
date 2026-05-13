import React, { useEffect, useState } from 'react';
import { fetchAccounting, type Accounting, fetchMe } from '../../lib/api';

export default function ContabilidadeAdmin() {
  const [data, setData] = useState<Accounting[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const user = await fetchMe();
      setIsAdmin(user?.user.roles.includes('diretoria') || user?.user.roles.includes('presidente') || false);
      const accData = await fetchAccounting();
      setData(accData);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-sm font-bold uppercase tracking-widest opacity-40">Carregando livro caixa...</p>
      </div>
    );
  }

  if (!isAdmin) return <div className="card text-center py-12 border-red-500/20 bg-red-500/5 text-red-400 font-bold">Acesso negado. Apenas membros da diretoria podem acessar esta página.</div>;

  const totalIncome = data.filter(i => i.type === 'Income').reduce((a, b) => a + b.amount, 0);
  const totalExpense = data.filter(i => i.type === 'Expense').reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full"></div>
          <div>
            <h2 className="text-3xl font-serif font-bold">Livro Caixa</h2>
            <p className="text-sm opacity-50 font-medium">Gestão contábil e transparência da associação.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-green-500/5 border border-green-500/20 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-green-400 opacity-80">Receitas</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-green-500 opacity-50"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
          </div>
          <p className="text-3xl font-bold text-green-400">R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
        
        <div className="card bg-red-500/5 border border-red-500/20 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-red-400 opacity-80">Despesas</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-red-500 opacity-50"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>
          </div>
          <p className="text-3xl font-bold text-red-400">R$ {totalExpense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
        
        <div className={`card p-6 flex flex-col justify-between border ${balance >= 0 ? 'bg-primary/5 border-primary/20' : 'bg-red-500/5 border-red-500/20'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-sm font-black uppercase tracking-widest opacity-80 ${balance >= 0 ? 'text-primary' : 'text-red-400'}`}>Saldo Atual</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className={`${balance >= 0 ? 'text-primary' : 'text-red-500'} opacity-50`}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-primary' : 'text-red-400'}`}>
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <div className="data-table-wrapper mt-8">
        <table className="data-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Categoria</th>
              <th>Descrição</th>
              <th className="text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-8 opacity-50 italic">
                  Nenhum lançamento contábil registrado.
                </td>
              </tr>
            ) : (
              data.map(item => (
                <tr key={item.id} className="group transition-colors">
                  <td className="font-medium opacity-80">{new Date(item.date).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs font-bold uppercase tracking-wider opacity-70">
                      {item.category}
                    </span>
                  </td>
                  <td className="opacity-90">{item.description}</td>
                  <td className={`text-right font-bold ${item.type === 'Income' ? 'text-green-400' : 'text-red-400'}`}>
                    {item.type === 'Income' ? '+' : '-'} R$ {item.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}