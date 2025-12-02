import { useEffect, useState } from 'react';
import { Users, Sparkles, RefreshCw } from 'lucide-react';
import { RsvpGuest, subscribeToGuestList } from '../lib/supabase';

interface GuestListProps {
  onTakeQuiz: () => void;
}

export default function GuestList({ onTakeQuiz }: GuestListProps) {
  const [guests, setGuests] = useState<RsvpGuest[]>([]);
  const [newGuest, setNewGuest] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToGuestList((updatedGuests) => {
      if (guests.length > 0 && updatedGuests.length > guests.length) {
        const latest = updatedGuests[updatedGuests.length - 1];
        setNewGuest(latest.name);

        setTimeout(() => setNewGuest(null), 3000);
      }

      setGuests(updatedGuests);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [guests.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-emerald-900 to-slate-900 p-6">
      <div className="max-w-3xl mx-auto space-y-8 py-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Users className="w-16 h-16 text-emerald-400" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white">
            The Revival List
          </h1>

          <p className="text-lg text-white/80">
            {guests.length} {guests.length === 1 ? 'soul' : 'souls'} committed to rejuvenation
          </p>

          <button
            onClick={onTakeQuiz}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-emerald-400/50 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95"
          >
            <RefreshCw className="w-5 h-5" />
            Take the Quiz
          </button>
        </div>

        {loading ? (
          <div className="text-center text-white/60 py-12">
            Loading guest list...
          </div>
        ) : guests.length === 0 ? (
          <div className="text-center text-white/60 py-12">
            Be the first to RSVP for the 2026 Rejuvenation Brunch
          </div>
        ) : (
          <div className="space-y-4">
            {guests.map((guest, index) => {
              const isNew = newGuest === guest.name;

              return (
                <div
                  key={guest.id}
                  className={`bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 transition-all duration-500 ${
                    isNew
                      ? 'scale-105 bg-emerald-500/20 border-emerald-400/50 shadow-2xl shadow-emerald-500/30'
                      : 'hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-white">
                          {guest.name}
                        </span>
                        {isNew && (
                          <span className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full animate-pulse">
                            <Sparkles className="w-3 h-3" />
                            Just Added!
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-white/70">
                        <div>
                          <span className="font-semibold">Energy:</span> {guest.energy_loadout}
                        </div>
                        <div>
                          <span className="font-semibold">NYE Archetype:</span> {guest.nye_archetype}
                        </div>
                        <div>
                          <span className="font-semibold">Brunch Style:</span> {guest.brunch_alignment}
                        </div>
                        <div>
                          <span className="font-semibold">2026 Prophecy:</span> {guest.prophecy_2026}
                        </div>
                      </div>
                    </div>

                    <div className="text-emerald-400 font-bold text-xl">
                      #{index + 1}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center pt-8">
          <p className="text-white/60 text-sm">
            New Year's Day • Noon-ish • 1207 Route 376, Wappingers Falls, NY 12590
          </p>
        </div>
      </div>
    </div>
  );
}