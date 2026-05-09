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
    return <p className="text-gray-400">Carregando casos...</p>;
  }

  if (cases.length === 0) {
    return <p className="text-gray-400">Nenhum caso jurídico registrado.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cases.map((c) => (
        <div key={c.id} className="card p-6 border border-gray-700 flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-white">{c.municipality}</h3>
            <span className="px-3 py-1 text-xs font-semibold rounded bg-purple-600/20 text-purple-400 border border-purple-500/30">
              {c.status}
            </span>
          </div>
          <p className="text-sm font-medium text-blue-400 mb-2">{c.caseType}</p>
          <p className="text-gray-400 text-sm flex-1">{c.description || 'Sem descrição.'}</p>
        </div>
      ))}
    </div>
  );
}