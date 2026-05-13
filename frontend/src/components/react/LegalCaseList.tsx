import React, { useEffect, useState } from 'react';
import { fetchLegalCases, type LegalCase } from '../../lib/api';

export default function LegalCaseList() {
  const [cases, setCases] = useState<LegalCase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await fetchLegalCases();
      setCases(data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-sm font-bold uppercase tracking-widest opacity-40">Carregando processos...</p>
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <div className="card text-center py-16 bg-white/5 border-dashed">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 opacity-40">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </div>
        <h3 className="text-xl font-bold opacity-60">Nenhum caso jurídico encontrado</h3>
        <p className="text-sm opacity-40 mt-2">Não há processos registrados para a sua região no momento.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      {cases.map((c) => (
        <div key={c.id} className="group flex flex-col h-full p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-primary/30 transition-all shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-serif font-bold text-white group-hover:text-primary transition-colors">{c.municipality}</h3>
            <span className="px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded bg-primary/20 text-primary border border-primary/30">
              {c.status}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="text-primary/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            <p className="text-sm font-bold tracking-wide uppercase opacity-70 text-primary/80">{c.caseType}</p>
          </div>
          <p className="text-white/70 leading-relaxed text-sm flex-1">{c.description || 'Nenhuma descrição detalhada disponível.'}</p>
        </div>
      ))}
    </div>
  );
}