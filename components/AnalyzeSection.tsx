
import React, { useState } from 'react';

interface AnalyzeSectionProps {
  onComplete: () => void;
}

const AnalyzeSection: React.FC<AnalyzeSectionProps> = ({ onComplete }) => {
  const [githubUrl, setGithubUrl] = useState('');
  const [devpostUrl, setDevpostUrl] = useState('');
  const [status, setStatus] = useState<'win' | 'lose'>('lose');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl) return;

    setIsAnalyzing(true);
    setMessage(null);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          github_url: githubUrl, 
          devpost_url: devpostUrl,
          status: status === 'win' ? 'Winner' : 'Participant' 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Analysis failed');
      }

      setMessage({ type: 'success', text: 'PROJECT ANALYZED AND ARCHIVED SUCCESSFULLY.' });
      setGithubUrl('');
      setDevpostUrl('');
      onComplete();
    } catch (err: any) {
      setMessage({ type: 'error', text: `ERROR: ${err.message}` });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-slate-900/50 hacker-border rounded-xl p-6 md:p-10 hacker-glow">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
        <h2 className="text-2xl font-bold font-mono text-emerald-500 uppercase">INITIALIZE ANALYSIS</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">GITHUB REPOSITORY URL</label>
            <input 
              type="url" 
              required
              placeholder="https://github.com/user/repo"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors font-mono"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">DEVPOST LINK (OPTIONAL)</label>
            <input 
              type="url" 
              placeholder="https://devpost.com/software/..."
              value={devpostUrl}
              onChange={(e) => setDevpostUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors font-mono"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">HACKATHON STATUS</label>
            <div className="flex p-1 bg-slate-950 rounded-lg border border-slate-800 w-fit">
              <button 
                type="button"
                onClick={() => setStatus('win')}
                className={`px-6 py-2 rounded-md font-mono text-sm transition-all ${status === 'win' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                WINNER
              </button>
              <button 
                type="button"
                onClick={() => setStatus('lose')}
                className={`px-6 py-2 rounded-md font-mono text-sm transition-all ${status === 'lose' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                PARTICIPANT
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isAnalyzing}
            className={`w-full md:w-auto px-10 py-3 rounded-lg font-black font-mono flex items-center justify-center space-x-2 transition-all ${isAnalyzing ? 'bg-slate-700 cursor-not-allowed text-slate-400' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'}`}
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin h-5 w-5 text-slate-400" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>ANALYZING...</span>
              </>
            ) : (
              <span>ADD ENTRY</span>
            )}
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-lg font-mono text-sm border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
};

export default AnalyzeSection;
