import React, { useEffect, useState } from 'react';
import { fetchPendingFiliations, approveFiliation, fetchMe } from '../../lib/api';

export default function GestaoFiliacoes() {
  const [reqs, setReqs] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function loadData() {
      const user = await fetchMe();
      setIsAdmin(user?.user.roles.includes('diretoria') || user?.user.roles.includes('presidente') || false);
      const data = await fetchPendingFiliations();
      setReqs(data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-sm font-bold uppercase tracking-widest opacity-40">Carregando dados...</p>
      </div>
    );
  }

  if (!isAdmin) return <div className="card text-center py-12 border-red-500/20 bg-red-500/5 text-red-400 font-bold">Acesso negado. Apenas membros da diretoria podem acessar esta página.</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full"></div>
          <div>
            <h2 className="text-3xl font-serif font-bold">Filiações Pendentes</h2>
            <p className="text-sm opacity-50 font-medium">Aprove novos pedidos de filiação de auditores.</p>
          </div>
        </div>
      </div>

      {reqs.length === 0 ? (
        <div className="card text-center py-16 bg-white/5 border-dashed">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 opacity-40">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <h3 className="text-xl font-bold opacity-60">Nenhuma filiação pendente</h3>
          <p className="text-sm opacity-40 mt-2">Todos os pedidos já foram processados.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {reqs.map(r => (
            <div key={r.id} className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-primary/30 transition-all shadow-lg">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{r.fullName}</h3>
                <p className="text-sm opacity-60 font-medium flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  {r.email}
                </p>
              </div>
              <button 
                onClick={() => approveFiliation(r.id).then(() => window.location.reload())} 
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-green-500/10 text-green-400 font-bold uppercase tracking-widest text-xs rounded-full border border-green-500/20 hover:bg-green-500 hover:text-white transition-all w-full md:w-auto"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                Aprovar Filiação
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}