import { useEffect, useState } from 'react';
import { Shield, Trash2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { RsvpGuest, getGuestList, deleteGuest, deleteAllGuests, subscribeToGuestList } from '../lib/supabase';

interface AdminPanelProps {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: AdminPanelProps) {
  const [guests, setGuests] = useState<RsvpGuest[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showConfirmAll, setShowConfirmAll] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToGuestList((updatedGuests) => {
      setGuests(updatedGuests);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleDeleteGuest = async (id: string, name: string) => {
    if (!confirm(`Delete ${name}'s submission?`)) return;

    setDeleting(id);
    try {
      await deleteGuest(id);
      showMessage(`Deleted ${name}'s submission`);
    } catch (error) {
      alert('Failed to delete guest');
      console.error(error);
    } finally {
      setDeleting(null);
    }
  };

  const handleDeleteAll = async () => {
    setDeleting('all');
    try {
      await deleteAllGuests();
      showMessage('All guests deleted');
      setShowConfirmAll(false);
    } catch (error) {
      alert('Failed to delete all guests');
      console.error(error);
    } finally {
      setDeleting(null);
    }
  };

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto space-y-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Shield className="w-10 h-10 text-red-400" />
              <div>
                <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
                <p className="text-white/60 text-sm">Manage test submissions</p>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-2 rounded-lg transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Guest List
          </button>
        </div>

        {message && (
          <div className="bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 px-4 py-3 rounded-lg">
            {message}
          </div>
        )}

        <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="text-white">
              <span className="text-2xl font-bold">{guests.length}</span>
              <span className="text-white/60 ml-2">total submissions</span>
            </div>

            {guests.length > 0 && (
              <button
                onClick={() => setShowConfirmAll(true)}
                disabled={deleting === 'all'}
                className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-300 px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Guests
              </button>
            )}
          </div>

          {showConfirmAll && (
            <div className="mb-6 bg-red-500/10 border border-red-400/50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="text-red-300 font-semibold mb-2">
                    Delete all {guests.length} submissions?
                  </h3>
                  <p className="text-red-200/70 text-sm mb-4">
                    This action cannot be undone. All guest data will be permanently deleted.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleDeleteAll}
                      disabled={deleting === 'all'}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all disabled:opacity-50"
                    >
                      {deleting === 'all' ? 'Deleting...' : 'Yes, Delete All'}
                    </button>
                    <button
                      onClick={() => setShowConfirmAll(false)}
                      disabled={deleting === 'all'}
                      className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-2 rounded-lg transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {loading ? (
            <div className="text-center text-white/60 py-12">Loading...</div>
          ) : guests.length === 0 ? (
            <div className="text-center text-white/60 py-12">No submissions yet</div>
          ) : (
            <div className="space-y-3">
              {guests.map((guest, index) => (
                <div
                  key={guest.id}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-4 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-white/40 font-mono text-sm">#{index + 1}</span>
                        <span className="text-xl font-bold text-white">{guest.name}</span>
                        <span className="text-white/40 text-sm">
                          {new Date(guest.created_at).toLocaleString()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-white/60">
                        <div>
                          <span className="text-white/40">Energy:</span> {guest.energy_loadout}
                        </div>
                        <div>
                          <span className="text-white/40">NYE:</span> {guest.nye_archetype}
                        </div>
                        <div>
                          <span className="text-white/40">Brunch:</span> {guest.brunch_alignment}
                        </div>
                        <div>
                          <span className="text-white/40">Prophecy:</span> {guest.prophecy_2026}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteGuest(guest.id, guest.name)}
                      disabled={deleting === guest.id}
                      className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-300 px-3 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-4 h-4" />
                      {deleting === guest.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
