import { Sparkles } from 'lucide-react';

interface LandingScreenProps {
  onBegin: () => void;
}

export default function LandingScreen({ onBegin }: LandingScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/snow-scene.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-lg w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <Sparkles className="w-16 h-16 text-emerald-400" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Joel + Rob Present:<br />
            <span className="text-emerald-400">The 2026 Rejuvenation Exam</span>
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed">
            A Wellness-Inspired Entry Ritual for the<br />
            New Year's Day Revival Brunch
          </p>
        </div>

        <button
          onClick={onBegin}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-emerald-500/50"
        >
          Begin Assessment
        </button>
      </div>
    </div>
  );
}