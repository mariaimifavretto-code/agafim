import React, { useEffect, useState } from 'react';
import { fetchPendingFiliations, approveFiliation, fetchMe } from '../../lib/api';

export default function GestaoFiliacoes() {
  const [reqs, setReqs] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  
  useEffect(() => {
    fetchMe().then(user => setIsAdmin(user?.user.roles.includes('diretoria') || user?.user.roles.includes('presidente') || false));
    fetchPendingFiliations().then(setReqs);
  }, []);

  if (!isAdmin) return <p className="text-red-400">Acesso negado.</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Filiações Pendentes</h2>
      {reqs.map(r => (
        <div key={r.id} className="card p-4 flex justify-between">
          <span>{r.fullName} ({r.email})</span>
          <button onClick={() => approveFiliation(r.id).then(() => window.location.reload())} className="bg-green-600 px-3 py-1 rounded">Aprovar</button>
        </div>
      ))}
    </div>
  );
}