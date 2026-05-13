import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createForumThread, createForumMessage } from '../../lib/api';

export default function ForumCreate() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('geral');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setSubmitting(true);
    
    // Create thread first
    const thread = await createForumThread(title, category);
    if (thread && thread.id) {
      // Then post initial message
      await createForumMessage(thread.id, body);
      navigate(`/thread/${thread.id}`);
    } else {
      alert("Erro ao criar tópico.");
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in p-6">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:translate-x-[-4px] transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Cancelar
        </Link>
        <div className="space-y-2">
          <h2 className="text-4xl font-serif font-black">Novo Tópico</h2>
          <p className="text-sm opacity-50 font-medium">Inicie uma nova discussão no fórum.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold tracking-widest uppercase opacity-60 mb-2">Título</label>
          <input 
            type="text" 
            required 
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Digite o título do tópico..."
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold tracking-widest uppercase opacity-60 mb-2">Categoria</label>
          <div className="relative">
            <select 
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all appearance-none cursor-pointer"
            >
              <option value="geral">Geral</option>
              <option value="jurídico">Jurídico</option>
              <option value="parlamentar">Parlamentar</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold tracking-widest uppercase opacity-60 mb-2">Mensagem</label>
          <textarea 
            required 
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Descreva o assunto..."
            rows={8}
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all min-h-[150px]"
          />
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-black font-black uppercase tracking-widest text-sm rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:scale-100"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                Criando...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                Criar Tópico
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
