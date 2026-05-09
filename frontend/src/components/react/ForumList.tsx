import React, { useEffect, useState } from 'react';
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
    return <p className="text-gray-400">Carregando tópicos...</p>;
  }

  if (threads.length === 0) {
    return <p className="text-gray-400">Nenhum tópico encontrado.</p>;
  }

  return (
    <div className="space-y-4">
      {threads.map((t) => (
        <div key={t.id} className="p-4 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-blue-400">{t.title}</h3>
              <p className="text-sm text-gray-400 mt-1">
                Categoria: <span className="capitalize">{t.category}</span>
              </p>
            </div>
            <span className="px-2 py-1 text-xs rounded bg-gray-700">{t.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}