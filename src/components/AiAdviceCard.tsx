import React from 'react';
import { Sparkles, MapPin, CheckCircle, Info } from 'lucide-react';

interface AiAdviceCardProps {
  summary: string;
}

export const AiAdviceCard: React.FC<AiAdviceCardProps> = ({ summary }) => {
  if (!summary) return null;

  return (
    <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 md:p-6 shadow-md mb-6">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0 mt-0.5">
          <Sparkles className="w-5 h-5 text-blue-300" />
        </div>
        <div>
          <h3 className="text-base font-bold text-blue-100 flex items-center gap-2">
            Gemini AI 智慧分組策略與評析
          </h3>
          <p className="text-xs text-blue-200/90 leading-relaxed mt-2 whitespace-pre-line font-sans">
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
};
