import { ArrowRight } from 'lucide-react';

interface SnowPhotoProps {
  onNext: () => void;
}

export default function SnowPhoto({ onNext }: SnowPhotoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 space-y-6 border border-white/20">
          <div className="aspect-[4/3] w-full mx-auto rounded-lg overflow-hidden border-4 border-white/30 shadow-2xl">
            <img
              src="/images/IMG_0953.jpeg"
              alt="Snow scene"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <button
          onClick={onNext}
          className="w-full bg-white hover:bg-white/90 text-slate-900 font-semibold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
        >
          Continue
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
