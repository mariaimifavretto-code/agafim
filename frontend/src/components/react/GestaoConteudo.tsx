import React, { useState, useEffect } from 'react';
import * as api from '../../lib/api';

type TabType = 'jurídico' | 'parlamentar' | 'noticias' | 'events';

export default function GestaoConteudo() {
  const [activeTab, setActiveTab] = useState<TabType>('jurídico');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'jurídico' || activeTab === 'parlamentar') {
        const res = await api.fetchPostsAdmin({ category: activeTab });
        setItems(res.docs || []);
      } else if (activeTab === 'noticias') {
        const res = await api.fetchNewsAdmin();
        setItems(res.docs || []);
      } else if (activeTab === 'events') {
        const res = await api.fetchEventsAdmin();
        setItems(res.docs || []);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleOpenModal = (item: any = null) => {
    setEditingItem(item);
    if (item) {
      if (activeTab === 'events') {
        setFormData({ ...item, date: item.date ? item.date.split('T')[0] : '' });
      } else {
        const contentStr = typeof item.content === 'object' ? JSON.stringify(item.content, null, 2) : item.content || '';
        setFormData({ ...item, content: contentStr });
      }
    } else {
      setFormData({});
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (activeTab === 'jurídico' || activeTab === 'parlamentar') {
        const data = { ...formData, category: activeTab };
        if (editingItem) await api.updatePost(editingItem.id, data);
        else await api.createPost(data);
      } else if (activeTab === 'noticias') {
        if (editingItem) await api.updateNews(editingItem.id, formData);
        else await api.createNews(formData);
      } else if (activeTab === 'events') {
        if (editingItem) await api.updateEvent(editingItem.id, formData);
        else await api.createEvent(formData);
      }
      handleCloseModal();
      loadData();
    } catch (err) {
      alert('Erro ao salvar.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Excluir este item permanentemente?')) return;
    try {
      if (activeTab === 'jurídico' || activeTab === 'parlamentar') await api.deletePost(id);
      else if (activeTab === 'noticias') await api.deleteNews(id);
      else if (activeTab === 'events') await api.deleteEvent(id);
      loadData();
    } catch (e) {
      alert('Erro ao excluir.');
    }
  };

  const handleToggleStatus = async (item: any) => {
    const newStatus = item.status === 'published' ? 'draft' : 'published';
    const collection = activeTab === 'noticias' ? 'noticias' : 'posts';
    try {
      await api.toggleStatus(item.id, newStatus, collection);
      loadData();
    } catch (e) {
      alert('Erro ao alterar status.');
    }
  };

  const filteredItems = items.filter(item => 
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
      <h2 className="text-2xl font-bold mb-6">Gestão de Conteúdo</h2>
      
      <div className="flex gap-4 border-b border-gray-700 mb-6">
        {['jurídico', 'parlamentar', 'noticias', 'events'].map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t as TabType)}
            className={`px-4 py-2 capitalize font-medium ${activeTab === t ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'}`}
          >
            {t === 'events' ? 'Eventos' : t}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mb-4">
        <input 
          type="text" 
          placeholder="Buscar..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="p-2 rounded bg-gray-900 border border-gray-700 w-64"
        />
        <button 
          onClick={() => handleOpenModal()} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium"
        >
          Novo {activeTab === 'events' ? 'Evento' : 'Post/Notícia'}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400">Carregando...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-3">Título</th>
                {activeTab === 'events' ? (
                  <>
                    <th className="p-3">Data</th>
                    <th className="p-3">Local</th>
                  </>
                ) : (
                  <>
                    <th className="p-3">Status</th>
                    <th className="p-3">Criado em</th>
                  </>
                )}
                <th className="p-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="border-b border-gray-700/50 hover:bg-gray-700/20">
                  <td className="p-3 font-medium">{item.title}</td>
                  {activeTab === 'events' ? (
                    <>
                      <td className="p-3">{new Date(item.date).toLocaleDateString('pt-BR')}</td>
                      <td className="p-3">{item.location}</td>
                    </>
                  ) : (
                    <>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-xs ${item.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3">{new Date(item.createdAt).toLocaleDateString('pt-BR')}</td>
                    </>
                  )}
                  <td className="p-3 space-x-2">
                    <button onClick={() => handleOpenModal(item)} className="text-blue-400 hover:text-blue-300">Editar</button>
                    {activeTab !== 'events' && (
                      <button onClick={() => handleToggleStatus(item)} className="text-gray-400 hover:text-white">
                        {item.status === 'published' ? 'Despublicar' : 'Publicar'}
                      </button>
                    )}
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300">Excluir</button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr><td colSpan={4} className="p-4 text-center text-gray-500">Nenhum item encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 p-6 rounded-xl w-full max-w-2xl border border-gray-700 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">{editingItem ? 'Editar' : 'Novo'} {activeTab}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Título</label>
                <input 
                  required
                  type="text" 
                  value={formData.title || ''} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                />
              </div>

              {activeTab === 'events' ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Data</label>
                      <input 
                        required
                        type="date" 
                        value={formData.date || ''} 
                        onChange={e => setFormData({...formData, date: e.target.value})}
                        className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Hora</label>
                      <input 
                        type="time" 
                        value={formData.time || ''} 
                        onChange={e => setFormData({...formData, time: e.target.value})}
                        className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Local</label>
                    <input 
                      type="text" 
                      value={formData.location || ''} 
                      onChange={e => setFormData({...formData, location: e.target.value})}
                      className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Descrição</label>
                    <textarea 
                      rows={4}
                      value={formData.description || ''} 
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Resumo</label>
                    <textarea 
                      required
                      rows={2}
                      value={formData.summary || ''} 
                      onChange={e => setFormData({...formData, summary: e.target.value})}
                      className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Conteúdo (Lexical JSON ou Texto Simples)</label>
                    <textarea 
                      required
                      rows={6}
                      value={formData.content || ''} 
                      onChange={e => setFormData({...formData, content: e.target.value})}
                      className="w-full p-2 bg-gray-900 border border-gray-700 rounded font-mono text-sm"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-700 mt-6">
                <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-gray-400 hover:text-white">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
