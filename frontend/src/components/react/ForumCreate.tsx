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
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/" className="text-blue-400 hover:underline">&larr; Cancelar</Link>
        <h2 className="text-2xl font-bold">Novo Tópico</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Título</label>
          <input 
            type="text" 
            required 
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full p-3 rounded bg-gray-900 border border-gray-600 text-white focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Categoria</label>
          <select 
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full p-3 rounded bg-gray-900 border border-gray-600 text-white focus:border-blue-500"
          >
            <option value="geral">Geral</option>
            <option value="jurídico">Jurídico</option>
            <option value="parlamentar">Parlamentar</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Mensagem</label>
          <textarea 
            required 
            value={body}
            onChange={e => setBody(e.target.value)}
            rows={6}
            className="w-full p-3 rounded bg-gray-900 border border-gray-600 text-white focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium disabled:opacity-50"
          >
            {submitting ? 'Criando...' : 'Criar Tópico'}
          </button>
        </div>
      </form>
    </div>
  );
}
