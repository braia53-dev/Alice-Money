'use client';

import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      // Simulação de chamada à API de IA (Substitua pela sua rota de API real)
      setTimeout(() => {
        setResponse(`Esta é uma resposta simulada da IA para o seu prompt: "${prompt}". Aqui você integrará a API da OpenAI ou Google Gemini.`);
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Erro ao gerar resposta:', error);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between p-6 md:p-24">
      {/* Cabeçalho */}
      <header className="w-full max-w-4xl text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          Meu Assistente de IA
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          Plataforma inteligente alimentada por modelos de linguagem avançados.
        </p>
      </header>

      {/* Caixa Principal */}
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <label htmlFor="prompt" className="text-sm font-medium text-slate-300">
            Digite o seu comando ou pergunta:
          </label>
          <textarea
            id="prompt"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Crie um plano de marketing para..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 transition-colors text-white font-semibold py-3 rounded-xl disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Processando...' : 'Gerar Resposta'}
          </button>
        </form>

        {/* Área de Resposta */}
        {(response || loading) && (
          <div className="mt-4 p-4 bg-slate-950 border border-slate-800 rounded-xl">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Resposta da IA:
            </h2>
            {loading ? (
              <div className="flex items-center gap-2 text-slate-400 animate-pulse">
                <span>Pensando...</span>
              </div>
            ) : (
              <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{response}</p>
            )}
          </div>
        )}
      </div>

      {/* Rodapé */}
      <footer className="w-full text-center text-xs text-slate-500 mt-10">
        Desenvolvido com tecnologia de ponta • 2026
      </footer>
    </main>
  );
}