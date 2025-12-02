import { ArrowRight } from 'lucide-react';

interface CharacterIntroProps {
  character: 'joel' | 'rob';
  onNext: () => void;
}

const characterData = {
  joel: {
    name: 'Joel',
    image: '/images/IMG_9041.jpeg',
    text: '"Hi. I\'m Joel. I\'ll be your emotional support guide through this process."',
    bgGradient: 'from-amber-900 via-amber-800 to-slate-900',
  },
  rob: {
    name: 'Rob',
    image: '/images/IMG_9440.jpeg',
    text: '"And I\'m Rob — the one who robbed you of excuses. Let\'s begin your light reset."',
    bgGradient: 'from-rose-900 via-rose-800 to-slate-900',
  },
};

export default function CharacterIntro({ character, onNext }: CharacterIntroProps) {
  const data = characterData[character];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${data.bgGradient} flex items-center justify-center p-6`}>
      <div className="max-w-lg w-full space-y-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 space-y-6 border border-white/20">
          <div className="aspect-square w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
            <img
              src={data.image}
              alt={data.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold text-white">{data.name}</h2>
            <p className="text-xl text-white/90 leading-relaxed italic">
              {data.text}
            </p>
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