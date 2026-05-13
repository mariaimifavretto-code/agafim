import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchForumThread, fetchForumMessages, createForumMessage, type ForumThread, type ForumMessage } from '../../lib/api';

export default function ForumThreadView() {
  const { id } = useParams<{ id: string }>();
  const [thread, setThread] = useState<ForumThread | null>(null);
  const [messages, setMessages] = useState<ForumMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    if (!id) return;
    setLoading(true);
    const [th, msgs] = await Promise.all([
      fetchForumThread(id),
      fetchForumMessages(id)
    ]);
    setThread(th);
    setMessages(msgs);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, [id]);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !replyText.trim()) return;
    setSubmitting(true);
    const ok = await createForumMessage(id, replyText);
    if (ok) {
      setReplyText('');
      await loadData();
    } else {
      alert("Erro ao enviar resposta.");
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-sm font-bold uppercase tracking-widest opacity-40">Carregando mensagens...</p>
      </div>
    );
  }

  if (!thread) return <div className="card text-red-400">Tópico não encontrado.</div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:translate-x-[-4px] transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Voltar para Lista
        </Link>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-secondary/20 text-secondary rounded text-[10px] font-black uppercase tracking-wider">
              {thread.category}
            </span>
            <span className="text-[10px] opacity-40 font-bold uppercase tracking-widest">ID: #{thread.id.slice(-6)}</span>
          </div>
          <h2 className="text-4xl font-serif font-black">{thread.title}</h2>
        </div>
      </div>

      <div className="space-y-6">
        {messages.length === 0 ? (
          <div className="card text-center py-12 opacity-50 italic">
            Nenhuma mensagem ainda. Seja o primeiro a responder!
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={msg.id} className={`group flex flex-col md:flex-row gap-4 p-6 rounded-2xl border border-white/5 transition-all ${idx === 0 ? 'bg-primary/5 border-primary/10 ring-1 ring-primary/20' : 'bg-white/5 hover:bg-white/10'}`}>
              <div className="flex-shrink-0 flex md:flex-col items-center gap-3 md:w-32">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-primary ring-2 ring-white/5">
                  {msg.author?.email?.[0].toUpperCase() || 'A'}
                </div>
                <div className="text-center overflow-hidden">
                  <p className="text-xs font-black truncate max-w-full opacity-80">{msg.author?.email?.split('@')[0] || 'Autor'}</p>
                  <p className="text-[9px] uppercase font-bold opacity-30 tracking-tight">Associado</p>
                </div>
              </div>
              
              <div className="flex-grow space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-black opacity-30 uppercase tracking-widest">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                  {idx === 0 && <span className="text-[9px] px-2 py-0.5 bg-primary text-black font-black uppercase rounded-full">Autor do Tópico</span>}
                </div>
                <div className="text-lg leading-relaxed opacity-90 whitespace-pre-wrap">
                  {typeof msg.body === 'string' ? msg.body : (msg.body?.root?.children?.[0]?.children?.[0]?.text || "Mensagem complexa")}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="card border-primary/20 shadow-2xl shadow-primary/5 mt-12 overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <h3 className="text-sm font-black uppercase tracking-widest opacity-60">Sua Resposta</h3>
        </div>
        <form onSubmit={handleReply} className="space-y-4">
          <textarea
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            placeholder="Contribua com a discussão..."
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all min-h-[150px]"
            required
          />
          <div className="flex justify-end">
            <button 
              type="submit" 
              disabled={submitting}
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-black font-black uppercase tracking-widest text-xs rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                  Enviando...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  Publicar Resposta
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
