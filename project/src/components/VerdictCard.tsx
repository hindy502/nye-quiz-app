import { CheckCircle2, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface VerdictCardProps {
  onContinue: () => void;
}

const verdicts = [
  "You've passed. Hydrate before arrival.",
  "2026 accepts you... under soft supervision.",
  "Welcome. You will be seated near the eucalyptus diffuser.",
  "Your aura: refreshed with traces of last night.",
  "Cleared for entry. Your mimosa awaits.",
  "Assessment complete. You're worthy of brunch.",
  "Congratulations. You've been rejuvenated (on paper).",
  "Welcome to the soft life. Bring your appetite.",
];

export default function VerdictCard({ onContinue }: VerdictCardProps) {
  const [verdict, setVerdict] = useState('');
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const randomVerdict = verdicts[Math.floor(Math.random() * verdicts.length)];
    setVerdict(randomVerdict);

    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-8">
        <div
          className={`bg-white/10 backdrop-blur-md rounded-2xl p-8 space-y-6 border border-white/20 transition-all duration-500 transform ${
            showContent ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="flex justify-center">
            <div className="bg-emerald-500/20 rounded-full p-6">
              <CheckCircle2 className="w-16 h-16 text-emerald-400" />
            </div>
          </div>

          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              Your Rejuvenation Results Are In...
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </h2>

            <p className="text-2xl text-emerald-300 font-medium leading-relaxed">
              {verdict}
            </p>

            <div className="pt-4 text-white/70 text-sm">
              New Year's Day • Noon-ish • Come revitalized
            </div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-emerald-500/50"
        >
          You're In. Let's RSVP
        </button>
      </div>
    </div>
  );
}