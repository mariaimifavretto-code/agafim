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

  if (loading) return <p className="text-gray-400">Carregando tópico...</p>;
  if (!thread) return <p className="text-red-400">Tópico não encontrado.</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/" className="text-blue-400 hover:underline">&larr; Voltar</Link>
        <h2 className="text-2xl font-bold">{thread.title}</h2>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <p className="text-gray-400 italic">Nenhuma mensagem ainda. Seja o primeiro a responder!</p>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-blue-300">
                  {msg.author?.email || 'Usuário'}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(msg.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="text-gray-200">
                {/* Parse lexical block if needed, but for now just raw string if it's simple text */}
                {typeof msg.body === 'string' ? msg.body : (msg.body?.root?.children?.[0]?.children?.[0]?.text || "Mensagem complexa")}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleReply} className="mt-8">
        <textarea
          value={replyText}
          onChange={e => setReplyText(e.target.value)}
          placeholder="Escreva sua resposta..."
          className="w-full p-4 rounded bg-gray-900 border border-gray-600 focus:ring-blue-500 focus:border-blue-500 text-white"
          rows={4}
          required
        />
        <div className="flex justify-end mt-2">
          <button 
            type="submit" 
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium disabled:opacity-50"
          >
            {submitting ? 'Enviando...' : 'Responder'}
          </button>
        </div>
      </form>
    </div>
  );
}
