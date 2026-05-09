import React, { useEffect, useState } from 'react';
import { fetchAccounting, type Accounting, fetchMe } from '../../lib/api';

export default function ContabilidadeAdmin() {
  const [data, setData] = useState<Accounting[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchMe().then(user => setIsAdmin(user?.user.roles.includes('diretoria') || user?.user.roles.includes('presidente') || false));
    fetchAccounting().then(setData);
  }, []);

  if (!isAdmin) return <p className="text-red-400">Acesso negado.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Livro Caixa</h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-4">Receita: R$ {data.filter(i => i.type === 'Income').reduce((a, b) => a + b.amount, 0)}</div>
        <div className="card p-4">Despesa: R$ {data.filter(i => i.type === 'Expense').reduce((a, b) => a + b.amount, 0)}</div>
        <div className="card p-4">Saldo: R$ {data.reduce((a, b) => a + (b.type === 'Income' ? b.amount : -b.amount), 0)}</div>
      </div>
    </div>
  );
}