import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchForumThreads, type ForumThread } from '../../lib/api';

export default function ForumList() {
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await fetchForumThreads();
      setThreads(data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-sm font-bold uppercase tracking-widest opacity-40">Carregando discussões...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full"></div>
          <div>
            <h2 className="text-3xl font-serif font-bold">Fórum de Discussão</h2>
            <p className="text-sm opacity-50 font-medium">Troca de conhecimentos e experiências entre associados.</p>
          </div>
        </div>
        <Link 
          to="/new" 
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary !text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          Criar Novo Tópico
        </Link>
      </div>

      {threads.length === 0 ? (
        <div className="card text-center py-16 bg-white/5 border-dashed">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 opacity-40">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <h3 className="text-xl font-bold opacity-60">Nenhum tópico encontrado</h3>
          <p className="text-sm opacity-40 mt-2">Seja o primeiro a iniciar uma conversa!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {threads.map((t) => (
            <Link 
              key={t.id} 
              to={`/thread/${t.id}`} 
              className="group block p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-primary/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      t.category === 'tecnico' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'
                    }`}>
                      {t.category}
                    </span>
                    <span className="text-[10px] opacity-40 font-bold uppercase tracking-widest">Postado em {new Date().toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{t.title}</h3>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right hidden md:block">
                    <p className="text-[10px] uppercase font-black opacity-30 tracking-widest leading-none mb-1">Status</p>
                    <span className="text-sm font-bold capitalize opacity-80">{t.status}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
