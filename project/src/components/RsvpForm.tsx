import { useState } from 'react';
import { Loader2, UserPlus } from 'lucide-react';
import { submitRsvp, QuizAnswers } from '../lib/supabase';

interface RsvpFormProps {
  answers: QuizAnswers;
  onSuccess: () => void;
}

export default function RsvpForm({ answers, onSuccess }: RsvpFormProps) {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await submitRsvp(name.trim(), answers);
      onSuccess();
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('RSVP submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <UserPlus className="w-16 h-16 text-emerald-400" />
          </div>

          <h2 className="text-4xl font-bold text-white">
            You're In.
          </h2>

          <p className="text-lg text-white/80">
            New Year's Day. Noon-ish.<br />
            Come as your revitalized, deliciously-rested self.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-white font-medium text-lg">
              Name you want us to call out when you walk in?
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              disabled={isSubmitting}
              className="w-full px-6 py-4 rounded-lg text-lg bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 transition-colors disabled:opacity-50"
            />
            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-emerald-500/50 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting RSVP...
              </>
            ) : (
              'Submit RSVP'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}