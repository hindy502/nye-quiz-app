import { useState } from 'react';

interface Choice {
  text: string;
  value: string;
  color: string;
}

interface QuizQuestionProps {
  questionNumber: number;
  header: string;
  subtext: string;
  choices: Choice[];
  onAnswer: (answer: string) => void;
}

export default function QuizQuestion({
  questionNumber,
  header,
  subtext,
  choices,
  onAnswer,
}: QuizQuestionProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSelect = (value: string) => {
    setSelected(value);
    setIsAnimating(true);

    setTimeout(() => {
      onAnswer(value);
      setIsAnimating(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 border border-white/30">
            <span className="text-white font-semibold">Question {questionNumber} of 5</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            {header}
          </h2>

          <p className="text-lg text-white/80">
            {subtext}
          </p>
        </div>

        <div className="grid gap-4">
          {choices.map((choice) => {
            const isSelected = selected === choice.value;
            const baseClasses = "w-full p-6 rounded-xl text-left font-semibold text-lg transition-all transform border-2";
            const colorClasses = isSelected
              ? `${choice.color} scale-105 shadow-2xl`
              : 'bg-white/10 backdrop-blur-sm border-white/30 hover:bg-white/20 hover:scale-102 text-white';

            return (
              <button
                key={choice.value}
                onClick={() => handleSelect(choice.value)}
                disabled={isAnimating}
                className={`${baseClasses} ${colorClasses} ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer active:scale-95'}`}
              >
                {choice.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}